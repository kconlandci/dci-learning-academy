# Classroom-gate redirect loop (dev)

## Observed behavior

After running `pnpm --filter comptia-tech-plus dev` in a fresh browser
session, `http://localhost:5173/` shows a blank page. The console
repeats:

```
[vite] connecting…
[vite] connected.
Navigated to http://localhost:5173/
Download the React DevTools…
```

No red errors. Each line group prints once per reload; the page is
reloading continuously.

## Hypothesis in brief — partially wrong

The starting hypothesis was that "the classroom-gate lost sessionStorage
state." Two corrections before the trace:

1. **Storage is localStorage, not sessionStorage.** The session keys
   are `dci:access-code`, `dci:display-name`, and `dci:student-id` —
   see [shared/src/auth.ts:18-20](shared/src/auth.ts:18).
2. **The Gate is not running.** The Gate component lives in the
   portal app ([apps/portal/src/components/Gate.tsx](apps/portal/src/components/Gate.tsx)),
   which is a separate Vite app. `pnpm --filter comptia-tech-plus dev`
   only starts the Tech+ dev server on `5173`; the portal is not up
   at all. The Gate is not part of the loop.

The loop is real, but it lives entirely inside Tech+'s own pre-mount
redirect, not inside the Gate.

## Code-path trace

Entry: `http://localhost:5173/` → `apps/comptia-tech-plus/index.html`
loads → `main.tsx`.

**Step 1 — gate check.** [apps/comptia-tech-plus/src/main.tsx:11](apps/comptia-tech-plus/src/main.tsx:11):

```ts
if (!loadSession()) {
  window.location.replace(PORTAL_ROOT);
} else {
  // mount React
}
```

`loadSession()` is [shared/src/auth.ts:66-72](shared/src/auth.ts:66):

```ts
export function loadSession(): Session | null {
  const accessCode = localStorage.getItem(LS_ACCESS_CODE);
  const displayName = localStorage.getItem(LS_DISPLAY_NAME);
  const studentId = localStorage.getItem(LS_STUDENT_ID);
  if (!accessCode || !displayName || !studentId) return null;
  return { accessCode, displayName, studentId };
}
```

In a fresh browser profile, all three keys are missing → returns
`null` → the `window.location.replace(PORTAL_ROOT)` branch runs.

**Step 2 — PORTAL_ROOT computation.** [apps/comptia-tech-plus/src/main.tsx:8-9](apps/comptia-tech-plus/src/main.tsx:8):

```ts
const PORTAL_ROOT =
  import.meta.env.BASE_URL.replace(/\/comptia-tech-plus\/?$/, "/") || "/";
```

`BASE_URL` is set by the Vite config at
[apps/comptia-tech-plus/vite.config.ts:7](apps/comptia-tech-plus/vite.config.ts:7):

```ts
base: command === "build" ? "/dci-learning-academy/comptia-tech-plus/" : "/",
```

So in dev, `BASE_URL` is `"/"`. The regex
`/\/comptia-tech-plus\/?$/` does not match `"/"`, so `.replace` is a
no-op → `PORTAL_ROOT = "/"`.

In production (GitHub Pages build) the same computation resolves to
`"/dci-learning-academy/"`, which is the portal root and contains the
Gate. The code works as intended once deployed.

**Step 3 — the redirect.** `window.location.replace("/")` navigates
to `http://localhost:5173/`, which is the Tech+ dev server itself.
The browser reloads → `main.tsx` runs again → `loadSession()` is
still `null` → redirect to `"/"` → repeat.

## Loop condition

The redirect is unconditional when:

1. `loadSession()` returns `null` (fresh browser session, no session
   in localStorage), AND
2. `BASE_URL === "/"` (dev mode — `command !== "build"`), which makes
   the "redirect to portal" compute to the same origin and path the
   redirect fires from.

Both conditions are always true for the scenario "fresh dev session
on `pnpm --filter comptia-tech-plus dev`," so the loop never
terminates on its own. Signing in through the portal would populate
localStorage and break the loop — but the portal is not running at
the same origin, so there is no way to sign in.

## Why production is unaffected

In the built artifact, `BASE_URL = "/dci-learning-academy/comptia-tech-plus/"`
and the portal is served at `/dci-learning-academy/` from the same
origin. The redirect lands on a real, different page that hosts the
Gate. Student signs in → localStorage gets populated → returning to
Tech+ passes the gate check and mounts React. Nothing in this
investigation suggests production behavior is broken.

## Proposed fix

Two options. Either is sufficient; the first is smaller.

**Option 1 — dev-mode bypass at Tech+ mount.** Skip the portal
redirect when running under Vite dev. Tech+ already imports
`IS_DEV` from [apps/comptia-tech-plus/src/config.ts:1](apps/comptia-tech-plus/src/config.ts:1)
(`import.meta.env.DEV`). Change
[main.tsx:11](apps/comptia-tech-plus/src/main.tsx:11) to:

```ts
if (!loadSession() && !import.meta.env.DEV) {
  window.location.replace(PORTAL_ROOT);
} else {
  // mount React
}
```

Mounts Tech+ directly in dev whether or not there's a session. Any
downstream code that reads the session (progress writes, etc.) will
see a missing session and no-op or throw — acceptable for dev. No
production behavior changes because `import.meta.env.DEV` is `false`
in the build.

**Option 2 — detect loop target and no-op.** Before redirecting,
check that `PORTAL_ROOT` is actually a different location than the
current one:

```ts
if (!loadSession()) {
  const target = PORTAL_ROOT;
  if (target !== window.location.pathname) {
    window.location.replace(target);
  }
  // else: we're already at the portal root origin — fall through and
  // let the app mount so the page isn't blank
}
```

This is more defensive but changes behavior in a subtle way: if
someone hits Tech+ at the portal's origin without a session, the app
mounts instead of redirecting. In dev this is what we want; in
production the two paths never collide so it doesn't trigger.

Option 1 is recommended — the fix is explicit about the intent
(dev-only bypass) and doesn't rely on path-equality logic that could
be affected later by basename changes.

## Non-fix — what NOT to do

- **Don't weaken the production gate.** The redirect-to-portal
  behavior is the only thing keeping students without a valid
  access code out of Tech+ when landing directly at the module URL.
  Any fix must leave the production redirect intact.
- **Don't hardcode access codes or a mock session in dev.** Auto-
  populating `dci:access-code` / `dci:display-name` / `dci:student-id`
  in dev would (a) leak a valid-looking session into developers'
  browsers and (b) couple dev setup to the production localStorage
  shape. A clean no-op bypass (Option 1) is safer.
- **Don't change `PORTAL_ROOT` to a full URL pointing at a second
  dev server.** This would require every Tech+ developer to also run
  the portal dev server, and hardcodes a port. The scenario "I want
  to iterate on Tech+ without the portal running" is legitimate.
- **Don't delete the redirect.** It exists for a reason — direct
  deep-links into Tech+ in production need to bounce to the Gate.

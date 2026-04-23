# Firestore rules deploy

Runbook for editing and deploying `firestore.rules`. Firebase content-
hash caching can silently skip a deploy when the logical ruleset has
not changed or was deployed recently. The cache-bust step in this
runbook prevents the false-signal failure described in Troubleshooting.

## Edit `firestore.rules`

Modify the rules. For module whitelist changes, edit the
`isValidModule()` helper.

Diff pattern — adding one module to the whitelist:

```diff
 function isValidModule(val) {
   return val in [
     'cybersecurity',
     'programming',
     'data-analytics',
     'cloud-computing',
     'networking',
     'it-support',
-    'comptia-tech-plus'
+    'comptia-tech-plus',
+    '<new-module-slug>'
   ];
 }
```

The slug must exactly match the value used by clients (`shared/src/modules.ts`
is the source of truth). Mismatches silently 403 on write.

## Deploy the edit

```
firebase deploy --only firestore:rules
```

Wait for `+  firestore: released rules ... to cloud.firestore`. A
successful command does not guarantee the rules are live — see next
step.

## Add a cache-bust comment

Append a single line at the top of `firestore.rules`:

```
// deploy: 2026-04-22T15:30:00Z
```

Use the current ISO timestamp (`date -u +%Y-%m-%dT%H:%M:%SZ`).

This is required because Firebase hashes the file contents and will
silently skip a deploy if the hash matches a recently-published
ruleset. Logically identical text = same hash = no redeploy, even
when `firebase deploy` prints success. The cache-bust comment changes
the hash so the new deploy registers.

## Redeploy

```
firebase deploy --only firestore:rules
```

## Wait for global edge propagation

60 seconds. Firebase rule changes propagate to edge nodes
asynchronously — a write from your machine may hit an edge that still
has the old ruleset. Do not test until the timer is up, or you will
debug a problem that is not there.

## Verify with a live write

Run the Phase B smoke test pattern: from a browser console on the
affected module, trigger a real Firestore write (completing a lab,
creating a student doc) and confirm it succeeds without a 403.

If this is a whitelist addition for a new module, the minimum smoke
test is a single lab completion from the new module's app. See the
Phase B smoke test doc for the full pattern.

## Strip the cache-bust comment

In the next feature commit touching `firestore.rules`, remove the
`// deploy: <timestamp>` line. These comments are deploy hygiene, not
audit history — they should not accumulate in the file. Never strip
them in a standalone commit; bundle the removal with real rule
changes so the commit history stays tied to behavior.

## Troubleshooting

### "I deployed but writes still 403"

Two possibilities, in this order:

1. **Propagation lag.** Firebase reported success but edge nodes are
   not yet serving the new ruleset. Wait 60 seconds from the end of
   the deploy and retry. Do not edit rules further until the timer
   is up — you will stack edits against a phantom problem.
2. **Cache skip.** The deploy reported success but the ruleset was
   logically identical to a recent deploy and was never actually
   republished. Add the cache-bust comment (above) and redeploy.

If writes still 403 after both of these, the rules are genuinely
wrong. Read the rule for the exact path being written and compare
field names, types, and `isValid*` helpers. Client SDK schema
mismatches (extra field, wrong type) produce the same 403 as rule
bugs — check the write payload before blaming the rules.

### Deploy hangs or CLI auth fails

Run `firebase login --reauth` and retry. The CLI caches credentials
and occasionally needs a refresh.

## Rollback

If deployed rules break production reads (symptom: clients see 403
on reads that worked a minute ago), revert:

1. `git log -- firestore.rules` — find the last-known-good commit.
2. `git checkout <good-commit> -- firestore.rules` — restore the
   working ruleset to the working tree.
3. Add a new cache-bust comment with the current timestamp.
4. `firebase deploy --only firestore:rules`.
5. Wait 60 seconds.
6. Verify a previously-failing read succeeds.
7. Commit the rollback on main so the repo matches production.

Do not `git revert` the bad commit on main before the deploy lands —
if the deploy fails the repo and production fall further out of sync.
Deploy first, commit second.

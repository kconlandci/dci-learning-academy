import { getModule } from "../modules";

/**
 * Subtle banner rendered by modules whose `betaStatus` is set on the registry.
 * Renders nothing if the module has no beta status (the common case), so this
 * is safe to drop into every module shell unconditionally.
 *
 * Visual: soft amber background, small text, never dominant. Matches Tailwind
 * utility classes already present in the portal + module CSS.
 */
export function BetaBanner({ moduleSlug }: { moduleSlug: string }) {
  const mod = getModule(moduleSlug);
  if (!mod || !mod.betaStatus) return null;

  if (mod.betaStatus === "under-revision") {
    return (
      <div
        role="note"
        className="bg-amber-50 border-b border-amber-200 text-amber-900 text-xs px-4 py-2 text-center"
      >
        <span className="font-semibold">Beta — Under Revision.</span>{" "}
        This module is being rebuilt for topic depth. Scenarios may change.
      </div>
    );
  }

  return null;
}

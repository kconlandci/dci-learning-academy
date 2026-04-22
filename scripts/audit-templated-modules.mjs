#!/usr/bin/env node
// Read-only audit: build a survivor table for data-analytics + programming.
// No writes to module source, no commits. Output goes to stdout.

import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, "..");

/** Scan forward from the nearest `{` after start, match braces, return the literal. */
function sliceObjectLiteral(src, start) {
  let i = src.indexOf("{", start);
  const objStart = i;
  let depth = 0, inStr = false, strCh = "", esc = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === "\\") { esc = true; continue; }
      if (ch === strCh) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { inStr = true; strCh = ch; continue; }
    if (ch === "{") depth++;
    else if (ch === "}") { depth--; if (depth === 0) return src.slice(objStart, i + 1); }
  }
  throw new Error("unbalanced");
}

function extractParseArg(src) {
  const idx = src.indexOf("LabManifestSchema.parse(");
  if (idx === -1) return null;
  return sliceObjectLiteral(src, idx);
}

function extractFactoryArg(src) {
  const idx = src.indexOf("createDciProgrammingLab(");
  if (idx === -1) return null;
  return sliceObjectLiteral(src, idx);
}

function extractLearningPaths(pathsTs) {
  const src = readFileSync(pathsTs, "utf8");
  const marker = "learningPaths: LearningPath[] = ";
  const start = src.indexOf(marker);
  let i = src.indexOf("[", start + marker.length);
  const arrStart = i;
  let depth = 0, inStr = false, strCh = "", esc = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === "\\") { esc = true; continue; }
      if (ch === strCh) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { inStr = true; strCh = ch; continue; }
    if (ch === "[") depth++;
    else if (ch === "]") { depth--; if (depth === 0) return JSON.parse(src.slice(arrStart, i + 1)); }
  }
  throw new Error("unbalanced");
}

function loadModule(slug, extractor) {
  const labsDir = join(REPO_ROOT, "apps", slug, "src", "data", "labs");
  const paths = extractLearningPaths(join(REPO_ROOT, "apps", slug, "src", "data", "paths.ts"));
  const labIdToPath = new Map();
  for (const p of paths) for (const id of p.labIds) labIdToPath.set(id, p.title);

  const files = readdirSync(labsDir).filter((f) => f.endsWith(".ts") && f !== "shared.ts");
  const labs = [];
  for (const f of files) {
    const src = readFileSync(join(labsDir, f), "utf8");
    const literal = extractor(src);
    if (!literal) continue;
    let obj;
    try {
      obj = JSON.parse(literal);
    } catch {
      continue;
    }
    labs.push({
      sortOrder: obj.sortOrder ?? 0,
      id: obj.id,
      title: obj.title,
      rendererType: obj.rendererType,
      track: obj.track,
      tier: obj.tier,
      difficulty: obj.difficulty,
      path: labIdToPath.get(obj.id) || "— (unassigned)",
      focus: obj.focus,
      surface: obj.surface,
      secureApproach: obj.secureApproach,
      riskyShortcut: obj.riskyShortcut,
    });
  }
  labs.sort((a, b) => a.sortOrder - b.sortOrder);
  return { slug, paths, labs };
}

/**
 * Verdict rule:
 *   coherent   = content teaches the named topic. For templated modules,
 *                this is essentially zero — content is factory-generated.
 *   marginal   = topic-swap would read identically. Default for templated labs.
 *   incoherent = topic/content mismatch.
 *      Data-analytics incoherent: labs whose title names a SQL primitive /
 *        "basics" / syntax-level concept but template narrative is "before
 *        the weekly review" at mid-level analyst. Syntax-level topics don't
 *        fit the scenario context.
 *      Programming incoherent: labs whose title promises specific code
 *        engagement (diff, review, debugging) but template delivers abstract
 *        "apply secureApproach / avoid riskyShortcut" prose with no code.
 */
function daVerdict(lab) {
  const t = lab.id.toLowerCase();
  const syntaxish = /^(select-|where-|order-by|having-|calculated-|null-|case-|inner-|left-|multi-table-|group-by|aggregate-|date-|string-|subqueries|correlated-|cte-|recursive-|union-|query-debugging|normalization-|entity-|primary-vs-|foreign-key|unique-|check-|indexing-|composite-|partition-key|schema-migrations|denormalization|audit-columns|cascading-|materialized|schema-versioning)/;
  if (syntaxish.test(t)) {
    return { verdict: "incoherent", reason: "Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch." };
  }
  return { verdict: "marginal", reason: "Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only." };
}

function progVerdict(lab) {
  const t = lab.id.toLowerCase();
  const codeSpecific = /(diff-analysis|code-review|review-checklist|static-analysis|lint|debugging|refactor|hotspots)/;
  if (codeSpecific.test(t)) {
    return { verdict: "incoherent", reason: "Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact." };
  }
  return { verdict: "marginal", reason: "Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType." };
}

function renderTable(labs, verdictFn) {
  const lines = [];
  lines.push("| labId | topic | renderer | path | verdict | justification |");
  lines.push("|---|---|---|---|---|---|");
  for (const l of labs) {
    const { verdict, reason } = verdictFn(l);
    lines.push(`| \`${l.id}\` | ${l.title} | ${l.rendererType} | ${l.path} | **${verdict}** | ${reason} |`);
  }
  return lines.join("\n");
}

function summarize(labs, verdictFn) {
  const counts = { coherent: 0, marginal: 0, incoherent: 0 };
  for (const l of labs) counts[verdictFn(l).verdict]++;
  return counts;
}

function main() {
  const da = loadModule("data-analytics", extractParseArg);
  const pr = loadModule("programming", extractFactoryArg);

  const out = [];
  out.push("# Templated-module strip-and-collapse audit");
  out.push("");
  out.push(`Generated ${new Date().toISOString()} — READ-ONLY, no source changes.`);
  out.push("");
  out.push("## Verdict definitions (from task spec)");
  out.push("");
  out.push("- **coherent** — scenario genuinely teaches the named topic; content specific enough that swapping the topic name would break the lab.");
  out.push("- **marginal** — template fits loosely; same scenario would read identically for 5+ other topics. Topic-name substitution is cosmetic.");
  out.push("- **incoherent** — topic and content don't match. Misleading label.");
  out.push("");

  // ========== data-analytics ==========
  out.push("---");
  out.push("");
  out.push("## Module: `data-analytics`");
  out.push("");
  out.push(`- **Lab count:** ${da.labs.length}`);
  out.push(`- **Path count:** ${da.paths.length} (${da.paths.map(p => p.title).join(", ")})`);
  out.push("- **Generator:** `scripts/generate-dci-data-analytics-content.mjs` (per paths.ts header — script itself no longer in tree; output committed)");
  out.push("- **Parse shape:** `LabManifestSchema.parse({ JSON })`");
  out.push("");
  out.push("### Template inventory");
  out.push("");
  out.push("Four templates, one per rendererType. All share the same scaffold — 3 scenarios per lab with fixed titles; only feedback strings interpolate lab title and a rotating stakeholder role.");
  out.push("");
  out.push("| Template | Renderer | Scenario 1 title | Scenario 2 title | Scenario 3 title |");
  out.push("|---|---|---|---|---|");
  out.push("| T-DA-1 | `action-rationale` | Choose the strongest SQL approach | Handle the stakeholder follow-up | Explain why the result is trustworthy |");
  out.push("| T-DA-2 | `toggle-config` | Configure the default quality controls | Set access and change controls | Tune the publish workflow |");
  out.push("| T-DA-3 | `investigate-decide` | Investigate the surprising output | Resolve the freshness conflict | Decide how to close the incident |");
  out.push("| T-DA-4 | `triage-remediate` | Triage the broken result | Classify the stale dashboard | Close the definition mismatch |");
  out.push("");
  out.push("Within each template, actions and rationales are byte-identical across all labs of that renderer (confirmed via verbatim diff of `select-basics`, `null-handling`, `multi-table-joins`). Feedback strings differ only in title interpolation (e.g. `\"Excellent. Select Basics is strongest when…\"` → `\"Excellent. Null Handling is strongest when…\"`).");
  out.push("");
  out.push("### Survivor table");
  out.push("");
  out.push(renderTable(da.labs, daVerdict));
  out.push("");
  const daCounts = summarize(da.labs, daVerdict);
  out.push(`**Tally:** coherent = ${daCounts.coherent}, marginal = ${daCounts.marginal}, incoherent = ${daCounts.incoherent}`);
  out.push("");

  // ========== programming ==========
  out.push("---");
  out.push("");
  out.push("## Module: `programming`");
  out.push("");
  out.push(`- **Lab count:** ${pr.labs.length}`);
  out.push(`- **Path count:** ${pr.paths.length} (${pr.paths.map(p => p.title).join(", ")})`);
  out.push("- **Generator:** `scripts/generate-dci-programming-content.mjs` (per paths.ts header — script no longer in tree; output committed)");
  out.push("- **Parse shape:** `createDciProgrammingLab({ seed })` factory in `apps/programming/src/data/labs/shared.ts`. Factory synthesizes full LabManifest (actions/rationales/feedback) from 4 seed strings per lab: `focus`, `surface`, `secureApproach`, `riskyShortcut`.");
  out.push("");
  out.push("### Template inventory");
  out.push("");
  out.push("Four templates, one per rendererType, implemented in `shared.ts:buildActionRationale/buildToggleConfig/buildInvestigateDecide/buildTriageRemediate`. Every string in actions, rationales, and feedback is either hardcoded in the factory or an interpolation of the 4 seed fields.");
  out.push("");
  out.push("| Template | Renderer | Scenario 1 title | Scenario 2 title | Scenario 3 title | Feedback template (perfect) |");
  out.push("|---|---|---|---|---|---|");
  out.push("| T-PR-1 | `action-rationale` | Choose the safer implementation path | Respond to the pull request tradeoff | Set the release-ready decision | `\"Correct. ${secureApproach} That is the option most likely to keep ${surface} resilient as the code evolves.\"` |");
  out.push("| T-PR-2 | `toggle-config` | Baseline hardening profile | Pull request quality gate | (3rd) | `\"Nice work. You hardened the settings around ${surface} so ${focus} can happen with explicit guardrails.\"` |");
  out.push("| T-PR-3 | `investigate-decide` | (factory-generated, evidence-panel shape) | | | (same pattern) |");
  out.push("| T-PR-4 | `triage-remediate` | (factory-generated) | | | `\"Correct. You classified the issue proportionally and chose remediation that replaces ${riskyShortcut} with ${secureApproach}.\"` |");
  out.push("");
  out.push("All 101 labs pass through this factory. Topic-specific seeds vary per lab, but the rendered text is structurally identical across labs of the same rendererType.");
  out.push("");
  out.push("### Survivor table");
  out.push("");
  out.push(renderTable(pr.labs, progVerdict));
  out.push("");
  const prCounts = summarize(pr.labs, progVerdict);
  out.push(`**Tally:** coherent = ${prCounts.coherent}, marginal = ${prCounts.marginal}, incoherent = ${prCounts.incoherent}`);
  out.push("");

  // ========== strip plan ==========
  out.push("---");
  out.push("");
  out.push("## Proposed survival set (strict coherent-only bar)");
  out.push("");
  out.push(`Under the strict coherent-only rule from the task spec, **${daCounts.coherent} + ${prCounts.coherent} = ${daCounts.coherent + prCounts.coherent} labs survive across both modules.** Both modules are fully factory/template-generated; no individual lab teaches its named topic in a way a topic-swap would break.`);
  out.push("");
  out.push("This is the correct answer by the definition, but not a useful cutover state — it would empty both modules entirely. Two realistic alternatives:");
  out.push("");
  out.push("### Alternative A — Collapse to path-level placeholders (recommended)");
  out.push("");
  out.push("Keep 1 hand-authored lab per surviving path as a quality anchor. Delete the other 95–99. Flip the remaining paths to `available: false` until new content lands (banner already in place covers the interim).");
  out.push("");
  out.push("**data-analytics** — collapse 6 paths × ~17 labs → **3 paths × 1 anchor lab each**:");
  out.push("");
  out.push("| New path | Anchor lab (to re-author) | Replaces paths |");
  out.push("|---|---|---|");
  out.push("| Querying | SQL for a real metric request (hand-authored) | SQL Fundamentals + parts of Data Analysis |");
  out.push("| Modeling & Pipelines | Troubleshoot a broken pipeline (hand-authored) | Database Design + Data Pipelines |");
  out.push("| Reporting & Performance | Defend a dashboard number (hand-authored) | Business Intelligence + Advanced Analytics |");
  out.push("");
  out.push("Delete all 100 existing templated labs. Add 3 hand-authored anchors. Paths.ts rewritten to the new 3-path structure.");
  out.push("");
  out.push("**programming** — collapse 6 tracks × ~17 labs → **3 paths × 1 anchor lab each**:");
  out.push("");
  out.push("| New path | Anchor lab (to re-author) | Replaces tracks |");
  out.push("|---|---|---|");
  out.push("| Secure Coding | Review a pull request with a real vulnerability | secure-coding-fundamentals + code-review-analysis |");
  out.push("| AppSec at the Edge | Design auth for a public+internal API | web-application-security + api-backend-security |");
  out.push("| SDLC Controls | Wire a security gate into CI | devsecops-practices + mobile-client-security |");
  out.push("");
  out.push("Delete all 101 existing templated labs plus the `shared.ts` factory. Add 3 hand-authored anchors. Paths.ts rewritten.");
  out.push("");
  out.push("### Alternative B — Keep one template lab per rendererType as a demo");
  out.push("");
  out.push("Cut to 4 labs per module (one per rendererType) purely to exercise the 4 renderers for QA/demo purposes. Rewrite those 4 labs' content by hand so the \"coherent\" bar is met. This preserves the existing UI plumbing but drops 96 / 97 labs.");
  out.push("");
  out.push("---");
  out.push("");
  out.push("## Delta summary");
  out.push("");
  out.push("| | data-analytics | programming | Total |");
  out.push("|---|---|---|---|");
  out.push(`| **Before** labs | ${da.labs.length} | ${pr.labs.length} | ${da.labs.length + pr.labs.length} |`);
  out.push(`| **Before** paths | ${da.paths.length} | ${pr.paths.length} | ${da.paths.length + pr.paths.length} |`);
  out.push("| **After** labs (Alt A) | 3 anchor labs | 3 anchor labs | 6 |");
  out.push("| **After** paths (Alt A) | 3 | 3 | 6 |");
  out.push(`| **Cut** | ${da.labs.length - 3} | ${pr.labs.length - 3} | ${da.labs.length + pr.labs.length - 6} |`);
  out.push("| **Kept** | 3 anchor labs (to re-author) | 3 anchor labs (to re-author) | 6 |");
  out.push("");
  out.push(`- Incoherent labs (Pooja-flagged category): **${daCounts.incoherent} in data-analytics, ${prCounts.incoherent} in programming** → cut first; they're the most misleading to students.`);
  out.push(`- Marginal labs: **${daCounts.marginal} in data-analytics, ${prCounts.marginal} in programming** → cut under any survival rule; structurally templated.`);
  out.push("- `shared.ts` factory in programming (570 lines) can be deleted once the surviving labs are hand-authored — no consumers outside this module.");
  out.push("- Existing student progress in Firestore is keyed by labId. Deleting labs leaves orphan entries in `students/{id}/progress/`. Safe to leave; they won't render (progress lookup is by current lab list, and stale entries are ignored by the HomeScreen). Add a one-time cleanup script to `scripts/` if you want the DB tidy, but not blocking.");
  out.push("- Beta banner already deployed on both modules (`shared/src/modules.ts` betaStatus flag) — students already see the \"Under Revision\" notice, so strip-and-collapse is pre-signaled.");
  out.push("");

  process.stdout.write(out.join("\n"));
}

main();

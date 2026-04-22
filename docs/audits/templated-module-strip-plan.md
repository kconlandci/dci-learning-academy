# Templated-module strip-and-collapse audit

Generated 2026-04-22T22:57:23.132Z — READ-ONLY, no source changes.

## Verdict definitions (from task spec)

- **coherent** — scenario genuinely teaches the named topic; content specific enough that swapping the topic name would break the lab.
- **marginal** — template fits loosely; same scenario would read identically for 5+ other topics. Topic-name substitution is cosmetic.
- **incoherent** — topic and content don't match. Misleading label.

---

## Module: `data-analytics`

- **Lab count:** 100
- **Path count:** 6 (SQL Fundamentals, Database Design, Data Analysis, Data Pipelines, Business Intelligence, Advanced Analytics)
- **Generator:** `scripts/generate-dci-data-analytics-content.mjs` (per paths.ts header — script itself no longer in tree; output committed)
- **Parse shape:** `LabManifestSchema.parse({ JSON })`

### Template inventory

Four templates, one per rendererType. All share the same scaffold — 3 scenarios per lab with fixed titles; only feedback strings interpolate lab title and a rotating stakeholder role.

| Template | Renderer | Scenario 1 title | Scenario 2 title | Scenario 3 title |
|---|---|---|---|---|
| T-DA-1 | `action-rationale` | Choose the strongest SQL approach | Handle the stakeholder follow-up | Explain why the result is trustworthy |
| T-DA-2 | `toggle-config` | Configure the default quality controls | Set access and change controls | Tune the publish workflow |
| T-DA-3 | `investigate-decide` | Investigate the surprising output | Resolve the freshness conflict | Decide how to close the incident |
| T-DA-4 | `triage-remediate` | Triage the broken result | Classify the stale dashboard | Close the definition mismatch |

Within each template, actions and rationales are byte-identical across all labs of that renderer (confirmed via verbatim diff of `select-basics`, `null-handling`, `multi-table-joins`). Feedback strings differ only in title interpolation (e.g. `"Excellent. Select Basics is strongest when…"` → `"Excellent. Null Handling is strongest when…"`).

### Survivor table

| labId | topic | renderer | path | verdict | justification |
|---|---|---|---|---|---|
| `select-basics` | Select Basics | action-rationale | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `where-filters` | Where Filters | toggle-config | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `order-by-limit` | Order By and Limit | investigate-decide | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `calculated-columns` | Calculated Columns | triage-remediate | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `null-handling` | Null Handling | action-rationale | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `case-expressions` | Case Expressions | toggle-config | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `inner-joins` | Inner Joins | investigate-decide | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `left-joins` | Left Joins | triage-remediate | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `multi-table-joins` | Multi-Table Joins | action-rationale | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `group-by-basics` | Group By Basics | toggle-config | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `having-filters` | Having Filters | investigate-decide | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `aggregate-metrics` | Aggregate Metrics | triage-remediate | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `date-functions` | Date Functions | action-rationale | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `string-cleanup` | String Cleanup | toggle-config | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `subqueries` | Subqueries | investigate-decide | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `correlated-subqueries` | Correlated Subqueries | triage-remediate | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `cte-basics` | CTE Basics | action-rationale | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `recursive-ctes` | Recursive CTEs | toggle-config | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `union-set-ops` | Union and Set Operations | investigate-decide | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `query-debugging` | Query Debugging | triage-remediate | SQL Fundamentals | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `normalization-basics` | Normalization Basics | action-rationale | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `entity-relationship-mapping` | Entity Relationship Mapping | toggle-config | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `primary-vs-surrogate-keys` | Primary vs Surrogate Keys | investigate-decide | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `foreign-key-design` | Foreign Key Design | triage-remediate | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `unique-constraints` | Unique Constraints | action-rationale | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `check-constraints` | Check Constraints | toggle-config | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `indexing-strategy` | Indexing Strategy | investigate-decide | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `composite-indexes` | Composite Indexes | triage-remediate | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `partition-key-planning` | Partition Key Planning | action-rationale | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `schema-migrations` | Schema Migrations | toggle-config | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `denormalization-tradeoffs` | Denormalization Tradeoffs | investigate-decide | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `audit-columns` | Audit Columns | triage-remediate | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `cascading-rules` | Cascading Rules | action-rationale | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `materialized-views` | Materialized Views | toggle-config | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `schema-versioning` | Schema Versioning | investigate-decide | Database Design | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `cohort-retention` | Cohort Retention | triage-remediate | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `rolling-averages` | Rolling Averages | action-rationale | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `percentile-analysis` | Percentile Analysis | toggle-config | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `median-with-window-functions` | Median with Window Functions | investigate-decide | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `rank-and-dense-rank` | Rank and Dense Rank | triage-remediate | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `lag-lead-anomalies` | Lag and Lead Anomalies | action-rationale | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `funnel-analysis` | Funnel Analysis | toggle-config | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `customer-segmentation` | Customer Segmentation | investigate-decide | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `basket-analysis` | Basket Analysis | triage-remediate | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `revenue-by-region` | Revenue by Region | action-rationale | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `pivot-cross-tab` | Pivot Cross Tab | toggle-config | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `variance-to-target` | Variance to Target | investigate-decide | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `conversion-rate-analysis` | Conversion Rate Analysis | triage-remediate | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `seasonality-detection` | Seasonality Detection | action-rationale | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `outlier-screening` | Outlier Screening | toggle-config | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `statistical-sampling` | Statistical Sampling | investigate-decide | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `confidence-interval-prep` | Confidence Interval Prep | triage-remediate | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `ab-test-readout` | A/B Test Readout | action-rationale | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `inventory-turnover-analysis` | Inventory Turnover Analysis | toggle-config | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `churn-signal-analysis` | Churn Signal Analysis | investigate-decide | Data Analysis | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `ingestion-checkpoints` | Ingestion Checkpoints | triage-remediate | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `deduplication-rules` | Deduplication Rules | action-rationale | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `schema-drift-triage` | Schema Drift Triage | toggle-config | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `null-imputation-policy` | Null Imputation Policy | investigate-decide | Data Pipelines | **incoherent** | Title names SQL primitive or beginner syntax topic; template narrative is senior analyst at weekly review — context mismatch. |
| `type-casting-failures` | Type Casting Failures | triage-remediate | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `late-arriving-data` | Late Arriving Data | action-rationale | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `incremental-loads` | Incremental Loads | toggle-config | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `full-refresh-vs-incremental` | Full Refresh vs Incremental | investigate-decide | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `surrogate-key-generation` | Surrogate Key Generation | triage-remediate | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `data-quality-thresholds` | Data Quality Thresholds | action-rationale | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `reconciliation-queries` | Reconciliation Queries | toggle-config | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `orchestration-dependencies` | Orchestration Dependencies | investigate-decide | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `backfill-planning` | Backfill Planning | triage-remediate | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `pipeline-sla-monitoring` | Pipeline SLA Monitoring | action-rationale | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `transformation-lineage` | Transformation Lineage | toggle-config | Data Pipelines | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `executive-kpi-scorecard` | Executive KPI Scorecard | investigate-decide | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `dashboard-filter-design` | Dashboard Filter Design | triage-remediate | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `metric-layer-governance` | Metric Layer Governance | action-rationale | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `reporting-grain-alignment` | Reporting Grain Alignment | toggle-config | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `self-service-dataset-curation` | Self-Service Dataset Curation | investigate-decide | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `fiscal-calendar-reporting` | Fiscal Calendar Reporting | triage-remediate | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `sales-pipeline-forecasting` | Sales Pipeline Forecasting | action-rationale | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `customer-support-dashboard` | Customer Support Dashboard | toggle-config | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `marketing-attribution-reporting` | Marketing Attribution Reporting | investigate-decide | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `finance-close-reporting` | Finance Close Reporting | triage-remediate | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `inventory-dashboard-storytelling` | Inventory Dashboard Storytelling | action-rationale | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `stakeholder-metric-definitions` | Stakeholder Metric Definitions | toggle-config | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `drill-down-paths` | Drill Down Paths | investigate-decide | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `alert-threshold-reporting` | Alert Threshold Reporting | triage-remediate | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `narrative-insights` | Narrative Insights | action-rationale | Business Intelligence | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `query-plan-optimization` | Query Plan Optimization | toggle-config | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `join-order-tuning` | Join Order Tuning | investigate-decide | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `partition-pruning` | Partition Pruning | triage-remediate | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `clustering-strategy` | Clustering Strategy | action-rationale | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `materialization-vs-compute` | Materialization vs Compute | toggle-config | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `stored-procedure-review` | Stored Procedure Review | investigate-decide | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `transaction-isolation-choices` | Transaction Isolation Choices | triage-remediate | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `lock-contention-triage` | Lock Contention Triage | action-rationale | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `temp-table-optimization` | Temp Table Optimization | toggle-config | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `workload-management` | Workload Management | investigate-decide | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `cost-based-optimization` | Cost Based Optimization | triage-remediate | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `index-maintenance-automation` | Index Maintenance Automation | action-rationale | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `parameter-sniffing-analysis` | Parameter Sniffing Analysis | toggle-config | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `warehouse-scaling-decisions` | Warehouse Scaling Decisions | investigate-decide | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |
| `cache-invalidation-analytics` | Cache Invalidation Analytics | triage-remediate | Advanced Analytics | **marginal** | Factory-templated: scenarios, actions, rationales, and feedback identical to other labs of same rendererType; topic-name interpolation only. |

**Tally:** coherent = 0, marginal = 64, incoherent = 36

---

## Module: `programming`

- **Lab count:** 100
- **Path count:** 6 (Secure Coding Fundamentals, Web Application Security, Code Review & Analysis, DevSecOps Practices, API & Backend Security, Mobile & Client Security)
- **Generator:** `scripts/generate-dci-programming-content.mjs` (per paths.ts header — script no longer in tree; output committed)
- **Parse shape:** `createDciProgrammingLab({ seed })` factory in `apps/programming/src/data/labs/shared.ts`. Factory synthesizes full LabManifest (actions/rationales/feedback) from 4 seed strings per lab: `focus`, `surface`, `secureApproach`, `riskyShortcut`.

### Template inventory

Four templates, one per rendererType, implemented in `shared.ts:buildActionRationale/buildToggleConfig/buildInvestigateDecide/buildTriageRemediate`. Every string in actions, rationales, and feedback is either hardcoded in the factory or an interpolation of the 4 seed fields.

| Template | Renderer | Scenario 1 title | Scenario 2 title | Scenario 3 title | Feedback template (perfect) |
|---|---|---|---|---|---|
| T-PR-1 | `action-rationale` | Choose the safer implementation path | Respond to the pull request tradeoff | Set the release-ready decision | `"Correct. ${secureApproach} That is the option most likely to keep ${surface} resilient as the code evolves."` |
| T-PR-2 | `toggle-config` | Baseline hardening profile | Pull request quality gate | (3rd) | `"Nice work. You hardened the settings around ${surface} so ${focus} can happen with explicit guardrails."` |
| T-PR-3 | `investigate-decide` | (factory-generated, evidence-panel shape) | | | (same pattern) |
| T-PR-4 | `triage-remediate` | (factory-generated) | | | `"Correct. You classified the issue proportionally and chose remediation that replaces ${riskyShortcut} with ${secureApproach}."` |

All 101 labs pass through this factory. Topic-specific seeds vary per lab, but the rendered text is structurally identical across labs of the same rendererType.

### Survivor table

| labId | topic | renderer | path | verdict | justification |
|---|---|---|---|---|---|
| `input-validation-basics` | Input Validation Basics | action-rationale | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `canonicalization-normalization` | Canonicalization & Normalization | toggle-config | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `output-encoding-templates` | Output Encoding in Templates | investigate-decide | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `safe-dom-updates` | Safe DOM Updates | triage-remediate | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `authentication-basics` | Authentication Basics | action-rationale | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `registration-rate-limits` | Registration & Login Rate Limits | toggle-config | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `session-id-generation` | Session ID Generation | investigate-decide | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `session-fixation-defense` | Session Fixation Defense | triage-remediate | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-error-handling` | Secure Error Handling | action-rationale | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-logging-basics` | Secure Logging Basics | toggle-config | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `dependency-boundary-checks` | Dependency Boundary Checks | investigate-decide | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `least-privilege-defaults` | Least-Privilege Defaults | triage-remediate | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `owasp-top10-mapping` | OWASP Top 10 Mapping | action-rationale | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `insecure-deserialization-basics` | Insecure Deserialization Basics | toggle-config | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `path-traversal-defense` | Path Traversal Defense | investigate-decide | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `command-injection-guardrails` | Command Injection Guardrails | triage-remediate | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secrets-in-code-review` | Secrets in Code Review | action-rationale | Secure Coding Fundamentals | **incoherent** | Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact. |
| `memory-safe-string-handling` | Memory-Safe String Handling | toggle-config | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-feature-rollouts` | Secure Feature Rollouts | investigate-decide | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `threat-modeling-for-devs` | Threat Modeling for Developers | triage-remediate | Secure Coding Fundamentals | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `reflected-xss-prevention` | Reflected XSS Prevention | action-rationale | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `stored-xss-comment-moderation` | Stored XSS Comment Moderation | toggle-config | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `dom-xss-client-rendering` | DOM XSS in Client Rendering | investigate-decide | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `csrf-token-rotation` | CSRF Token Rotation | triage-remediate | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `same-site-cookie-policies` | SameSite Cookie Policies | action-rationale | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `sql-parameterized-queries` | SQL Parameterized Queries | toggle-config | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `orm-query-builder-safety` | ORM Query Builder Safety | investigate-decide | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `content-security-policy-basics` | Content Security Policy Basics | triage-remediate | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `clickjacking-frame-ancestors` | Clickjacking & Frame Ancestors | action-rationale | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-cookie-hardening` | Secure Cookie Hardening | toggle-config | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `file-upload-validation` | File Upload Validation | investigate-decide | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `template-injection-defense` | Template Injection Defense | triage-remediate | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `open-redirect-controls` | Open Redirect Controls | action-rationale | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `ssrf-guardrails` | SSRF Guardrails | toggle-config | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `cors-origin-review` | CORS Origin Review | investigate-decide | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `websocket-session-security` | WebSocket Session Security | triage-remediate | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `cache-poisoning-defense` | Cache Poisoning Defense | action-rationale | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `third-party-script-governance` | Third-Party Script Governance | toggle-config | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `browser-storage-hygiene` | Browser Storage Hygiene | investigate-decide | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `web-error-observability` | Web Error Observability | triage-remediate | Web Application Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `auth-bypass-pull-requests` | Auth Bypass in Pull Requests | action-rationale | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `insecure-randomness-review` | Insecure Randomness Review | toggle-config | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `taint-flow-review` | Taint Flow Review | investigate-decide | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `regex-dos-review` | Regex DoS Review | triage-remediate | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `static-analysis-basics` | Static Analysis Basics | action-rationale | Code Review & Analysis | **incoherent** | Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact. |
| `dependency-scan-triage` | Dependency Scan Triage | toggle-config | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `code-smell-risk-ranking` | Code Smell Risk Ranking | investigate-decide | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `unsafe-crypto-review` | Unsafe Crypto Review | triage-remediate | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `access-control-diff-analysis` | Access Control Diff Analysis | action-rationale | Code Review & Analysis | **incoherent** | Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact. |
| `logging-gap-review` | Logging Gap Review | toggle-config | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secrets-detection-prs` | Secrets Detection in PRs | investigate-decide | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `review-comments-security` | Review Comments for Security | triage-remediate | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-refactor-triage` | Secure Refactor Triage | action-rationale | Code Review & Analysis | **incoherent** | Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact. |
| `architecture-hotspots-analysis` | Architecture Hotspots Analysis | toggle-config | Code Review & Analysis | **incoherent** | Title promises hands-on code engagement (diff / review / static analysis / debugging); template delivers abstract prose with no code artifact. |
| `sast-rule-tuning-review` | SAST Rule Tuning Review | investigate-decide | Code Review & Analysis | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `ci-pipeline-least-privilege` | CI Pipeline Least Privilege | triage-remediate | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `build-agent-secrets-management` | Build Agent Secrets Management | action-rationale | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `sbom-generation-review` | SBOM Generation & Review | toggle-config | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `container-base-image-hardening` | Container Base Image Hardening | investigate-decide | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `dockerfile-security-checks` | Dockerfile Security Checks | triage-remediate | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `kubernetes-manifest-security` | Kubernetes Manifest Security | action-rationale | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `iac-scanning` | Infrastructure as Code Scanning | toggle-config | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `policy-as-code-guardrails` | Policy as Code Guardrails | investigate-decide | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `shift-left-security-tests` | Shift-Left Security Tests | triage-remediate | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `artifact-signing-verification` | Artifact Signing & Verification | action-rationale | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `ephemeral-environment-security` | Ephemeral Environment Security | toggle-config | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `dependency-cache-hardening` | Dependency Cache Hardening | investigate-decide | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `release-approval-controls` | Release Approval Controls | triage-remediate | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `cloud-workload-identity` | Cloud Workload Identity | action-rationale | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `incident-ready-pipelines` | Incident-Ready Pipelines | toggle-config | DevSecOps Practices | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `api-authentication-patterns` | API Authentication Patterns | investigate-decide | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `authorization-check-order` | Authorization Check Order | triage-remediate | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `rate-limiting-strategies` | Rate Limiting Strategies | action-rationale | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `json-input-sanitization` | JSON Input Sanitization | toggle-config | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `jwt-validation-basics` | JWT Validation Basics | investigate-decide | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `refresh-token-rotation` | Refresh Token Rotation | triage-remediate | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `oauth-redirect-validation` | OAuth Redirect Validation | action-rationale | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `service-to-service-auth` | Service-to-Service Auth | toggle-config | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `graphql-resolver-authorization` | GraphQL Resolver Authorization | investigate-decide | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `webhook-signature-verification` | Webhook Signature Verification | triage-remediate | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `idempotency-replay-defense` | Idempotency & Replay Defense | action-rationale | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `job-queue-hardening` | Job Queue Hardening | toggle-config | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `multi-tenant-data-isolation` | Multi-Tenant Data Isolation | investigate-decide | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `api-versioning-security` | API Versioning & Security | triage-remediate | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `backend-abuse-observability` | Backend Abuse Observability | action-rationale | API & Backend Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-storage-basics` | Secure Storage Basics | toggle-config | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `certificate-pinning-decisions` | Certificate Pinning Decisions | investigate-decide | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `mobile-auth-token-handling` | Mobile Auth Token Handling | triage-remediate | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `reverse-engineering-risk-review` | Reverse Engineering Risk Review | action-rationale | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `obfuscation-symbol-stripping` | Obfuscation & Symbol Stripping | toggle-config | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `secure-mobile-networking` | Secure Mobile Networking | investigate-decide | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `local-data-encryption` | Local Data Encryption | triage-remediate | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `mobile-logging-redaction` | Mobile Logging Redaction | action-rationale | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `clipboard-screenshot-hygiene` | Clipboard & Screenshot Hygiene | toggle-config | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `deep-link-validation` | Deep Link Validation | investigate-decide | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `rooted-device-detection` | Rooted Device Detection | triage-remediate | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `client-side-secret-avoidance` | Client-Side Secret Avoidance | action-rationale | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `biometric-fallback-security` | Biometric Fallback Security | toggle-config | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `third-party-sdk-review` | Third-Party SDK Review | investigate-decide | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |
| `mobile-data-leakage-prevention` | Mobile Data Leakage Prevention | triage-remediate | Mobile & Client Security | **marginal** | Factory-templated via createDciProgrammingLab: scenarios, actions, rationales, feedback all synthesized from 4 seed strings; same shape across all labs of same rendererType. |

**Tally:** coherent = 0, marginal = 95, incoherent = 5

---

## Proposed survival set (strict coherent-only bar)

Under the strict coherent-only rule from the task spec, **0 + 0 = 0 labs survive across both modules.** Both modules are fully factory/template-generated; no individual lab teaches its named topic in a way a topic-swap would break.

This is the correct answer by the definition, but not a useful cutover state — it would empty both modules entirely. Two realistic alternatives:

### Alternative A — Collapse to path-level placeholders (recommended)

Keep 1 hand-authored lab per surviving path as a quality anchor. Delete the other 95–99. Flip the remaining paths to `available: false` until new content lands (banner already in place covers the interim).

**data-analytics** — collapse 6 paths × ~17 labs → **3 paths × 1 anchor lab each**:

| New path | Anchor lab (to re-author) | Replaces paths |
|---|---|---|
| Querying | SQL for a real metric request (hand-authored) | SQL Fundamentals + parts of Data Analysis |
| Modeling & Pipelines | Troubleshoot a broken pipeline (hand-authored) | Database Design + Data Pipelines |
| Reporting & Performance | Defend a dashboard number (hand-authored) | Business Intelligence + Advanced Analytics |

Delete all 100 existing templated labs. Add 3 hand-authored anchors. Paths.ts rewritten to the new 3-path structure.

**programming** — collapse 6 tracks × ~17 labs → **3 paths × 1 anchor lab each**:

| New path | Anchor lab (to re-author) | Replaces tracks |
|---|---|---|
| Secure Coding | Review a pull request with a real vulnerability | secure-coding-fundamentals + code-review-analysis |
| AppSec at the Edge | Design auth for a public+internal API | web-application-security + api-backend-security |
| SDLC Controls | Wire a security gate into CI | devsecops-practices + mobile-client-security |

Delete all 101 existing templated labs plus the `shared.ts` factory. Add 3 hand-authored anchors. Paths.ts rewritten.

### Alternative B — Keep one template lab per rendererType as a demo

Cut to 4 labs per module (one per rendererType) purely to exercise the 4 renderers for QA/demo purposes. Rewrite those 4 labs' content by hand so the "coherent" bar is met. This preserves the existing UI plumbing but drops 96 / 97 labs.

---

## Delta summary

| | data-analytics | programming | Total |
|---|---|---|---|
| **Before** labs | 100 | 100 | 200 |
| **Before** paths | 6 | 6 | 12 |
| **After** labs (Alt A) | 3 anchor labs | 3 anchor labs | 6 |
| **After** paths (Alt A) | 3 | 3 | 6 |
| **Cut** | 97 | 97 | 194 |
| **Kept** | 3 anchor labs (to re-author) | 3 anchor labs (to re-author) | 6 |

- Incoherent labs (Pooja-flagged category): **36 in data-analytics, 5 in programming** → cut first; they're the most misleading to students.
- Marginal labs: **64 in data-analytics, 95 in programming** → cut under any survival rule; structurally templated.
- `shared.ts` factory in programming (570 lines) can be deleted once the surviving labs are hand-authored — no consumers outside this module.
- Existing student progress in Firestore is keyed by labId. Deleting labs leaves orphan entries in `students/{id}/progress/`. Safe to leave; they won't render (progress lookup is by current lab list, and stale entries are ignored by the HomeScreen). Add a one-time cleanup script to `scripts/` if you want the DB tidy, but not blocking.
- Beta banner already deployed on both modules (`shared/src/modules.ts` betaStatus flag) — students already see the "Under Revision" notice, so strip-and-collapse is pre-signaled.

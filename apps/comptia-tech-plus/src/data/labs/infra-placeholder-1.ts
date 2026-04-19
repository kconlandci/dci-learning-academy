import type { LabManifest } from "../../types/manifest";

export const labManifest: LabManifest = {
  schemaVersion: "1.1",
  id: "infra-placeholder-1",
  version: 1,
  title: "Placeholder: Infrastructure Scenario 1",
  tier: "beginner",
  track: "infrastructure",
  difficulty: "easy",
  accessLevel: "free",
  tags: ["placeholder", "infrastructure", "scaffold"],
  description:
    "Placeholder scenario used to validate the Tech+ scaffold. Real exam-aligned content is in development.",
  estimatedMinutes: 5,
  learningObjectives: [
    "Confirm the scaffold end-to-end path works",
    "Verify Firestore progress writes succeed",
    "Validate renderer loads without errors",
  ],
  sortOrder: 100,
  status: "published",
  prerequisites: [],
  rendererType: "action-rationale",
  scenarios: [
    {
      id: "ip1-s1",
      type: "action-rationale",
      title: "Placeholder Scenario 1",
      context:
        "This is a placeholder scenario used to validate the scaffold. Real content coming.",
      actions: [
        { id: "ip1-s1-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip1-s1-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip1-s1-a",
      rationales: [
        { id: "ip1-s1-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip1-s1-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip1-s1-r1",
      feedback: {
        perfect: "Placeholder perfect feedback.",
        partial: "Placeholder partial feedback.",
        wrong: "Placeholder wrong feedback.",
      },
    },
    {
      id: "ip1-s2",
      type: "action-rationale",
      title: "Placeholder Scenario 2",
      context: "Second placeholder scenario.",
      actions: [
        { id: "ip1-s2-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip1-s2-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip1-s2-a",
      rationales: [
        { id: "ip1-s2-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip1-s2-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip1-s2-r1",
      feedback: {
        perfect: "Placeholder perfect feedback.",
        partial: "Placeholder partial feedback.",
        wrong: "Placeholder wrong feedback.",
      },
    },
    {
      id: "ip1-s3",
      type: "action-rationale",
      title: "Placeholder Scenario 3",
      context: "Third placeholder scenario.",
      actions: [
        { id: "ip1-s3-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip1-s3-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip1-s3-a",
      rationales: [
        { id: "ip1-s3-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip1-s3-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip1-s3-r1",
      feedback: {
        perfect: "Placeholder perfect feedback.",
        partial: "Placeholder partial feedback.",
        wrong: "Placeholder wrong feedback.",
      },
    },
  ],
  hints: [
    "Placeholder hint one.",
    "Placeholder hint two.",
    "Placeholder hint three.",
  ],
  scoring: {
    maxScore: 100,
    hintPenalty: 5,
    penalties: { perfect: 0, partial: 10, wrong: 20 },
    passingThresholds: { pass: 70, partial: 40 },
  },
  careerInsight: "Placeholder career insight — real content coming.",
  toolRelevance: ["Placeholder"],
  createdAt: "2026-04-17T00:00:00Z",
  updatedAt: "2026-04-17T00:00:00Z",
};

import type { LabManifest } from "../../types/manifest";

export const labManifest: LabManifest = {
  schemaVersion: "1.1",
  id: "infra-placeholder-2",
  version: 1,
  title: "Placeholder: Infrastructure Scenario 2",
  tier: "beginner",
  track: "infrastructure",
  difficulty: "easy",
  accessLevel: "free",
  tags: ["placeholder", "infrastructure", "scaffold"],
  description:
    "Second placeholder scenario used to validate the Tech+ scaffold. Real exam-aligned content is in development.",
  estimatedMinutes: 5,
  learningObjectives: [
    "Confirm multi-lab navigation works",
    "Verify Firestore progress writes succeed",
    "Validate renderer loads without errors",
  ],
  sortOrder: 200,
  status: "published",
  prerequisites: [],
  rendererType: "action-rationale",
  scenarios: [
    {
      id: "ip2-s1",
      type: "action-rationale",
      title: "Placeholder Scenario 1",
      context: "First placeholder scenario for lab 2.",
      actions: [
        { id: "ip2-s1-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip2-s1-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip2-s1-a",
      rationales: [
        { id: "ip2-s1-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip2-s1-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip2-s1-r1",
      feedback: {
        perfect: "Placeholder perfect feedback.",
        partial: "Placeholder partial feedback.",
        wrong: "Placeholder wrong feedback.",
      },
    },
    {
      id: "ip2-s2",
      type: "action-rationale",
      title: "Placeholder Scenario 2",
      context: "Second placeholder scenario for lab 2.",
      actions: [
        { id: "ip2-s2-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip2-s2-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip2-s2-a",
      rationales: [
        { id: "ip2-s2-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip2-s2-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip2-s2-r1",
      feedback: {
        perfect: "Placeholder perfect feedback.",
        partial: "Placeholder partial feedback.",
        wrong: "Placeholder wrong feedback.",
      },
    },
    {
      id: "ip2-s3",
      type: "action-rationale",
      title: "Placeholder Scenario 3",
      context: "Third placeholder scenario for lab 2.",
      actions: [
        { id: "ip2-s3-a", label: "Option A (correct placeholder)", color: "green" },
        { id: "ip2-s3-b", label: "Option B", color: "red" },
      ],
      correctActionId: "ip2-s3-a",
      rationales: [
        { id: "ip2-s3-r1", text: "Placeholder rationale for the correct option." },
        { id: "ip2-s3-r2", text: "Placeholder rationale for the incorrect option." },
      ],
      correctRationaleId: "ip2-s3-r1",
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

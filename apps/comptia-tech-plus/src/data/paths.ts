// ============================================================
// DCI Tech+ Scenarios — Learning Paths
// Mapped to CompTIA Tech+ (FC0-U71) exam objective domains.
// ============================================================

export interface LearningPath {
  id: string;
  title: string;
  name: string;
  description: string;
  targetAudience: string;
  labIds: string[];
  icon: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: "it-concepts",
    title: "IT Concepts & Terminology",
    name: "IT Concepts & Terminology",
    description:
      "Core IT concepts — notational systems, data types, common units of measure, and troubleshooting methodology. Target count: 13.",
    targetAudience: "Tech+ candidates, IT beginners",
    icon: "BookOpen",
    labIds: [],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    name: "Infrastructure",
    description:
      "Hardware, networking, and storage fundamentals. Target count: 24.",
    targetAudience: "Tech+ candidates building a foundation in IT infrastructure",
    icon: "Server",
    labIds: ["infra-slow-workstation", "infra-printer-queue-stuck"],
  },
  {
    id: "applications-software",
    title: "Applications & Software",
    name: "Applications & Software",
    description:
      "Operating systems, application categories, and productivity software. Target count: 18.",
    targetAudience: "Tech+ candidates learning the software stack",
    icon: "AppWindow",
    labIds: [],
  },
  {
    id: "software-development",
    title: "Software Development Concepts",
    name: "Software Development Concepts",
    description:
      "Programming logic, language categories, and development basics. Target count: 13.",
    targetAudience: "Tech+ candidates exploring software development",
    icon: "Code",
    labIds: [],
  },
  {
    id: "data-databases",
    title: "Data & Database Fundamentals",
    name: "Data & Database Fundamentals",
    description:
      "Database concepts, structures, and data management. Target count: 13.",
    targetAudience: "Tech+ candidates learning data fundamentals",
    icon: "Database",
    labIds: [],
  },
  {
    id: "security",
    title: "Security",
    name: "Security",
    description:
      "Confidentiality, integrity, availability, authentication, and safe browsing. Target count: 19.",
    targetAudience: "Tech+ candidates learning core security concepts",
    icon: "Shield",
    labIds: ["security-placeholder-1"],
  },
];

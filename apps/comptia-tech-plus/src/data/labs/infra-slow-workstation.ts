import type { LabManifest } from "../../types/manifest";

export const labManifest: LabManifest = {
  schemaVersion: "1.1",
  id: "infra-slow-workstation",
  version: 1,
  title: "Diagnose a Slow Workstation",
  tier: "beginner",
  track: "infrastructure",
  difficulty: "easy",
  accessLevel: "free",
  tags: ["infrastructure", "hardware", "memory", "troubleshooting", "comptia"],
  description:
    "Diagnose a sluggish office workstation by gathering evidence, interpreting Task Manager data, and recommending a cost-effective upgrade. Covers RAM, storage, CPU, and the CompTIA troubleshooting methodology applied to a common help desk ticket.",
  estimatedMinutes: 15,
  learningObjectives: [
    "Apply the CompTIA troubleshooting methodology to a performance complaint",
    "Interpret Task Manager output to identify the bottleneck subsystem (CPU, memory, or storage)",
    "Distinguish symptoms of undersized RAM from symptoms of slow storage or weak CPU",
    "Recommend a cost-effective hardware upgrade matched to workload evidence",
    "Recognize when user education or workarounds are appropriate versus hardware changes",
  ],
  sortOrder: 100,
  status: "published",
  prerequisites: [],
  rendererType: "action-rationale",
  scenarios: [
    {
      id: "sw-s1-identify",
      type: "action-rationale",
      title: "Identify the Problem",
      context:
        "Linda in accounting submits a help desk ticket: \"My computer feels slow lately.\" That is all the information you have. The CompTIA troubleshooting methodology starts with identifying the problem before acting. What do you do first?",
      actions: [
        {
          id: "sw-s1-a1",
          label: "Remote into Linda's PC and open Task Manager to look at CPU and memory usage",
          color: "blue",
        },
        {
          id: "sw-s1-a2",
          label: "Ask Linda targeted questions: which applications feel slow, when did it start, does it happen during specific tasks, and has anything changed recently?",
          color: "green",
        },
        {
          id: "sw-s1-a3",
          label: "Schedule a PC replacement since her machine is 5 years old",
          color: "red",
        },
        {
          id: "sw-s1-a4",
          label: "Run Windows Update and reboot her PC overnight",
          color: "orange",
        },
      ],
      correctActionId: "sw-s1-a2",
      rationales: [
        {
          id: "sw-s1-r1",
          text: "Jumping to tools before understanding the symptom can miss application-specific or time-of-day patterns the user already knows.",
        },
        {
          id: "sw-s1-r2",
          text: "Targeted questions define the scope, reveal whether others are affected, and surface recent changes that often point directly to root cause. This is Step 1 of the methodology.",
        },
        {
          id: "sw-s1-r3",
          text: "Age alone is not a diagnosis. Replacing hardware without understanding the problem wastes budget and erodes trust.",
        },
        {
          id: "sw-s1-r4",
          text: "Updates and reboots are fixes, not diagnoses. Blind fixes make it impossible to document the root cause.",
        },
      ],
      correctRationaleId: "sw-s1-r2",
      feedback: {
        perfect:
          "Correct. The methodology starts with information gathering, not tool usage. The user is the single cheapest source of diagnostic information you have.",
        partial:
          "You reached a reasonable next step, but not the right first one. Skipping information gathering leads to wasted effort downstream.",
        wrong:
          "That response either bypasses diagnosis entirely or applies a fix that ignores the evidence. Always identify the problem before acting on it.",
      },
    },
    {
      id: "sw-s2-interpret",
      type: "action-rationale",
      title: "Interpret the Evidence",
      context:
        "Linda tells you: \"It's slow when I switch between Chrome and Excel, and when I open big spreadsheets. I usually have 15 or so tabs open plus a big workbook. Nothing else changed.\" Her workstation: 8 GB RAM, 256 GB SSD, Intel i5 CPU, no dedicated GPU, Windows 11, 5 years old. You open Task Manager during her normal workflow and observe: memory steady at 94%, CPU steady at 30%, disk activity low except when she switches apps — at which point disk spikes briefly. Which subsystem is the bottleneck?",
      actions: [
        {
          id: "sw-s2-a1",
          label: "CPU — the i5 is too old for modern Chrome and Excel",
          color: "red",
        },
        {
          id: "sw-s2-a2",
          label: "Memory — she is out of RAM for her workload, and the OS is paging to disk",
          color: "green",
        },
        {
          id: "sw-s2-a3",
          label: "Storage — the SSD is saturated and causing the disk activity spikes",
          color: "orange",
        },
        {
          id: "sw-s2-a4",
          label: "Inconclusive — run a malware scan before diagnosing further",
          color: "blue",
        },
      ],
      correctActionId: "sw-s2-a2",
      rationales: [
        {
          id: "sw-s2-r1",
          text: "CPU at 30% is not a bottleneck. A saturated CPU would sit near 100% sustained.",
        },
        {
          id: "sw-s2-r2",
          text: "Memory at 94% on an 8 GB workstation running many tabs and a large workbook is textbook memory pressure. The disk spikes on app-switch are the OS paging memory to the SSD because there is no free RAM.",
        },
        {
          id: "sw-s2-r3",
          text: "Sustained high disk activity would indicate storage saturation. Brief spikes on app-switch are swapping — a symptom of the RAM shortage, not a cause.",
        },
        {
          id: "sw-s2-r4",
          text: "Malware can cause performance issues, but the Task Manager pattern here is specific to memory pressure. A scan is hygiene, not the primary diagnostic step.",
        },
      ],
      correctRationaleId: "sw-s2-r2",
      feedback: {
        perfect:
          "Exactly right. 94% memory plus spiky disk during normal app-switching equals paging. You are watching the OS swap pages between RAM and the SSD because her workload does not fit in 8 GB.",
        partial:
          "You read the data but interpreted it incorrectly. Match each subsystem's symptom to the evidence — memory at 94% dominates here.",
        wrong:
          "That diagnosis does not match the evidence. CPU at 30% rules out CPU; low sustained disk rules out storage. The remaining signal is memory, at 94%.",
      },
    },
    {
      id: "sw-s3-recommend",
      type: "action-rationale",
      title: "Recommend the Fix",
      context:
        "You have identified memory pressure as the bottleneck. Linda's workstation has 8 GB of RAM in one module, with a second slot available on the motherboard. Her job requires the tabs and spreadsheets to stay open. Recommend a fix that is cost-effective and addresses the root cause.",
      actions: [
        {
          id: "sw-s3-a1",
          label: "Install an additional 8 GB RAM module to bring her total to 16 GB",
          color: "green",
        },
        {
          id: "sw-s3-a2",
          label: "Replace the 256 GB SSD with a faster NVMe drive",
          color: "red",
        },
        {
          id: "sw-s3-a3",
          label: "Instruct Linda to close unused Chrome tabs and restart her browser each morning",
          color: "orange",
        },
        {
          id: "sw-s3-a4",
          label: "Replace her workstation with a new machine with 32 GB RAM",
          color: "blue",
        },
      ],
      correctActionId: "sw-s3-a1",
      rationales: [
        {
          id: "sw-s3-r1",
          text: "Adding a second 8 GB module matches the diagnosis, costs a fraction of a replacement, and gives her workload the headroom to keep apps in RAM instead of paging. The second slot is open, so no existing hardware is wasted.",
        },
        {
          id: "sw-s3-r2",
          text: "A faster SSD does not fix memory pressure — it only makes paging marginally less painful. The existing SSD is already fast enough.",
        },
        {
          id: "sw-s3-r3",
          text: "A workaround is acceptable as a stopgap but does not address the root cause, and her job needs the tabs and spreadsheets open.",
        },
        {
          id: "sw-s3-r4",
          text: "A full replacement is disproportionate when a small RAM upgrade addresses the identified bottleneck.",
        },
      ],
      correctRationaleId: "sw-s3-r1",
      feedback: {
        perfect:
          "Correct. You matched the fix to the evidence: memory pressure means add memory. Cost-effective, low-risk, addresses root cause.",
        partial:
          "The action or the reasoning does not fully match the diagnosis. Always ask: does this fix address the subsystem the evidence points to, and is it proportionate?",
        wrong:
          "That recommendation either spends budget on the wrong component or shifts the problem to the user. The diagnostic work pointed at memory — the fix should follow.",
      },
    },
  ],
  hints: [
    "Start every performance complaint by gathering specific symptoms — 'slow' is ambiguous; 'slow when switching apps' is diagnostic.",
    "Task Manager shows three numbers that matter: CPU, memory, and disk. High memory plus spiky disk during normal use is the signature of memory pressure.",
    "Match the upgrade to the evidence. A faster SSD does not fix a RAM bottleneck.",
  ],
  scoring: {
    maxScore: 100,
    hintPenalty: 5,
    penalties: { perfect: 0, partial: 10, wrong: 20 },
    passingThresholds: { pass: 70, partial: 40 },
  },
  careerInsight:
    "Performance complaints are one of the most frequent tickets in IT support, and they are also where technicians most often waste budget by swapping hardware without diagnosis. The skill that separates competent support from expensive guesswork is matching the symptom — slow when switching apps vs. slow to boot vs. slow to load large files — to the right subsystem: RAM, storage, CPU, network. Task Manager, Activity Monitor, and top are free. They tell you more than any vendor hotline will. The technicians who get promoted are the ones whose recommendations match the evidence.",
  toolRelevance: [
    "Task Manager (Windows)",
    "Resource Monitor (Windows)",
    "Activity Monitor (macOS)",
    "top / htop (Linux)",
    "Crucial Advisor / Kingston memory configurator",
  ],
  createdAt: "2026-04-19T00:00:00Z",
  updatedAt: "2026-04-19T00:00:00Z",
};

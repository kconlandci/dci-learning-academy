import type { LabManifest } from "../../types/manifest";

export const labManifest: LabManifest = {
  schemaVersion: "1.1",
  id: "infra-printer-queue-stuck",
  version: 1,
  title: "Printer Queue Stuck",
  tier: "beginner",
  track: "infrastructure",
  difficulty: "easy",
  accessLevel: "free",
  tags: [
    "infrastructure",
    "printer",
    "print-spooler",
    "troubleshooting",
    "escalation",
    "comptia",
  ],
  description:
    "Diagnose a printer outage through three layers — local spooler service, minimum effective remediation, and knowing when a dead switch port belongs to the network team. Covers the FC0-U71 Infrastructure domain and the troubleshooting methodology.",
  estimatedMinutes: 15,
  learningObjectives: [
    "Interpret contradictory evidence — one user fails, another succeeds on the same printer — to localize a fault to a workstation service",
    "Distinguish an empty print queue from a stuck job, and map each signature to the correct subsystem",
    "Pick the minimum effective remediation for a stopped Windows service instead of a heavier action (reinstall, reboot)",
    "Recognize when a fault is network-infrastructure scope (dead switch port) and escalate rather than work around it",
    "Apply the CompTIA troubleshooting methodology to a multi-layer printer problem",
  ],
  sortOrder: 110,
  status: "published",
  prerequisites: [],
  rendererType: "investigate-decide",
  scenarios: [
    {
      id: "pqs-s1-diagnose",
      type: "investigate-decide",
      title: "Diagnose from the symptoms",
      objective:
        "Sarah in accounting cannot print to PRINT-ACCTG-01. Her colleague Marcus prints to the same device without issue. You have her workstation evidence in front of you. Identify the most likely cause before taking any action.",
      investigationData: [
        {
          id: "pqs-s1-d1",
          label: "User report",
          content:
            "Sarah: \"I've tried printing this PDF three times. Nothing comes out. PRINT-ACCTG-01 is the printer I always use. It was working last week.\"",
        },
        {
          id: "pqs-s1-d2",
          label: "Peer comparison",
          content:
            "Marcus sits across from Sarah. One minute after her third failed attempt, he prints a document to PRINT-ACCTG-01. His job completes successfully and the page comes out of the device.",
          isCritical: true,
        },
        {
          id: "pqs-s1-d3",
          label: "Sarah's Printers panel",
          content:
            "Status next to PRINT-ACCTG-01 reads \"Offline.\" No error dialog was shown when she hit Print.",
        },
        {
          id: "pqs-s1-d4",
          label: "Sarah's print queue window",
          content:
            "The queue is empty. None of her three submitted jobs appear in the queue — not pending, not held, not errored. The jobs never made it in.",
          isCritical: true,
        },
      ],
      actions: [
        {
          id: "pqs-s1-a1",
          label: "PRINT-ACCTG-01 is out of paper or offline at the device",
          color: "orange",
        },
        {
          id: "pqs-s1-a2",
          label: "The Print Spooler service on Sarah's workstation has stopped",
          color: "green",
        },
        {
          id: "pqs-s1-a3",
          label: "A stuck job in Sarah's local queue is blocking subsequent jobs",
          color: "yellow",
        },
        {
          id: "pqs-s1-a4",
          label: "The printer driver on Sarah's workstation is corrupted",
          color: "blue",
        },
        {
          id: "pqs-s1-a5",
          label: "A network ACL is blocking Sarah's workstation from reaching PRINT-ACCTG-01",
          color: "red",
        },
      ],
      correctActionId: "pqs-s1-a2",
      rationales: [
        {
          id: "pqs-s1-r1",
          text: "Marcus just printed to the same device successfully, so the printer itself — paper, toner, power, link — is working. A device-side fault would affect both users.",
        },
        {
          id: "pqs-s1-r2",
          text: "Sarah's queue is empty. Her jobs are not arriving at the queue, which means the service that accepts jobs is not running. The \"Offline\" status in her Printers panel is the client's view of its own dead spooler, not the remote device. Marcus's success rules out the printer, the network path, and driver distribution — all of which he shares with Sarah.",
        },
        {
          id: "pqs-s1-r3",
          text: "A stuck job is visible in the queue as a pending job that does not progress. Sarah's queue shows no jobs at all, so nothing is stuck — the jobs never arrived. Different signature, different cause.",
        },
        {
          id: "pqs-s1-r4",
          text: "A corrupt driver typically produces a specific error on Print, garbled output, or a failed spool, not a silent drop with an empty queue. Also: Marcus likely has the same driver pushed from the same print server.",
        },
        {
          id: "pqs-s1-r5",
          text: "A network ACL or firewall rule that blocks the printer's IP would block Marcus too, because he is on the same subnet and sharing the same route. The fault is not on the wire.",
        },
      ],
      correctRationaleId: "pqs-s1-r2",
      feedback: {
        perfect:
          "Correct. The empty queue is the tell. Jobs not landing in the queue means the spooler service is not running to receive them — this is a local service failure, not a printer, network, or driver issue. Marcus's success confirms everything downstream of Sarah's workstation is fine.",
        partial:
          "You read some of the evidence correctly, but the signature that matters most is the empty queue combined with a working peer. Match those two signals to the component that would produce both — the local spooler service.",
        wrong:
          "That diagnosis contradicts Marcus's successful print. Anything shared between the two users — printer hardware, network path, print server, driver — is ruled out. What is unique to Sarah is her own workstation and its services.",
      },
    },
    {
      id: "pqs-s2-restart-spooler",
      type: "investigate-decide",
      title: "Pick the minimum effective remediation",
      objective:
        "You open services.msc on Sarah's workstation. The Print Spooler service is confirmed stopped, startup type already set to Automatic. Choose the smallest action that matches the evidence and restores her printing.",
      investigationData: [
        {
          id: "pqs-s2-d1",
          label: "services.msc — Print Spooler (spoolsv)",
          content:
            "Status: Stopped. Startup type: Automatic. Log on as: Local System. No dependency errors listed.",
          isCritical: true,
        },
        {
          id: "pqs-s2-d2",
          label: "Event Viewer — most recent Print Spooler event",
          content:
            "Service stopped unexpectedly 41 minutes ago. No prior restart attempts. No indication of a corrupted job file in %SystemRoot%\\System32\\spool\\PRINTERS.",
        },
        {
          id: "pqs-s2-d3",
          label: "Driver panel",
          content:
            "Installed PRINT-ACCTG-01 driver version matches the corporate-standard driver pushed by the print server. No warning icon.",
        },
      ],
      actions: [
        {
          id: "pqs-s2-a1",
          label:
            "Right-click Print Spooler → Start. Then test a print job from Sarah's Word.",
          color: "green",
        },
        {
          id: "pqs-s2-a2",
          label: "Uninstall and reinstall the PRINT-ACCTG-01 printer driver",
          color: "blue",
        },
        {
          id: "pqs-s2-a3",
          label: "Restart Sarah's workstation",
          color: "yellow",
        },
        {
          id: "pqs-s2-a4",
          label:
            "Clear the %SystemRoot%\\System32\\spool\\PRINTERS folder, then start the spooler",
          color: "orange",
        },
        {
          id: "pqs-s2-a5",
          label: "Escalate to IT — stopped services need admin troubleshooting",
          color: "red",
        },
      ],
      correctActionId: "pqs-s2-a1",
      rationales: [
        {
          id: "pqs-s2-r1",
          text: "Startup type is already Automatic, so a simple Start returns the service to its intended state. If it stays running and Sarah prints successfully, you have resolved the immediate issue and documented a reproducible outcome. If it stops again, that becomes new evidence pointing to a deeper cause — but only if you start with the simplest action first.",
        },
        {
          id: "pqs-s2-r2",
          text: "Reinstalling the driver is premature. The driver panel shows a matching corporate-standard driver with no warning. Reinstalls are the right move when you see driver-specific symptoms — garbled output, error dialogs, version mismatch — none of which the evidence shows here.",
        },
        {
          id: "pqs-s2-r3",
          text: "A reboot restarts the spooler as a side effect, but it also disrupts every other app Sarah has open, takes several minutes, and hides which action actually fixed the problem. Reboot is a last resort, not a diagnostic step.",
        },
        {
          id: "pqs-s2-r4",
          text: "Clearing the PRINTERS folder is the correct escalation when the spooler will not start because a corrupted queued file is preventing it. Event Viewer shows no such error. Doing it preemptively deletes any queued jobs across all of Sarah's printers with no diagnostic benefit.",
        },
        {
          id: "pqs-s2-r5",
          text: "Restarting a stopped Windows service is squarely within Tech+ / tier-1 scope. Escalating this would waste the IT team's time and leave Sarah unable to print while the ticket queues.",
        },
      ],
      correctRationaleId: "pqs-s2-r1",
      feedback: {
        perfect:
          "Correct. Minimum effective action, matched to evidence. Start the service, verify with a real print job, and only escalate if the simplest fix does not hold.",
        partial:
          "That action addresses the right subsystem but does more than the evidence requires. Match the action to the specific symptoms — and remember that every extra step you take that is not needed makes it harder to attribute the fix.",
        wrong:
          "That response either over-corrects or escalates unnecessarily. A stopped service with Automatic startup just needs to be started; you do not reach for heavier tools until the simpler action fails.",
      },
    },
    {
      id: "pqs-s3-escalate-switch-port",
      type: "investigate-decide",
      title: "Know when to escalate",
      objective:
        "Two hours later, the entire accounting team cannot print to PRINT-ACCTG-01. You investigate at the device. Decide the right action — and the right scope for your role.",
      investigationData: [
        {
          id: "pqs-s3-d1",
          label: "Ticket volume",
          content:
            "Six tickets in the last 15 minutes, all from accounting, all naming PRINT-ACCTG-01. Pattern rules out a single-user spooler issue.",
        },
        {
          id: "pqs-s3-d2",
          label: "Printer LCD",
          content:
            "PRINT-ACCTG-01 display reads: \"Network Cable Unplugged.\" No other error. Power light steady.",
          isCritical: true,
        },
        {
          id: "pqs-s3-d3",
          label: "Physical cable inspection",
          content:
            "You trace the Ethernet from the back of the printer to its wall jack to the nearest switch port in the accounting IDF closet. The cable is fully seated at both ends. No visible damage.",
        },
        {
          id: "pqs-s3-d4",
          label: "Switch port status (IDF)",
          content:
            "The switch port the printer's cable lands on has a dark link light. The two adjacent ports, patched to other devices, show active link lights.",
          isCritical: true,
        },
      ],
      actions: [
        {
          id: "pqs-s3-a1",
          label:
            "Escalate to the network team — the switch port appears to be down",
          color: "green",
        },
        {
          id: "pqs-s3-a2",
          label:
            "Move the Ethernet cable to a different switch port in the same switch",
          color: "orange",
        },
        {
          id: "pqs-s3-a3",
          label: "Power-cycle PRINT-ACCTG-01 and test again",
          color: "yellow",
        },
        {
          id: "pqs-s3-a4",
          label: "Replace the Ethernet cable — it's likely failed",
          color: "blue",
        },
        {
          id: "pqs-s3-a5",
          label: "Reinstall the printer on every accounting workstation",
          color: "red",
        },
      ],
      correctActionId: "pqs-s3-a1",
      rationales: [
        {
          id: "pqs-s3-r1",
          text: "A dead switch port next to healthy ones isolates the fault to network infrastructure — the port itself, its VLAN assignment, port security, or an admin-down state. Those are network-team concerns, not Tech+ scope. Escalating with the evidence you collected gets the right team the right context immediately.",
        },
        {
          id: "pqs-s3-r2",
          text: "Moving the cable to an adjacent port could violate the VLAN assignment or port-security policy specific to PRINT-ACCTG-01. You would either fail (port does not permit the printer's MAC) or succeed in a way that masks a real configuration problem. Either way, you are acting outside your scope on equipment you do not own.",
        },
        {
          id: "pqs-s3-r3",
          text: "Power-cycling the printer does not fix a dead switch port. The printer's LCD already told you the cable is unplugged from its perspective; the issue is upstream.",
        },
        {
          id: "pqs-s3-r4",
          text: "The cable is seated at both ends, adjacent ports on the same switch are healthy, and the printer reports \"Network Cable Unplugged\" — consistent with no link. Swapping a cable that is probably fine wastes time before the real evidence (dead switch port) gets in front of the right team.",
        },
        {
          id: "pqs-s3-r5",
          text: "Reinstalling the printer on every workstation treats a symptom on the wrong layer. Client-side reinstalls cannot fix a downed network port.",
        },
      ],
      correctRationaleId: "pqs-s3-r1",
      feedback: {
        perfect:
          "Correct. Knowing when to escalate is a core Tech+ competency. You gathered the right evidence — cable seated, adjacent ports healthy, printer reports no link — and handed the network team everything they need to resolve the port. You did not try to work around the boundary of your role.",
        partial:
          "Your instinct to act is good, but the scope here is wrong for your role. Switch configuration is network-team territory. Collect evidence, escalate with context, and let the right team touch the infrastructure.",
        wrong:
          "That response either overreaches into network-team scope or treats a symptom on the wrong layer. A dead switch port with healthy adjacent ports is network infrastructure, not a client-side or device-side problem.",
      },
    },
  ],
  hints: [
    "For any printer outage, compare across users before touching any one workstation — a peer who can print rules out everything shared and localizes the fault fast.",
    "An empty print queue and a stuck queue produce different signatures. Match the symptom to the subsystem before choosing an action.",
    "Escalation is not failure. Knowing the edge of your scope — especially around switch ports, VLANs, and port security — is a marked Tech+ competency.",
  ],
  scoring: {
    maxScore: 100,
    hintPenalty: 5,
    penalties: { perfect: 0, partial: 10, wrong: 20 },
    passingThresholds: { pass: 70, partial: 40 },
  },
  careerInsight:
    "Printer tickets are one of the most common calls a help desk takes, and the ones that teach the most about the layering of IT. The best technicians move through layers methodically — workstation service, then device, then the wire, then the switch — rather than guessing at the top or jumping to the bottom. They also know the edge of their role: restart a service, yes; reconfigure a switch port, no. Getting that boundary right early in a career builds trust with the network and systems teams and shortens every future incident.",
  toolRelevance: [
    "Windows Services Console (services.msc)",
    "Event Viewer",
    "Print Management (printmanagement.msc)",
    "Help Desk Ticketing Systems",
    "Network Patch Panel / IDF Closet",
  ],
  createdAt: "2026-04-22T00:00:00Z",
  updatedAt: "2026-04-22T00:00:00Z",
};

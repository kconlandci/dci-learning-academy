import type { LabManifest } from "../types/manifest";

import { labManifest as infraSlowWorkstation } from "./labs/infra-slow-workstation";
import { labManifest as infraPrinterQueueStuck } from "./labs/infra-printer-queue-stuck";
import { labManifest as securityPlaceholder1 } from "./labs/security-placeholder-1";

const allLabs: LabManifest[] = [
  infraSlowWorkstation,
  infraPrinterQueueStuck,
  securityPlaceholder1,
];

export const labCatalog = allLabs.sort((a, b) => a.sortOrder - b.sortOrder);

import type { LabManifest } from "../types/manifest";

import { labManifest as infraPlaceholder1 } from "./labs/infra-placeholder-1";
import { labManifest as infraPlaceholder2 } from "./labs/infra-placeholder-2";
import { labManifest as securityPlaceholder1 } from "./labs/security-placeholder-1";

const allLabs: LabManifest[] = [
  infraPlaceholder1,
  infraPlaceholder2,
  securityPlaceholder1,
];

export const labCatalog = allLabs.sort((a, b) => a.sortOrder - b.sortOrder);

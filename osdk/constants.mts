export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-611-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fieldcropgrowingisco6111" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6111" as const;
export const ONTOLOGY_DISPLAY_NAME = "Field Crop Growing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent field crop and vegetable growing operations governed by a governor-gated actor model where a field-monitoring robot performs soil sensing, planting assist, and harvest support" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/field-crop-growing-isco-6111-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FieldParcel": "entityId",
  "CropCycle": "entityId",
  "SoilSensorReading": "entityId",
  "GrowingAction": "entityId",
  "InputRecord": "entityId",
  "HarvestLot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-field-parcel": {
    "objectType": "FieldParcel",
    "primaryKey": "entityId"
  },
  "initiate-crop-cycle": {
    "objectType": "CropCycle",
    "primaryKey": "entityId"
  },
  "approve-high-risk-action": {
    "objectType": "GrowingAction",
    "primaryKey": "entityId"
  },
  "record-harvest-lot": {
    "objectType": "HarvestLot",
    "primaryKey": "entityId"
  },
  "flag-input-compliance": {
    "objectType": "InputRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

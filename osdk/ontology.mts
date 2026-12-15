import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6111 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFieldParcel = defineObject({
  apiName: "FieldParcel",
  displayName: "Field Parcel",
  pluralDisplayName: "Field Parcels",
  description: "A physical field or plot managed by the grower, containing soil data, crop assignments, and boundary coordinates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelCode: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastSurveyTimestamp: ts(),
    irrigationEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropCycle = defineObject({
  apiName: "CropCycle",
  displayName: "Crop Cycle",
  pluralDisplayName: "Crop Cycles",
  description: "A single growing cycle for a crop variety within a field parcel, tracking planting through harvest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleCode: str(),
    cropVariety: str(),
    plantingDate: ts(),
    expectedHarvestDate: ts(),
    actualHarvestDate: ts(),
    yieldEstimateTonnes: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoilSensorReading = defineObject({
  apiName: "SoilSensorReading",
  displayName: "Soil Sensor Reading",
  pluralDisplayName: "Soil Sensor Readings",
  description: "A telemetry record captured by the field-monitoring robot for soil moisture, pH, nutrients, or temperature.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingId: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowingAction = defineObject({
  apiName: "GrowingAction",
  displayName: "Growing Action",
  pluralDisplayName: "Growing Actions",
  description: "A proposed or executed action on a field parcel, such as planting, spraying, or harvesting, gated by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    actionType: str(),
    riskLevel: str(),
    governorDecision: str(),
    proposedAt: ts(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInputRecord = defineObject({
  apiName: "InputRecord",
  displayName: "Input Record",
  pluralDisplayName: "Input Records",
  description: "An agricultural input (seed, fertilizer, pesticide) used in a crop cycle, tracked for compliance and cost.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inputCode: str(),
    inputName: str(),
    quantityKg: dbl(),
    costPerKg: dbl(),
    appliedAt: ts(),
    complianceFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestLot = defineObject({
  apiName: "HarvestLot",
  displayName: "Harvest Lot",
  pluralDisplayName: "Harvest Lots",
  description: "A batch of harvested produce from a crop cycle, tracked for quality, volume, and distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    totalWeightKg: dbl(),
    qualityGrade: str(),
    harvestedAt: ts(),
    storageLocation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParcelContainsCycle = defineLink({
  apiName: "parcelContainsCycle",
  one: {
    object: objFieldParcel,
    metadata: {
      apiName: "cropCycles",
      displayName: "cropCycles",
      pluralDisplayName: "cropCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropCycle,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleGeneratesReading = defineLink({
  apiName: "cycleGeneratesReading",
  one: {
    object: objCropCycle,
    metadata: {
      apiName: "sensorReadings",
      displayName: "sensorReadings",
      pluralDisplayName: "sensorReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoilSensorReading,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleUsesInput = defineLink({
  apiName: "cycleUsesInput",
  one: {
    object: objCropCycle,
    metadata: {
      apiName: "inputRecords",
      displayName: "inputRecords",
      pluralDisplayName: "inputRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInputRecord,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleProducesLot = defineLink({
  apiName: "cycleProducesLot",
  one: {
    object: objCropCycle,
    metadata: {
      apiName: "harvestLots",
      displayName: "harvestLots",
      pluralDisplayName: "harvestLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestLot,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParcelGovernsAction = defineLink({
  apiName: "parcelGovernsAction",
  one: {
    object: objFieldParcel,
    metadata: {
      apiName: "growingActions",
      displayName: "growingActions",
      pluralDisplayName: "growingActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowingAction,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFieldParcel = defineCreateObjectAction({
  objectType: objFieldParcel,
  apiName: "register-field-parcel",
  displayName: "Register Field Parcel",
  description: "Register a new field parcel with soil survey data and boundary information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelCode: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCropCycle = defineCreateObjectAction({
  objectType: objCropCycle,
  apiName: "initiate-crop-cycle",
  displayName: "Initiate Crop Cycle",
  description: "Start a new crop cycle for a specified variety within a field parcel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleCode: reqStr(),
    cropVariety: reqStr(),
    plantingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskAction = defineCreateObjectAction({
  objectType: objGrowingAction,
  apiName: "approve-high-risk-action",
  displayName: "Approve High-Risk Action",
  description: "Human sign-off for a high or safety-critical growing action proposed by the actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHarvestLot = defineCreateObjectAction({
  objectType: objHarvestLot,
  apiName: "record-harvest-lot",
  displayName: "Record Harvest Lot",
  description: "Log a completed harvest lot with weight, quality grade, and storage details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    totalWeightKg: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagInputCompliance = defineCreateObjectAction({
  objectType: objInputRecord,
  apiName: "flag-input-compliance",
  displayName: "Flag Input Compliance",
  description: "Mark an agricultural input record as compliant or non-compliant with regulations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inputCode: reqStr(),
    inputName: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

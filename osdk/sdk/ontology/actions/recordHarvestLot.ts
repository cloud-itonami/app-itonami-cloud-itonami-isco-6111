import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHarvestLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harvestedAt: {
      displayName: 'HarvestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageLocation: {
      displayName: 'StorageLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log a completed harvest lot with weight, quality grade, and storage details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly storageLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a completed harvest lot with weight, quality grade, and storage details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHarvestLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHarvestLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a completed harvest lot with weight, quality grade, and storage details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [harvestedAt]
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"string">} [storageLocation]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHarvestLot extends ActionDefinition<recordHarvestLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHarvestLot';
    description: 'Log a completed harvest lot with weight, quality grade, and storage details.';
    displayName: 'Record Harvest Lot';
    modifiedEntities: {
      HarvestLot: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHarvestLot.ParamsDefinition;
    rid: 'ri.action.record-harvest-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-harvest-lot';

    signatures: recordHarvestLot.Signatures;
  };
  apiName: 'recordHarvestLot';
  type: 'action';
  unsanitizedApiName: 'record-harvest-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHarvestLot: recordHarvestLot = {
  apiName: 'recordHarvestLot',
  type: 'action',
  unsanitizedApiName: 'record-harvest-lot',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagInputCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceFlag: {
      displayName: 'ComplianceFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    costPerKg: {
      displayName: 'CostPerKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    inputCode: {
      displayName: 'InputCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputName: {
      displayName: 'InputName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityKg: {
      displayName: 'QuantityKg';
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
   * Mark an agricultural input record as compliant or non-compliant with regulations.
   */
  export interface Params {
    readonly appliedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly costPerKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputCode: ActionParam.PrimitiveType<'string'>;

    readonly inputName: ActionParam.PrimitiveType<'string'>;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an agricultural input record as compliant or non-compliant with regulations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagInputCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagInputCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an agricultural input record as compliant or non-compliant with regulations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceFlag]
 * @param {ActionParam.PrimitiveType<"double">} [costPerKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputCode
 * @param {ActionParam.PrimitiveType<"string">} inputName
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagInputCompliance extends ActionDefinition<flagInputCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagInputCompliance';
    description: 'Mark an agricultural input record as compliant or non-compliant with regulations.';
    displayName: 'Flag Input Compliance';
    modifiedEntities: {
      InputRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagInputCompliance.ParamsDefinition;
    rid: 'ri.action.flag-input-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-input-compliance';

    signatures: flagInputCompliance.Signatures;
  };
  apiName: 'flagInputCompliance';
  type: 'action';
  unsanitizedApiName: 'flag-input-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagInputCompliance: flagInputCompliance = {
  apiName: 'flagInputCompliance',
  type: 'action',
  unsanitizedApiName: 'flag-input-compliance',
  osdkMetadata: $osdkMetadata,
};

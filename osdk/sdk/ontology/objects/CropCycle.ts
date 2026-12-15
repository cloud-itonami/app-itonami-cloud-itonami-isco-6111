import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldParcel } from './FieldParcel.js';
import type { SoilSensorReading } from './SoilSensorReading.js';
import type { InputRecord } from './InputRecord.js';
import type { HarvestLot } from './HarvestLot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CropCycle {
  export type PropertyKeys =
    | 'actualHarvestDate'
    | 'createdAt'
    | 'cropVariety'
    | 'cycleCode'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expectedHarvestDate'
    | 'governanceStatus'
    | 'plantingDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'yieldEstimateTonnes';

  export interface Links {
    readonly harvestLots: HarvestLot.ObjectSet;
    readonly inputRecords: InputRecord.ObjectSet;
    readonly parcel: $SingleLinkAccessor<FieldParcel>;
    readonly sensorReadings: SoilSensorReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualHarvestDate'
     */
    readonly actualHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CropVariety'
     */
    readonly cropVariety: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleCode'
     */
    readonly cycleCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedHarvestDate'
     */
    readonly expectedHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantingDate'
     */
    readonly plantingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YieldEstimateTonnes'
     */
    readonly yieldEstimateTonnes: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CropCycle, CropCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropCycle.Props = keyof CropCycle.Props,
  > = $Osdk.Instance<CropCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropCycle.Props = keyof CropCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CropCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CropCycle';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CropCycle.ObjectSet;
    props: CropCycle.Props;
    linksType: CropCycle.Links;
    strictProps: CropCycle.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CropCycle';
    description: 'A single growing cycle for a crop variety within a field parcel, tracking planting through harvest.';
    displayName: 'Crop Cycle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      harvestLots: $ObjectMetadata.Link<HarvestLot, true>;
      inputRecords: $ObjectMetadata.Link<InputRecord, true>;
      parcel: $ObjectMetadata.Link<FieldParcel, false>;
      sensorReadings: $ObjectMetadata.Link<SoilSensorReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualHarvestDate'
       */
      actualHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CropVariety'
       */
      cropVariety: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleCode'
       */
      cycleCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedHarvestDate'
       */
      expectedHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantingDate'
       */
      plantingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YieldEstimateTonnes'
       */
      yieldEstimateTonnes: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CropCycle';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CropCycle = {
  type: 'object',
  apiName: 'CropCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CropCycle',
  },
} satisfies CropCycle & { internalDoNotUseMetadata: { rid: string } } as CropCycle;

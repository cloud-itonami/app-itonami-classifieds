import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Listing } from './Listing.js';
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

export namespace DemandSignal {
  export type PropertyKeys =
    | 'category'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originRepo'
    | 'region'
    | 'signalId'
    | 'summary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly matchedListings: Listing.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginRepo'
     */
    readonly originRepo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Region'
     */
    readonly region: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Summary'
     */
    readonly summary: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DemandSignal, DemandSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DemandSignal.Props = keyof DemandSignal.Props,
  > = $Osdk.Instance<DemandSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DemandSignal.Props = keyof DemandSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DemandSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DemandSignal';
  primaryKeyApiName: 'signalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DemandSignal.ObjectSet;
    props: DemandSignal.Props;
    linksType: DemandSignal.Links;
    strictProps: DemandSignal.StrictProps;
    requiredProps: 'signalId';
    apiName: 'DemandSignal';
    description: "A normalized 'Need' record expressing what a poster is looking for, used as input to match proposals.";
    displayName: 'Demand Signal (Need)';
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
      matchedListings: $ObjectMetadata.Link<Listing, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginRepo'
       */
      originRepo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Region'
       */
      region: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Summary'
       */
      summary: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.DemandSignal';
    status: 'ACTIVE';
    titleProperty: 'signalId';
    type: 'object';
    visibility: undefined;
  };
}

export const DemandSignal = {
  type: 'object',
  apiName: 'DemandSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DemandSignal',
  },
} satisfies DemandSignal & { internalDoNotUseMetadata: { rid: string } } as DemandSignal;

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntroductionThread } from './IntroductionThread.js';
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

export namespace EscrowDecision {
  export type PropertyKeys =
    | 'createdAt'
    | 'decidedAt'
    | 'deliveryCompleted'
    | 'disputeResolved'
    | 'egressPermitted'
    | 'escrowId'
    | 'executionMode'
    | 'governanceStatus'
    | 'humanApproved'
    | 'providerCaptured'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly escrowDecisions: IntroductionThread.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryCompleted'
     */
    readonly deliveryCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisputeResolved'
     */
    readonly disputeResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscrowId'
     */
    readonly escrowId: $PropType['string'];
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
     *   display name: 'HumanApproved'
     */
    readonly humanApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderCaptured'
     */
    readonly providerCaptured: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EscrowDecision, EscrowDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EscrowDecision.Props = keyof EscrowDecision.Props,
  > = $Osdk.Instance<EscrowDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EscrowDecision.Props = keyof EscrowDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EscrowDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EscrowDecision';
  primaryKeyApiName: 'escrowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EscrowDecision.ObjectSet;
    props: EscrowDecision.Props;
    linksType: EscrowDecision.Links;
    strictProps: EscrowDecision.StrictProps;
    requiredProps: 'escrowId';
    apiName: 'EscrowDecision';
    description: 'An escrow judgment requiring provider capture, delivery completion, no dispute, and named human approval.';
    displayName: 'Escrow Decision';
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
      escrowDecisions: $ObjectMetadata.Link<IntroductionThread, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'escrowId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryCompleted'
       */
      deliveryCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputeResolved'
       */
      disputeResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscrowId'
       */
      escrowId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HumanApproved'
       */
      humanApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderCaptured'
       */
      providerCaptured: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.EscrowDecision';
    status: 'ACTIVE';
    titleProperty: 'escrowId';
    type: 'object';
    visibility: undefined;
  };
}

export const EscrowDecision = {
  type: 'object',
  apiName: 'EscrowDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'escrowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EscrowDecision',
  },
} satisfies EscrowDecision & { internalDoNotUseMetadata: { rid: string } } as EscrowDecision;

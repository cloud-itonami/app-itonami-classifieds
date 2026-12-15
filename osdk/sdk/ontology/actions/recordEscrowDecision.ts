import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEscrowDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deliveryCompleted: {
      displayName: 'DeliveryCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    disputeResolved: {
      displayName: 'DisputeResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escrowId: {
      displayName: 'EscrowId';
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
    humanApproved: {
      displayName: 'HumanApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    providerCaptured: {
      displayName: 'ProviderCaptured';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Records an escrow judgment requiring provider capture, delivery completion, no dispute, and named human approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deliveryCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly disputeResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escrowId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly providerCaptured: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an escrow judgment requiring provider capture, delivery completion, no dispute, and named human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEscrowDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEscrowDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an escrow judgment requiring provider capture, delivery completion, no dispute, and named human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} deliveryCompleted
 * @param {ActionParam.PrimitiveType<"boolean">} disputeResolved
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} escrowId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApproved]
 * @param {ActionParam.PrimitiveType<"boolean">} providerCaptured
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEscrowDecision extends ActionDefinition<recordEscrowDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEscrowDecision';
    description: 'Records an escrow judgment requiring provider capture, delivery completion, no dispute, and named human approval.';
    displayName: 'Record Escrow Decision';
    modifiedEntities: {
      EscrowDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEscrowDecision.ParamsDefinition;
    rid: 'ri.action.record-escrow-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-escrow-decision';

    signatures: recordEscrowDecision.Signatures;
  };
  apiName: 'recordEscrowDecision';
  type: 'action';
  unsanitizedApiName: 'record-escrow-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEscrowDecision: recordEscrowDecision = {
  apiName: 'recordEscrowDecision',
  type: 'action',
  unsanitizedApiName: 'record-escrow-decision',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openIntroductionThread {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentA: {
      displayName: 'ConsentA';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    consentB: {
      displayName: 'ConsentB';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    escrowId: {
      displayName: 'EscrowId';
      multiplicity: false;
      nullable: true;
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
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threadId: {
      displayName: 'ThreadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Opens a nakoudo introduction thread only when both parties have recorded mutual consent.
   */
  export interface Params {
    readonly consentA: ActionParam.PrimitiveType<'boolean'>;

    readonly consentB?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escrowId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly threadId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a nakoudo introduction thread only when both parties have recorded mutual consent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openIntroductionThread.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openIntroductionThread.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a nakoudo introduction thread only when both parties have recorded mutual consent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} consentA
 * @param {ActionParam.PrimitiveType<"boolean">} [consentB]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [escrowId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"string">} threadId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openIntroductionThread extends ActionDefinition<openIntroductionThread.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openIntroductionThread';
    description: 'Opens a nakoudo introduction thread only when both parties have recorded mutual consent.';
    displayName: 'Open Introduction Thread';
    modifiedEntities: {
      IntroductionThread: {
        created: true;
        modified: false;
      };
    };
    parameters: openIntroductionThread.ParamsDefinition;
    rid: 'ri.action.open-introduction-thread';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-introduction-thread';

    signatures: openIntroductionThread.Signatures;
  };
  apiName: 'openIntroductionThread';
  type: 'action';
  unsanitizedApiName: 'open-introduction-thread';
  osdkMetadata: typeof $osdkMetadata;
}

export const openIntroductionThread: openIntroductionThread = {
  apiName: 'openIntroductionThread',
  type: 'action',
  unsanitizedApiName: 'open-introduction-thread',
  osdkMetadata: $osdkMetadata,
};

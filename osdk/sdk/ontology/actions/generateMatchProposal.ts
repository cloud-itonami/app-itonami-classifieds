import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateMatchProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentState: {
      displayName: 'ConsentState';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    score: {
      displayName: 'Score';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    threadId: {
      displayName: 'ThreadId';
      multiplicity: false;
      nullable: true;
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
   * Invokes ossekkai to score and propose a candidate listing for a given demand signal.
   */
  export interface Params {
    readonly consentState?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly score: ActionParam.PrimitiveType<'double'>;

    readonly threadId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes ossekkai to score and propose a candidate listing for a given demand signal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateMatchProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateMatchProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes ossekkai to score and propose a candidate listing for a given demand signal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [consentState]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"double">} score
 * @param {ActionParam.PrimitiveType<"string">} [threadId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateMatchProposal extends ActionDefinition<generateMatchProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateMatchProposal';
    description: 'Invokes ossekkai to score and propose a candidate listing for a given demand signal.';
    displayName: 'Generate Match Proposal';
    modifiedEntities: {
      MatchProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: generateMatchProposal.ParamsDefinition;
    rid: 'ri.action.generate-match-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-match-proposal';

    signatures: generateMatchProposal.Signatures;
  };
  apiName: 'generateMatchProposal';
  type: 'action';
  unsanitizedApiName: 'generate-match-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateMatchProposal: generateMatchProposal = {
  apiName: 'generateMatchProposal',
  type: 'action',
  unsanitizedApiName: 'generate-match-proposal',
  osdkMetadata: $osdkMetadata,
};

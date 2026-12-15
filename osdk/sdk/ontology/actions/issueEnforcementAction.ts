import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealDeadline: {
      displayName: 'AppealDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    enforcementId: {
      displayName: 'EnforcementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    enforcementType: {
      displayName: 'EnforcementType';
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
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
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
   * Issues a formal enforcement measure against a member organization linked to a triggering compliance event.
   */
  export interface Params {
    readonly appealDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementId: ActionParam.PrimitiveType<'string'>;

    readonly enforcementType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly penaltyAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a formal enforcement measure against a member organization linked to a triggering compliance event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a formal enforcement measure against a member organization linked to a triggering compliance event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appealDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enforcementId
 * @param {ActionParam.PrimitiveType<"string">} enforcementType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"double">} penaltyAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueEnforcementAction extends ActionDefinition<issueEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueEnforcementAction';
    description: 'Issues a formal enforcement measure against a member organization linked to a triggering compliance event.';
    displayName: 'Issue Enforcement Action';
    modifiedEntities: {
      KcciEnforcementAction: {
        created: true;
        modified: false;
      };
    };
    parameters: issueEnforcementAction.ParamsDefinition;
    rid: 'ri.action.issue-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-enforcement-action';

    signatures: issueEnforcementAction.Signatures;
  };
  apiName: 'issueEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'issue-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueEnforcementAction: issueEnforcementAction = {
  apiName: 'issueEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'issue-enforcement-action',
  osdkMetadata: $osdkMetadata,
};

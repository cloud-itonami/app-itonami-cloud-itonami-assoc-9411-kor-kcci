import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRegulatoryRuleAmendment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committeeId: {
      displayName: 'CommitteeId';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ruleCategory: {
      displayName: 'RuleCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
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
   * Publishes a new revision of an existing regulatory rule and increments the revision count.
   */
  export interface Params {
    readonly committeeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ruleCategory: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new revision of an existing regulatory rule and increments the revision count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRegulatoryRuleAmendment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRegulatoryRuleAmendment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new revision of an existing regulatory rule and increments the revision count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [committeeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} ruleCategory
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRegulatoryRuleAmendment extends ActionDefinition<publishRegulatoryRuleAmendment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRegulatoryRuleAmendment';
    description: 'Publishes a new revision of an existing regulatory rule and increments the revision count.';
    displayName: 'Publish Regulatory Rule Amendment';
    modifiedEntities: {
      KcciRegulatoryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRegulatoryRuleAmendment.ParamsDefinition;
    rid: 'ri.action.publish-regulatory-rule-amendment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-regulatory-rule-amendment';

    signatures: publishRegulatoryRuleAmendment.Signatures;
  };
  apiName: 'publishRegulatoryRuleAmendment';
  type: 'action';
  unsanitizedApiName: 'publish-regulatory-rule-amendment';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRegulatoryRuleAmendment: publishRegulatoryRuleAmendment = {
  apiName: 'publishRegulatoryRuleAmendment',
  type: 'action',
  unsanitizedApiName: 'publish-regulatory-rule-amendment',
  osdkMetadata: $osdkMetadata,
};

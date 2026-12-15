import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveComplianceEvent {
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
    enforcementId: {
      displayName: 'EnforcementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    eventDescription: {
      displayName: 'EventDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventId: {
      displayName: 'EventId';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Marks a compliance event as resolved and records the resolution timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance event as resolved and records the resolution timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveComplianceEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveComplianceEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance event as resolved and records the resolution timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enforcementId]
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveComplianceEvent extends ActionDefinition<resolveComplianceEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveComplianceEvent';
    description: 'Marks a compliance event as resolved and records the resolution timestamp.';
    displayName: 'Resolve Compliance Event';
    modifiedEntities: {
      KcciComplianceEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveComplianceEvent.ParamsDefinition;
    rid: 'ri.action.resolve-compliance-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-compliance-event';

    signatures: resolveComplianceEvent.Signatures;
  };
  apiName: 'resolveComplianceEvent';
  type: 'action';
  unsanitizedApiName: 'resolve-compliance-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveComplianceEvent: resolveComplianceEvent = {
  apiName: 'resolveComplianceEvent',
  type: 'action',
  unsanitizedApiName: 'resolve-compliance-event',
  osdkMetadata: $osdkMetadata,
};

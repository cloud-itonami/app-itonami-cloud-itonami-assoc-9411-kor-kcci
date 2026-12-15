import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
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
    eventId: {
      displayName: 'EventId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organizationName: {
      displayName: 'OrganizationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Registers a new business or professional organization as a KCCI member and initiates the compliance baseline assessment.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly organizationName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new business or professional organization as a KCCI member and initiates the compliance baseline assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new business or professional organization as a KCCI member and initiates the compliance baseline assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [eventId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} organizationName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewMemberOrganization extends ActionDefinition<registerNewMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewMemberOrganization';
    description: 'Registers a new business or professional organization as a KCCI member and initiates the compliance baseline assessment.';
    displayName: 'Register New Member Organization';
    modifiedEntities: {
      KcciMemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewMemberOrganization.ParamsDefinition;
    rid: 'ri.action.register-new-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-member-organization';

    signatures: registerNewMemberOrganization.Signatures;
  };
  apiName: 'registerNewMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'register-new-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewMemberOrganization: registerNewMemberOrganization = {
  apiName: 'registerNewMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'register-new-member-organization',
  osdkMetadata: $osdkMetadata,
};

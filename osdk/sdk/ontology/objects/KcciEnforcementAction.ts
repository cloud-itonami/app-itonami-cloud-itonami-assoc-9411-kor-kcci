import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KcciComplianceEvent } from './KcciComplianceEvent.js';
import type { KcciAuditLedgerEntry } from './KcciAuditLedgerEntry.js';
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

export namespace KcciEnforcementAction {
  export type PropertyKeys =
    | 'appealDeadline'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementId'
    | 'enforcementType'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAppealable'
    | 'issuedAt'
    | 'ledgerEntryId'
    | 'penaltyAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntry: $SingleLinkAccessor<KcciAuditLedgerEntry>;
    readonly triggeringEvents: KcciComplianceEvent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppealDeadline'
     */
    readonly appealDeadline: $PropType['timestamp'] | undefined;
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
     *   display name: 'EnforcementId'
     */
    readonly enforcementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EnforcementType'
     */
    readonly enforcementType: $PropType['string'] | undefined;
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
     *   display name: 'IsAppealable'
     */
    readonly isAppealable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PenaltyAmount'
     */
    readonly penaltyAmount: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KcciEnforcementAction, KcciEnforcementAction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciEnforcementAction.Props = keyof KcciEnforcementAction.Props,
  > = $Osdk.Instance<KcciEnforcementAction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciEnforcementAction.Props = keyof KcciEnforcementAction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KcciEnforcementAction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KcciEnforcementAction';
  primaryKeyApiName: 'enforcementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KcciEnforcementAction.ObjectSet;
    props: KcciEnforcementAction.Props;
    linksType: KcciEnforcementAction.Links;
    strictProps: KcciEnforcementAction.StrictProps;
    requiredProps: 'enforcementId';
    apiName: 'KcciEnforcementAction';
    description: 'A formal enforcement measure taken by KCCI against a member organization for non-compliance with a regulatory rule.';
    displayName: 'KCCI Enforcement Action';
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
      auditEntry: $ObjectMetadata.Link<KcciAuditLedgerEntry, false>;
      triggeringEvents: $ObjectMetadata.Link<KcciComplianceEvent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'enforcementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppealDeadline'
       */
      appealDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EnforcementId'
       */
      enforcementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementType'
       */
      enforcementType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsAppealable'
       */
      isAppealable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PenaltyAmount'
       */
      penaltyAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.KcciEnforcementAction';
    status: 'ACTIVE';
    titleProperty: 'enforcementId';
    type: 'object';
    visibility: undefined;
  };
}

export const KcciEnforcementAction = {
  type: 'object',
  apiName: 'KcciEnforcementAction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'enforcementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KcciEnforcementAction',
  },
} satisfies KcciEnforcementAction & { internalDoNotUseMetadata: { rid: string } } as KcciEnforcementAction;

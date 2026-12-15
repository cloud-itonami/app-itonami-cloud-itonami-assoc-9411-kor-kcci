import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KcciMemberOrganization } from './KcciMemberOrganization.js';
import type { KcciEnforcementAction } from './KcciEnforcementAction.js';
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

export namespace KcciComplianceEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementId'
    | 'eventDescription'
    | 'eventId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResolved'
    | 'occurredAt'
    | 'resolvedAt'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enforcementAction: $SingleLinkAccessor<KcciEnforcementAction>;
    readonly relatedEvents: KcciMemberOrganization.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcementId'
     */
    readonly enforcementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventDescription'
     */
    readonly eventDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'];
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
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KcciComplianceEvent, KcciComplianceEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciComplianceEvent.Props = keyof KcciComplianceEvent.Props,
  > = $Osdk.Instance<KcciComplianceEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciComplianceEvent.Props = keyof KcciComplianceEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KcciComplianceEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KcciComplianceEvent';
  primaryKeyApiName: 'eventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KcciComplianceEvent.ObjectSet;
    props: KcciComplianceEvent.Props;
    linksType: KcciComplianceEvent.Links;
    strictProps: KcciComplianceEvent.StrictProps;
    requiredProps: 'eventId';
    apiName: 'KcciComplianceEvent';
    description: 'An auditable event record documenting a compliance check, violation, or remediation action against a member organization.';
    displayName: 'KCCI Compliance Event';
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
      enforcementAction: $ObjectMetadata.Link<KcciEnforcementAction, false>;
      relatedEvents: $ObjectMetadata.Link<KcciMemberOrganization, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eventId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementId'
       */
      enforcementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventDescription'
       */
      eventDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KcciComplianceEvent';
    status: 'ACTIVE';
    titleProperty: 'eventId';
    type: 'object';
    visibility: undefined;
  };
}

export const KcciComplianceEvent = {
  type: 'object',
  apiName: 'KcciComplianceEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KcciComplianceEvent',
  },
} satisfies KcciComplianceEvent & { internalDoNotUseMetadata: { rid: string } } as KcciComplianceEvent;

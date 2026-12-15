import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KcciRegulatoryRule } from './KcciRegulatoryRule.js';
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

export namespace KcciPolicyCommittee {
  export type PropertyKeys =
    | 'committeeId'
    | 'committeeName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'formedAt'
    | 'governanceStatus'
    | 'isActive'
    | 'memberCount'
    | 'reviewCycleDays'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly oversightRules: KcciRegulatoryRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommitteeId'
     */
    readonly committeeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommitteeName'
     */
    readonly committeeName: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormedAt'
     */
    readonly formedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewCycleDays'
     */
    readonly reviewCycleDays: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KcciPolicyCommittee, KcciPolicyCommittee.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciPolicyCommittee.Props = keyof KcciPolicyCommittee.Props,
  > = $Osdk.Instance<KcciPolicyCommittee, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciPolicyCommittee.Props = keyof KcciPolicyCommittee.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KcciPolicyCommittee extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KcciPolicyCommittee';
  primaryKeyApiName: 'committeeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KcciPolicyCommittee.ObjectSet;
    props: KcciPolicyCommittee.Props;
    linksType: KcciPolicyCommittee.Links;
    strictProps: KcciPolicyCommittee.StrictProps;
    requiredProps: 'committeeId';
    apiName: 'KcciPolicyCommittee';
    description: 'A standing committee within KCCI responsible for reviewing, drafting, and approving regulatory rules.';
    displayName: 'KCCI Policy Committee';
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
      oversightRules: $ObjectMetadata.Link<KcciRegulatoryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'committeeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommitteeId'
       */
      committeeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitteeName'
       */
      committeeName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormedAt'
       */
      formedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewCycleDays'
       */
      reviewCycleDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.KcciPolicyCommittee';
    status: 'ACTIVE';
    titleProperty: 'committeeId';
    type: 'object';
    visibility: undefined;
  };
}

export const KcciPolicyCommittee = {
  type: 'object',
  apiName: 'KcciPolicyCommittee',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'committeeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KcciPolicyCommittee',
  },
} satisfies KcciPolicyCommittee & { internalDoNotUseMetadata: { rid: string } } as KcciPolicyCommittee;

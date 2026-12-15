import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KcciMemberOrganization } from './KcciMemberOrganization.js';
import type { KcciPolicyCommittee } from './KcciPolicyCommittee.js';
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

export namespace KcciRegulatoryRule {
  export type PropertyKeys =
    | 'committeeId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnforced'
    | 'memberId'
    | 'revisionCount'
    | 'ruleCategory'
    | 'ruleId'
    | 'ruleTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseeingCommittee: $SingleLinkAccessor<KcciPolicyCommittee>;
    readonly subjectMembers: $SingleLinkAccessor<KcciMemberOrganization>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommitteeId'
     */
    readonly committeeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionCount'
     */
    readonly revisionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleCategory'
     */
    readonly ruleCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuleTitle'
     */
    readonly ruleTitle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KcciRegulatoryRule, KcciRegulatoryRule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciRegulatoryRule.Props = keyof KcciRegulatoryRule.Props,
  > = $Osdk.Instance<KcciRegulatoryRule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KcciRegulatoryRule.Props = keyof KcciRegulatoryRule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KcciRegulatoryRule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KcciRegulatoryRule';
  primaryKeyApiName: 'ruleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KcciRegulatoryRule.ObjectSet;
    props: KcciRegulatoryRule.Props;
    linksType: KcciRegulatoryRule.Links;
    strictProps: KcciRegulatoryRule.StrictProps;
    requiredProps: 'ruleId';
    apiName: 'KcciRegulatoryRule';
    description: 'A self-regulatory rule or code of conduct published by the Korea Chamber of Commerce and Industry governing member conduct.';
    displayName: 'KCCI Regulatory Rule';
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
      overseeingCommittee: $ObjectMetadata.Link<KcciPolicyCommittee, false>;
      subjectMembers: $ObjectMetadata.Link<KcciMemberOrganization, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ruleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommitteeId'
       */
      committeeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionCount'
       */
      revisionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleCategory'
       */
      ruleCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleTitle'
       */
      ruleTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KcciRegulatoryRule';
    status: 'ACTIVE';
    titleProperty: 'ruleId';
    type: 'object';
    visibility: undefined;
  };
}

export const KcciRegulatoryRule = {
  type: 'object',
  apiName: 'KcciRegulatoryRule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ruleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KcciRegulatoryRule',
  },
} satisfies KcciRegulatoryRule & { internalDoNotUseMetadata: { rid: string } } as KcciRegulatoryRule;

import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-kor-kcci under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKcciRegulatoryRule = defineObject({
  apiName: "KcciRegulatoryRule",
  displayName: "KCCI Regulatory Rule",
  pluralDisplayName: "KCCI Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by the Korea Chamber of Commerce and Industry governing member conduct.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforced: bool(),
    memberId: str(),
    committeeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKcciMemberOrganization = defineObject({
  apiName: "KcciMemberOrganization",
  displayName: "KCCI Member Organization",
  pluralDisplayName: "KCCI Member Organizations",
  description: "A business entity, employer, or professional membership organization registered as a member of KCCI.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    complianceScore: dbl(),
    isActive: bool(),
    eventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKcciComplianceEvent = defineObject({
  apiName: "KcciComplianceEvent",
  displayName: "KCCI Compliance Event",
  pluralDisplayName: "KCCI Compliance Events",
  description: "An auditable event record documenting a compliance check, violation, or remediation action against a member organization.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventDescription: str(),
    severityLevel: str(),
    occurredAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    enforcementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKcciAuditLedgerEntry = defineObject({
  apiName: "KcciAuditLedgerEntry",
  displayName: "KCCI Audit Ledger Entry",
  pluralDisplayName: "KCCI Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a governance action or rule change within the KCCI catalog.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    actionType: str(),
    recordedAt: ts(),
    checksum: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKcciPolicyCommittee = defineObject({
  apiName: "KcciPolicyCommittee",
  displayName: "KCCI Policy Committee",
  pluralDisplayName: "KCCI Policy Committees",
  description: "A standing committee within KCCI responsible for reviewing, drafting, and approving regulatory rules.",
  primaryKeyPropertyApiName: "committeeId",
  titlePropertyApiName: "committeeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    committeeId: str(),
    committeeName: str(),
    memberCount: int(),
    formedAt: ts(),
    isActive: bool(),
    reviewCycleDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKcciEnforcementAction = defineObject({
  apiName: "KcciEnforcementAction",
  displayName: "KCCI Enforcement Action",
  pluralDisplayName: "KCCI Enforcement Actions",
  description: "A formal enforcement measure taken by KCCI against a member organization for non-compliance with a regulatory rule.",
  primaryKeyPropertyApiName: "enforcementId",
  titlePropertyApiName: "enforcementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enforcementId: str(),
    enforcementType: str(),
    issuedAt: ts(),
    penaltyAmount: dbl(),
    isAppealable: bool(),
    appealDeadline: ts(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objKcciMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKcciRegulatoryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkComplianceEventForMember = defineLink({
  apiName: "complianceEventForMember",
  one: {
    object: objKcciComplianceEvent,
    metadata: {
      apiName: "relatedEvents",
      displayName: "relatedEvents",
      pluralDisplayName: "relatedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKcciMemberOrganization,
    metadata: {
      apiName: "eventSubject",
      displayName: "eventSubject",
      pluralDisplayName: "eventSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkEnforcementTriggeredEvent = defineLink({
  apiName: "enforcementTriggeredEvent",
  one: {
    object: objKcciEnforcementAction,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKcciComplianceEvent,
    metadata: {
      apiName: "enforcementAction",
      displayName: "enforcementAction",
      pluralDisplayName: "enforcementAction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enforcementId",
});

export const linkCommitteeOverseesRule = defineLink({
  apiName: "committeeOverseesRule",
  one: {
    object: objKcciPolicyCommittee,
    metadata: {
      apiName: "oversightRules",
      displayName: "oversightRules",
      pluralDisplayName: "oversightRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKcciRegulatoryRule,
    metadata: {
      apiName: "overseeingCommittee",
      displayName: "overseeingCommittee",
      pluralDisplayName: "overseeingCommittee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "committeeId",
});

export const linkAuditLedgerRecordsAction = defineLink({
  apiName: "auditLedgerRecordsAction",
  one: {
    object: objKcciAuditLedgerEntry,
    metadata: {
      apiName: "recordedEnforcements",
      displayName: "recordedEnforcements",
      pluralDisplayName: "recordedEnforcements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKcciEnforcementAction,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterNewMemberOrganization = defineCreateObjectAction({
  objectType: objKcciMemberOrganization,
  apiName: "register-new-member-organization",
  displayName: "Register New Member Organization",
  description: "Registers a new business or professional organization as a KCCI member and initiates the compliance baseline assessment.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    organizationName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRegulatoryRuleAmendment = defineCreateObjectAction({
  objectType: objKcciRegulatoryRule,
  apiName: "publish-regulatory-rule-amendment",
  displayName: "Publish Regulatory Rule Amendment",
  description: "Publishes a new revision of an existing regulatory rule and increments the revision count.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogComplianceViolationEvent = defineCreateObjectAction({
  objectType: objKcciComplianceEvent,
  apiName: "log-compliance-violation-event",
  displayName: "Log Compliance Violation Event",
  description: "Records a compliance violation or warning event against a member organization with severity classification.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventDescription: reqStr(),
    severityLevel: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueEnforcementAction = defineCreateObjectAction({
  objectType: objKcciEnforcementAction,
  apiName: "issue-enforcement-action",
  displayName: "Issue Enforcement Action",
  description: "Issues a formal enforcement measure against a member organization linked to a triggering compliance event.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    enforcementType: reqStr(),
    issuedAt: reqTs(),
    penaltyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objKcciAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, checksummed entry to the audit ledger recording a governance action or rule change.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceEvent = defineCreateObjectAction({
  objectType: objKcciComplianceEvent,
  apiName: "resolve-compliance-event",
  displayName: "Resolve Compliance Event",
  description: "Marks a compliance event as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventDescription: reqStr(),
    severityLevel: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

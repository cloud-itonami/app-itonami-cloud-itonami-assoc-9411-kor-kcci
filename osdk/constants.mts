export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-kor-kcci" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kcciindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411KorKc" as const;
export const ONTOLOGY_DISPLAY_NAME = "KCCI Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking, auditing, and governing the industry self-regulatory rules and compliance history of the Korea Chamber of Commerce and Industry (KCCI) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kcci-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KcciRegulatoryRule": "ruleId",
  "KcciMemberOrganization": "memberId",
  "KcciComplianceEvent": "eventId",
  "KcciAuditLedgerEntry": "ledgerEntryId",
  "KcciPolicyCommittee": "committeeId",
  "KcciEnforcementAction": "enforcementId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-member-organization": {
    "objectType": "KcciMemberOrganization",
    "primaryKey": "memberId"
  },
  "publish-regulatory-rule-amendment": {
    "objectType": "KcciRegulatoryRule",
    "primaryKey": "ruleId"
  },
  "log-compliance-violation-event": {
    "objectType": "KcciComplianceEvent",
    "primaryKey": "eventId"
  },
  "issue-enforcement-action": {
    "objectType": "KcciEnforcementAction",
    "primaryKey": "enforcementId"
  },
  "append-audit-ledger-entry": {
    "objectType": "KcciAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "resolve-compliance-event": {
    "objectType": "KcciComplianceEvent",
    "primaryKey": "eventId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

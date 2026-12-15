export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ben" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.benmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ben" as const;
export const ONTOLOGY_DISPLAY_NAME = "BEN Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Republic of Benin public-sector market-entry compliance covering ARMP procurement, RCCM/IFU registration, OHADA corporate law, and statutory obligations under Loi N°2020-26." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ben-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementDossier": "entityId",
  "CommercialRegistryEntry": "entityId",
  "TaxpayerProfile": "entityId",
  "StatutoryObligation": "entityId",
  "CompliancePhase": "entityId",
  "GovernorCheckResult": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-dossier": {
    "objectType": "ProcurementDossier",
    "primaryKey": "entityId"
  },
  "recompute-mpme-margin": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "verify-rccm-validity": {
    "objectType": "CommercialRegistryEntry",
    "primaryKey": "entityId"
  },
  "file-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

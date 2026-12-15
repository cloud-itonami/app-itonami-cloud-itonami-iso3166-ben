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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ben under ADR-2608130100 and ADR-0093.",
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

export const objProcurementDossier = defineObject({
  apiName: "ProcurementDossier",
  displayName: "Procurement Dossier",
  pluralDisplayName: "Procurement Dossiers",
  description: "A public-sector procurement file governed by ARMP (Autorité de Régulation des Marchés Publics) under Loi N°2020-26 du 29 septembre 2020.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dossierReference: str(),
    procurementType: str(),
    estimatedValue: dbl(),
    mpmeMarginApplied: bool(),
    submissionDate: ts(),
    evaluationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistryEntry = defineObject({
  apiName: "CommercialRegistryEntry",
  displayName: "RCCM Commercial Registry Entry",
  pluralDisplayName: "RCCM Commercial Registry Entrys",
  description: "A commercial and company registry entry filed with the Tribunal de Commerce under OHADA's Acte Uniforme relatif au Droit Commercial Général.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rcmNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    shareCapital: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxpayerProfile = defineObject({
  apiName: "TaxpayerProfile",
  displayName: "Taxpayer Profile (IFU)",
  pluralDisplayName: "Taxpayer Profile (IFU)s",
  description: "A taxpayer profile registered with the Direction Générale des Impôts under Décret N°2006-201, carrying an IFU (Identifiant Fiscal Unique).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ifuNumber: str(),
    taxRegime: str(),
    annualTurnover: dbl(),
    complianceStatus: str(),
    lastFilingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal obligation derived from Benin statute catalogs including OHADA AUSCGIE, Code du Travail (Loi N°98-004), and Code du Numérique (Loi N°2017-20).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalInstrument: str(),
    articleReference: str(),
    obligationCategory: str(),
    deadlineDays: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance lifecycle managed by the governor actor, tracking progression through registration, evaluation, and award stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "The result of an automated compliance check executed by the market-entry-compliance-governor, including recomputation of Loi N°2020-26 Art. 77 al.3 MPME margin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    passed: bool(),
    computedMargin: dbl(),
    checkedAt: ts(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDossierHasPhase = defineLink({
  apiName: "dossierHasPhase",
  one: {
    object: objProcurementDossier,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "dossier",
      displayName: "dossier",
      pluralDisplayName: "dossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDossierSubjectToObligation = defineLink({
  apiName: "dossierSubjectToObligation",
  one: {
    object: objProcurementDossier,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "dossier",
      displayName: "dossier",
      pluralDisplayName: "dossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryHasTaxProfile = defineLink({
  apiName: "registryEntryHasTaxProfile",
  one: {
    object: objCommercialRegistryEntry,
    metadata: {
      apiName: "taxProfile",
      displayName: "taxProfile",
      pluralDisplayName: "taxProfile",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxpayerProfile,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxProfileSubjectToObligation = defineLink({
  apiName: "taxProfileSubjectToObligation",
  one: {
    object: objTaxpayerProfile,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "taxProfile",
      displayName: "taxProfile",
      pluralDisplayName: "taxProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDossierVerifiedByCheck = defineLink({
  apiName: "dossierVerifiedByCheck",
  one: {
    object: objProcurementDossier,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "dossier",
      displayName: "dossier",
      pluralDisplayName: "dossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryDossier = defineCreateObjectAction({
  objectType: objProcurementDossier,
  apiName: "register-market-entry-dossier",
  displayName: "Register Market-Entry Dossier",
  description: "Creates a new procurement dossier and initiates the compliance phase lifecycle for a bidder entering the Benin public-sector market.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dossierReference: reqStr(),
    procurementType: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeMpmeMargin = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "recompute-mpme-margin",
  displayName: "Recompute MPME Margin",
  description: "Independently recomputes the 5% MPME bid-evaluation preference margin mandated by Loi N°2020-26 Art. 77 al.3 and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    passed: reqBool(),
    computedMargin: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Marks the current compliance phase as completed and transitions the dossier to the next phase in the lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRccmValidity = defineCreateObjectAction({
  objectType: objCommercialRegistryEntry,
  apiName: "verify-rccm-validity",
  displayName: "Verify RCCM Validity",
  description: "Checks whether a commercial registry entry is currently active and valid under OHADA AUSCGIE requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rcmNumber: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "file-statutory-obligation",
  displayName: "File Statutory Obligation",
  description: "Records a new statutory obligation derived from Benin legal instruments and sets the compliance deadline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalInstrument: reqStr(),
    articleReference: reqStr(),
    obligationCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

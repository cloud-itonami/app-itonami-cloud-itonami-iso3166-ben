import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePhase } from './CompliancePhase.js';
import type { StatutoryObligation } from './StatutoryObligation.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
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

export namespace ProcurementDossier {
  export type PropertyKeys =
    | 'createdAt'
    | 'dossierReference'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValue'
    | 'evaluationStatus'
    | 'executionMode'
    | 'governanceStatus'
    | 'mpmeMarginApplied'
    | 'procurementType'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly checkResults: GovernorCheckResult.ObjectSet;
    readonly obligations: StatutoryObligation.ObjectSet;
    readonly phases: CompliancePhase.ObjectSet;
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
     *   display name: 'DossierReference'
     */
    readonly dossierReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationStatus'
     */
    readonly evaluationStatus: $PropType['string'] | undefined;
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
     *   display name: 'MpmeMarginApplied'
     */
    readonly mpmeMarginApplied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcurementType'
     */
    readonly procurementType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementDossier, ProcurementDossier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementDossier.Props = keyof ProcurementDossier.Props,
  > = $Osdk.Instance<ProcurementDossier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementDossier.Props = keyof ProcurementDossier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementDossier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementDossier';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementDossier.ObjectSet;
    props: ProcurementDossier.Props;
    linksType: ProcurementDossier.Links;
    strictProps: ProcurementDossier.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProcurementDossier';
    description: 'A public-sector procurement file governed by ARMP (Autorité de Régulation des Marchés Publics) under Loi N°2020-26 du 29 septembre 2020.';
    displayName: 'Procurement Dossier';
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
      checkResults: $ObjectMetadata.Link<GovernorCheckResult, true>;
      obligations: $ObjectMetadata.Link<StatutoryObligation, true>;
      phases: $ObjectMetadata.Link<CompliancePhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'DossierReference'
       */
      dossierReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationStatus'
       */
      evaluationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MpmeMarginApplied'
       */
      mpmeMarginApplied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcurementType'
       */
      procurementType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementDossier';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementDossier = {
  type: 'object',
  apiName: 'ProcurementDossier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementDossier',
  },
} satisfies ProcurementDossier & { internalDoNotUseMetadata: { rid: string } } as ProcurementDossier;

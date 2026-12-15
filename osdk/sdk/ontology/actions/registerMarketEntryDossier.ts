import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryDossier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dossierReference: {
      displayName: 'DossierReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    evaluationStatus: {
      displayName: 'EvaluationStatus';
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
    mpmeMarginApplied: {
      displayName: 'MpmeMarginApplied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementType: {
      displayName: 'ProcurementType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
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
   * Creates a new procurement dossier and initiates the compliance phase lifecycle for a bidder entering the Benin public-sector market.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dossierReference: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly evaluationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mpmeMarginApplied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementType: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new procurement dossier and initiates the compliance phase lifecycle for a bidder entering the Benin public-sector market.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryDossier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryDossier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new procurement dossier and initiates the compliance phase lifecycle for a bidder entering the Benin public-sector market.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dossierReference
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} [evaluationStatus]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [mpmeMarginApplied]
 * @param {ActionParam.PrimitiveType<"string">} procurementType
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntryDossier extends ActionDefinition<registerMarketEntryDossier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryDossier';
    description: 'Creates a new procurement dossier and initiates the compliance phase lifecycle for a bidder entering the Benin public-sector market.';
    displayName: 'Register Market-Entry Dossier';
    modifiedEntities: {
      ProcurementDossier: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryDossier.ParamsDefinition;
    rid: 'ri.action.register-market-entry-dossier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-dossier';

    signatures: registerMarketEntryDossier.Signatures;
  };
  apiName: 'registerMarketEntryDossier';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-dossier';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryDossier: registerMarketEntryDossier = {
  apiName: 'registerMarketEntryDossier',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-dossier',
  osdkMetadata: $osdkMetadata,
};

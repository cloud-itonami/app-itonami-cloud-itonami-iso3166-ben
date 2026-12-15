import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileStatutoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleReference: {
      displayName: 'ArticleReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalInstrument: {
      displayName: 'LegalInstrument';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationCategory: {
      displayName: 'ObligationCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a new statutory obligation derived from Benin legal instruments and sets the compliance deadline.
   */
  export interface Params {
    readonly articleReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalInstrument: ActionParam.PrimitiveType<'string'>;

    readonly obligationCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new statutory obligation derived from Benin legal instruments and sets the compliance deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileStatutoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileStatutoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new statutory obligation derived from Benin legal instruments and sets the compliance deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deadlineDays]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} legalInstrument
 * @param {ActionParam.PrimitiveType<"string">} obligationCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileStatutoryObligation extends ActionDefinition<fileStatutoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileStatutoryObligation';
    description: 'Records a new statutory obligation derived from Benin legal instruments and sets the compliance deadline.';
    displayName: 'File Statutory Obligation';
    modifiedEntities: {
      StatutoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fileStatutoryObligation.ParamsDefinition;
    rid: 'ri.action.file-statutory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-statutory-obligation';

    signatures: fileStatutoryObligation.Signatures;
  };
  apiName: 'fileStatutoryObligation';
  type: 'action';
  unsanitizedApiName: 'file-statutory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileStatutoryObligation: fileStatutoryObligation = {
  apiName: 'fileStatutoryObligation',
  type: 'action',
  unsanitizedApiName: 'file-statutory-obligation',
  osdkMetadata: $osdkMetadata,
};

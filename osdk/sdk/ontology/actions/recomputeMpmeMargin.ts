import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeMpmeMargin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedMargin: {
      displayName: 'ComputedMargin';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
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
   * Independently recomputes the 5% MPME bid-evaluation preference margin mandated by Loi N°2020-26 Art. 77 al.3 and records the result.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly computedMargin: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently recomputes the 5% MPME bid-evaluation preference margin mandated by Loi N°2020-26 Art. 77 al.3 and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeMpmeMargin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeMpmeMargin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently recomputes the 5% MPME bid-evaluation preference margin mandated by Loi N°2020-26 Art. 77 al.3 and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"double">} computedMargin
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeMpmeMargin extends ActionDefinition<recomputeMpmeMargin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeMpmeMargin';
    description: 'Independently recomputes the 5% MPME bid-evaluation preference margin mandated by Loi N°2020-26 Art. 77 al.3 and records the result.';
    displayName: 'Recompute MPME Margin';
    modifiedEntities: {
      GovernorCheckResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeMpmeMargin.ParamsDefinition;
    rid: 'ri.action.recompute-mpme-margin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-mpme-margin';

    signatures: recomputeMpmeMargin.Signatures;
  };
  apiName: 'recomputeMpmeMargin';
  type: 'action';
  unsanitizedApiName: 'recompute-mpme-margin';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeMpmeMargin: recomputeMpmeMargin = {
  apiName: 'recomputeMpmeMargin',
  type: 'action',
  unsanitizedApiName: 'recompute-mpme-margin',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestTsukuruManufacture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    estimatedLeadDays: {
      displayName: 'EstimatedLeadDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specification: {
      displayName: 'Specification';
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
   * Initiates a custom-manufacturing request for a branded product based on its specification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCostYen: ActionParam.PrimitiveType<'double'>;

    readonly estimatedLeadDays: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specification: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a custom-manufacturing request for a branded product based on its specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestTsukuruManufacture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestTsukuruManufacture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a custom-manufacturing request for a branded product based on its specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedCostYen
 * @param {ActionParam.PrimitiveType<"integer">} estimatedLeadDays
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} specification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestTsukuruManufacture extends ActionDefinition<requestTsukuruManufacture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestTsukuruManufacture';
    description: 'Initiates a custom-manufacturing request for a branded product based on its specification.';
    displayName: 'Request Tsukuru Manufacture';
    modifiedEntities: {
      TsukuruOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: requestTsukuruManufacture.ParamsDefinition;
    rid: 'ri.action.request-tsukuru-manufacture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-tsukuru-manufacture';

    signatures: requestTsukuruManufacture.Signatures;
  };
  apiName: 'requestTsukuruManufacture';
  type: 'action';
  unsanitizedApiName: 'request-tsukuru-manufacture';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestTsukuruManufacture: requestTsukuruManufacture = {
  apiName: 'requestTsukuruManufacture',
  type: 'action',
  unsanitizedApiName: 'request-tsukuru-manufacture',
  osdkMetadata: $osdkMetadata,
};

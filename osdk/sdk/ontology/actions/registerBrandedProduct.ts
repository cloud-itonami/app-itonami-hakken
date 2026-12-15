import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBrandedProduct {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandName: {
      displayName: 'BrandName';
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
    discoveryStatus: {
      displayName: 'DiscoveryStatus';
      multiplicity: false;
      nullable: true;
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
    lastScannedAt: {
      displayName: 'LastScannedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    retailPriceYen: {
      displayName: 'RetailPriceYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    skuCode: {
      displayName: 'SkuCode';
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
   * Registers a new branded product into the discovery pipeline and sets its initial phase to trend-scan.
   */
  export interface Params {
    readonly brandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discoveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastScannedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly retailPriceYen: ActionParam.PrimitiveType<'double'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new branded product into the discovery pipeline and sets its initial phase to trend-scan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBrandedProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBrandedProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new branded product into the discovery pipeline and sets its initial phase to trend-scan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [discoveryStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScannedAt]
 * @param {ActionParam.PrimitiveType<"double">} retailPriceYen
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBrandedProduct extends ActionDefinition<registerBrandedProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBrandedProduct';
    description: 'Registers a new branded product into the discovery pipeline and sets its initial phase to trend-scan.';
    displayName: 'Register Branded Product';
    modifiedEntities: {
      BrandedProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBrandedProduct.ParamsDefinition;
    rid: 'ri.action.register-branded-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-branded-product';

    signatures: registerBrandedProduct.Signatures;
  };
  apiName: 'registerBrandedProduct';
  type: 'action';
  unsanitizedApiName: 'register-branded-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBrandedProduct: registerBrandedProduct = {
  apiName: 'registerBrandedProduct',
  type: 'action',
  unsanitizedApiName: 'register-branded-product',
  osdkMetadata: $osdkMetadata,
};

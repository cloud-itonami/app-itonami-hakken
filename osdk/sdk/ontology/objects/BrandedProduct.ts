import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplierListing } from './SupplierListing.js';
import type { TsukuruOrder } from './TsukuruOrder.js';
import type { SocialAnnouncement } from './SocialAnnouncement.js';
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

export namespace BrandedProduct {
  export type PropertyKeys =
    | 'brandName'
    | 'createdAt'
    | 'discoveryStatus'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastScannedAt'
    | 'retailPriceYen'
    | 'skuCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly socialAnnouncements: SocialAnnouncement.ObjectSet;
    readonly supplierListings: SupplierListing.ObjectSet;
    readonly tsukuruOrders: TsukuruOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BrandName'
     */
    readonly brandName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiscoveryStatus'
     */
    readonly discoveryStatus: $PropType['string'] | undefined;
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
     *   display name: 'LastScannedAt'
     */
    readonly lastScannedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetailPriceYen'
     */
    readonly retailPriceYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkuCode'
     */
    readonly skuCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BrandedProduct, BrandedProduct.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrandedProduct.Props = keyof BrandedProduct.Props,
  > = $Osdk.Instance<BrandedProduct, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrandedProduct.Props = keyof BrandedProduct.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BrandedProduct extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BrandedProduct';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BrandedProduct.ObjectSet;
    props: BrandedProduct.Props;
    linksType: BrandedProduct.Links;
    strictProps: BrandedProduct.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BrandedProduct';
    description: 'A branded consumer product under discovery, identified by its brand and SKU.';
    displayName: 'Branded Product';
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
      socialAnnouncements: $ObjectMetadata.Link<SocialAnnouncement, true>;
      supplierListings: $ObjectMetadata.Link<SupplierListing, true>;
      tsukuruOrders: $ObjectMetadata.Link<TsukuruOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BrandName'
       */
      brandName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiscoveryStatus'
       */
      discoveryStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastScannedAt'
       */
      lastScannedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetailPriceYen'
       */
      retailPriceYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkuCode'
       */
      skuCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BrandedProduct';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BrandedProduct = {
  type: 'object',
  apiName: 'BrandedProduct',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BrandedProduct',
  },
} satisfies BrandedProduct & { internalDoNotUseMetadata: { rid: string } } as BrandedProduct;

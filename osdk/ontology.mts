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
  description: "Common governed interface for cloud-itonami/app-itonami-hakken under ADR-2608130100 and ADR-0093.",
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

export const objBrandedProduct = defineObject({
  apiName: "BrandedProduct",
  displayName: "Branded Product",
  pluralDisplayName: "Branded Products",
  description: "A branded consumer product under discovery, identified by its brand and SKU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    brandName: str(),
    skuCode: str(),
    retailPriceYen: dbl(),
    discoveryStatus: str(),
    lastScannedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierListing = defineObject({
  apiName: "SupplierListing",
  displayName: "Supplier Listing",
  pluralDisplayName: "Supplier Listings",
  description: "An OEM or supplier listing found during the supplier-search node, representing a wholesale or B2B price point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    listingUrl: str(),
    unitPriceYen: dbl(),
    minimumOrderQty: int(),
    scrapedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriceGap = defineObject({
  apiName: "PriceGap",
  displayName: "Price Gap",
  pluralDisplayName: "Price Gaps",
  description: "A computed price differential between a branded product's retail price and a supplier listing, produced by the gap-analysis node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gapPercent: dbl(),
    gapDirection: str(),
    computedAt: ts(),
    isViable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOkaimonoOrder = defineObject({
  apiName: "OkaimonoOrder",
  displayName: "Okaimono Order",
  pluralDisplayName: "Okaimono Orders",
  description: "A dropship or direct order placed through the okaimono pipeline nodes for a qualified product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    quantity: int(),
    totalCostYen: dbl(),
    placedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsukuruOrder = defineObject({
  apiName: "TsukuruOrder",
  displayName: "Tsukuru Order",
  pluralDisplayName: "Tsukuru Orders",
  description: "A custom-manufacturing or made-to-order request initiated by the tsukuru-order node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specification: str(),
    estimatedLeadDays: int(),
    estimatedCostYen: dbl(),
    requestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialAnnouncement = defineObject({
  apiName: "SocialAnnouncement",
  displayName: "Social Announcement",
  pluralDisplayName: "Social Announcements",
  description: "A social-media or announcement record produced by the social-announce node for a promoted product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    headline: str(),
    publishedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasSupplierListing = defineLink({
  apiName: "hasSupplierListing",
  one: {
    object: objBrandedProduct,
    metadata: {
      apiName: "supplierListings",
      displayName: "supplierListings",
      pluralDisplayName: "supplierListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierListing,
    metadata: {
      apiName: "brandedProduct",
      displayName: "brandedProduct",
      pluralDisplayName: "brandedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesPriceGap = defineLink({
  apiName: "producesPriceGap",
  one: {
    object: objSupplierListing,
    metadata: {
      apiName: "priceGaps",
      displayName: "priceGaps",
      pluralDisplayName: "priceGaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriceGap,
    metadata: {
      apiName: "supplierListing",
      displayName: "supplierListing",
      pluralDisplayName: "supplierListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersOkaimonoOrder = defineLink({
  apiName: "triggersOkaimonoOrder",
  one: {
    object: objPriceGap,
    metadata: {
      apiName: "okaimonoOrders",
      displayName: "okaimonoOrders",
      pluralDisplayName: "okaimonoOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOkaimonoOrder,
    metadata: {
      apiName: "priceGap",
      displayName: "priceGap",
      pluralDisplayName: "priceGap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersTsukuruOrder = defineLink({
  apiName: "triggersTsukuruOrder",
  one: {
    object: objBrandedProduct,
    metadata: {
      apiName: "tsukuruOrders",
      displayName: "tsukuruOrders",
      pluralDisplayName: "tsukuruOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsukuruOrder,
    metadata: {
      apiName: "brandedProduct",
      displayName: "brandedProduct",
      pluralDisplayName: "brandedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnnouncesSocial = defineLink({
  apiName: "announcesSocial",
  one: {
    object: objBrandedProduct,
    metadata: {
      apiName: "socialAnnouncements",
      displayName: "socialAnnouncements",
      pluralDisplayName: "socialAnnouncements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialAnnouncement,
    metadata: {
      apiName: "brandedProduct",
      displayName: "brandedProduct",
      pluralDisplayName: "brandedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBrandedProduct = defineCreateObjectAction({
  objectType: objBrandedProduct,
  apiName: "register-branded-product",
  displayName: "Register Branded Product",
  description: "Registers a new branded product into the discovery pipeline and sets its initial phase to trend-scan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    skuCode: reqStr(),
    retailPriceYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDiscoveryPhase = defineCreateObjectAction({
  objectType: objBrandedProduct,
  apiName: "promote-discovery-phase",
  displayName: "Promote Discovery Phase",
  description: "Advances the discovery status of a branded product to the next pipeline phase (trend-scan → supplier-search → quality-eval → registered).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    skuCode: reqStr(),
    retailPriceYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceOkaimonoOrder = defineCreateObjectAction({
  objectType: objOkaimonoOrder,
  apiName: "place-okaimono-order",
  displayName: "Place Okaimono Order",
  description: "Creates a new okaimono order (dropship or register) linked to a qualified price gap.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    quantity: reqInt(),
    totalCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestTsukuruManufacture = defineCreateObjectAction({
  objectType: objTsukuruOrder,
  apiName: "request-tsukuru-manufacture",
  displayName: "Request Tsukuru Manufacture",
  description: "Initiates a custom-manufacturing request for a branded product based on its specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specification: reqStr(),
    estimatedLeadDays: reqInt(),
    estimatedCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialAnnouncement = defineCreateObjectAction({
  objectType: objSocialAnnouncement,
  apiName: "publish-social-announcement",
  displayName: "Publish Social Announcement",
  description: "Creates and publishes a social announcement for a branded product that has passed quality evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    headline: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

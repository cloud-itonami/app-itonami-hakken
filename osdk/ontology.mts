import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBrandedProduct = defineObject({
  apiName: "BrandedProduct",
  displayName: "Branded Product",
  pluralDisplayName: "Branded Products",
  description: "A branded consumer product registered in the discovery catalogue for OEM price comparison.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    retailPrice: dbl(),
    categoryCode: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierListing = defineObject({
  apiName: "SupplierListing",
  displayName: "Supplier Listing",
  pluralDisplayName: "Supplier Listings",
  description: "An OEM or supplier listing ingested from external sources for price comparison against branded products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    listedPrice: dbl(),
    sourceUrl: str(),
    ingestionTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriceGap = defineObject({
  apiName: "PriceGap",
  displayName: "Price Gap",
  pluralDisplayName: "Price Gaps",
  description: "A detected price differential between a branded product and a supplier listing, recorded by the discovery pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gapAmount: dbl(),
    gapRatio: dbl(),
    detectionTimestamp: ts(),
    isSignificant: bool(),
    confidenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOkaimonoOrder = defineObject({
  apiName: "OkaimonoOrder",
  displayName: "Okaimono Order",
  pluralDisplayName: "Okaimono Orders",
  description: "A placed order record for a branded product discovered through the pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    orderDate: ts(),
    totalAmount: dbl(),
    isDropship: bool(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsukuruOrder = defineObject({
  apiName: "TsukuruOrder",
  displayName: "Tsukuru Order",
  pluralDisplayName: "Tsukuru Orders",
  description: "A manufacturing request sent to a supplier for custom or branded production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manufactureRequestDate: ts(),
    quantity: int(),
    estimatedCost: dbl(),
    isApproved: bool(),
    deadline: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialAnnouncement = defineObject({
  apiName: "SocialAnnouncement",
  displayName: "Social Announcement",
  pluralDisplayName: "Social Announcements",
  description: "A published social media announcement about a discovered product or price gap.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    publishTimestamp: ts(),
    engagementCount: int(),
    isPublished: bool(),
    contentHash: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBrandedProductHasPriceGap = defineLink({
  apiName: "brandedProductHasPriceGap",
  one: {
    object: objBrandedProduct,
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
      apiName: "brandedProduct",
      displayName: "brandedProduct",
      pluralDisplayName: "brandedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPriceGapReferencesSupplierListing = defineLink({
  apiName: "priceGapReferencesSupplierListing",
  one: {
    object: objPriceGap,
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
      apiName: "priceGap",
      displayName: "priceGap",
      pluralDisplayName: "priceGap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrandedProductHasOkaimonoOrder = defineLink({
  apiName: "brandedProductHasOkaimonoOrder",
  one: {
    object: objBrandedProduct,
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
      apiName: "brandedProduct",
      displayName: "brandedProduct",
      pluralDisplayName: "brandedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrandedProductHasTsukuruOrder = defineLink({
  apiName: "brandedProductHasTsukuruOrder",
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

export const linkPriceGapHasSocialAnnouncement = defineLink({
  apiName: "priceGapHasSocialAnnouncement",
  one: {
    object: objPriceGap,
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
      apiName: "priceGap",
      displayName: "priceGap",
      pluralDisplayName: "priceGap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hakkenOemPriceComparisonToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hakkenOemPriceComparisonGovernedRecords",
      displayName: "hakkenOemPriceComparisonGovernedRecords",
      pluralDisplayName: "hakkenOemPriceComparisonGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandedProduct,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hakkenOemPriceComparisonToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hakkenOemPriceComparisonDomainItems",
      displayName: "hakkenOemPriceComparisonDomainItems",
      pluralDisplayName: "hakkenOemPriceComparisonDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandedProduct,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBrandedProduct = defineCreateObjectAction({
  objectType: objBrandedProduct,
  apiName: "register-branded-product",
  displayName: "Register Branded Product",
  description: "Registers a new branded product into the discovery catalogue with retail price and ISIC category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    retailPrice: reqDbl(),
    categoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDiscoveryPhase = defineCreateObjectAction({
  objectType: objPriceGap,
  apiName: "promote-discovery-phase",
  displayName: "Promote Discovery Phase",
  description: "Promotes a detected price gap to the next phase of the discovery pipeline after quality evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gapAmount: reqDbl(),
    gapRatio: reqDbl(),
    detectionTimestamp: reqTs(),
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
  description: "Creates a new order record for a branded product identified through price gap discovery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    orderDate: reqTs(),
    totalAmount: reqDbl(),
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
  description: "Submits a manufacturing request to a supplier for custom production of a branded product.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manufactureRequestDate: reqTs(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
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
  description: "Publishes a social media announcement about a discovered price gap or product.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    publishTimestamp: reqTs(),
    engagementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

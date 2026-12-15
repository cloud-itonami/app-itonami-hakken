export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakken" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakken-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakkenoempricecomparison" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakken" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakken OEM Price Discovery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the branded-product vs OEM/supplier price-comparison pipeline that ingests listings, detects price gaps, and promotes qualified products through a kotoba knowledge graph." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hakken-oem-price-comparison-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrandedProduct": "entityId",
  "SupplierListing": "entityId",
  "PriceGap": "entityId",
  "OkaimonoOrder": "entityId",
  "TsukuruOrder": "entityId",
  "SocialAnnouncement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-branded-product": {
    "objectType": "BrandedProduct",
    "primaryKey": "entityId"
  },
  "promote-discovery-phase": {
    "objectType": "BrandedProduct",
    "primaryKey": "entityId"
  },
  "place-okaimono-order": {
    "objectType": "OkaimonoOrder",
    "primaryKey": "entityId"
  },
  "request-tsukuru-manufacture": {
    "objectType": "TsukuruOrder",
    "primaryKey": "entityId"
  },
  "publish-social-announcement": {
    "objectType": "SocialAnnouncement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

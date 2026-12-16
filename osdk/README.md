<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hakken — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hakken-v1`
- **Display Name**: Hakken Discovery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hakkenOemPriceComparisonToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hakkenOemPriceComparisonToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BrandedProduct` (PK: `entityId`) — A branded consumer product registered in the discovery catalogue for OEM price comparison.
- `SupplierListing` (PK: `entityId`) — An OEM or supplier listing ingested from external sources for price comparison against branded products.
- `PriceGap` (PK: `entityId`) — A detected price differential between a branded product and a supplier listing, recorded by the discovery pipeline.
- `OkaimonoOrder` (PK: `entityId`) — A placed order record for a branded product discovered through the pipeline.
- `TsukuruOrder` (PK: `entityId`) — A manufacturing request sent to a supplier for custom or branded production.
- `SocialAnnouncement` (PK: `entityId`) — A published social media announcement about a discovered product or price gap.

# Research notes

*Open public-transport data visibility across global urban centres*

Hao Zheng

[Project website](https://scholarhaozheng.github.io/OMDV/) · [Repository overview](../README.md)

The results use the study's fixed **July 2026 source snapshots and inputs**.

## The comparison

The study examines the same **11,422 GHSL urban centres** under different evidence rules. GHSL, the Global Human Settlement Layer, supplies statistical settlement polygons. An urban centre is the unit of comparison; it is not an administrative jurisdiction, a transit agency or a feed's service area.

| Result | Required evidence | Counting unit |
| --- | --- | --- |
| Conservative catalogue discovery | A defensible city–country identity in public catalogue metadata | Distinct GHSL urban centres |
| Static GTFS content | At least one accepted parsed stop coordinate strictly within exactly one GHSL polygon | Distinct GHSL urban centres |
| Parsed realtime evidence | Static content in the city, an exact source-identifier link to a representative realtime endpoint, and a successful endpoint parse | Distinct GHSL urban centres |

The **439 catalogue cities** and **2,883 downloaded-content cities** follow different rules and are not defined as nested sets. Their overlap requires comparing city membership; subtracting their totals does not count newly discovered cities. A regional feed may contain stops in cities absent from its city-name metadata, while a matched catalogue record can refer to a file that cannot be obtained or parsed.

The **433 cities with parsed realtime evidence are a subset of the 2,883 cities with downloaded static evidence**, because realtime classification requires a link to parsed static content in the city.

## File scopes and results

**Downloaded files**, also called the *network snapshot*, were obtained during the study's acquisition. **All retained files** are the union of those downloads and previously retained files admitted under the same content rules. The two scopes overlap and must not be added.

| Result | Downloaded-file scope | All-retained scope |
| --- | ---: | ---: |
| Urban-centre denominator | 11,422 | 11,422 |
| Conservative catalogue cities | 439 (3.84%) | 439 (3.84%); unchanged |
| Cities with static stop-content evidence | 2,883 (25.24%) | 2,959 (25.91%) |
| Cities with static content and parsed realtime evidence | 433 (3.79%) | 505 (4.42%) |
| Parsed realtime cities as a share of static-content cities | 433 / 2,883 = 15.02% | 505 / 2,959 = 17.07% |

The percentages in parentheses use all 11,422 centres. The final row uses the static-content cities in its own scope. Realtime results depend on the evaluated endpoint inventory and the exact-linkage rule.

### Realtime city states

The mutually exclusive classifications below partition the same city frame in each scope. The first four rows together form the static-content result.

| City state in the evaluated inventory | Downloaded-file scope | All-retained scope |
| --- | ---: | ---: |
| Static content and a successfully parsed endpoint | 433 | 505 |
| Static content and an HTTP-accessible, unparsed endpoint | 191 | 178 |
| Static content and a key-required or blocked endpoint | 48 | 59 |
| Static content with no exactly linked representative endpoint in the inventory | 2,211 | 2,217 |
| Neither static content nor an exactly linked representative endpoint in the inventory | 8,539 | 8,463 |
| **Total** | **11,422** | **11,422** |

One endpoint can link to several cities, and a city can link to several endpoints. The values 433 and 505 count cities; endpoint counts and endpoint–city relations are separate units.

## Catalogue matching

Exact normalized city-name and country matching in Mobility Database identifies **438** centres. A manually reviewed Transitland record adds **Hakodate**, giving the conservative result of **439**.

A reviewed name-and-entity scenario contains **475** centres. Broader candidate rules identify **2,425**, reduced to **1,414** when geographic metadata are restricted to city, metropolitan or regional footprints. These sensitivity scenarios use different evidence requirements and do not add to the 439-centre baseline. Candidate matches remain separate from confirmed city identities.

Local-language names, non-Latin scripts, transliterations, aliases, historical names, administrative labels, operator names and URL fields supply review signals. The conservative baseline uses the narrower city–country identity rule.

## File content and the main spatial rule

GTFS means **General Transit Feed Specification**. GTFS Schedule packages contain tables for stops, routes, trips and other schedule information. The study distinguishes a catalogue or source record from a physical ZIP file and from the unique bytes that file contains.

Each acquisition record retains its source identity and outcome. Acquired ZIPs are hashed, and identical content is parsed once while all valid source-to-content relationships are preserved. The parser checks the tables and coordinate fields required for the analysis; it does not perform a full GTFS conformance audit.

A valid parsed stop is assigned to a city only when it lies **strictly within exactly one GHSL polygon**. Boundary points are excluded, and points inside multiple polygons remain ambiguous. A city is positive when it has at least one accepted stop assignment in the relevant file scope.

The final all-retained usable set contains **5,182 source records** resolving to **4,425 unique content hashes**. These count sources and content, respectively. Hash deduplication identifies byte-identical content; semantically equivalent files with different bytes can remain separate.

An accepted stop locates published content in the statistical urban centre. Current operation, complete service geography, schedule currency, service frequency and residents' access are outside this indicator.

## Realtime linkage and observation

The study deduplicates endpoint inventory rows to representative endpoints, observes their access and parsing states, and links them to static sources by exact identifiers. A matching country, domain or city-name hint is insufficient for the main linkage.

The successful-parsing result requires static evidence in the city and at least one exactly linked representative endpoint parsed during the one-time check. HTTP access and successful message parsing are recorded separately. Message freshness, completeness, passenger-facing accuracy and long-run uptime require additional measurements. Interfaces absent from the inventory or unlinked under the exact rule may exist elsewhere.

## Spatial sensitivity

The fixed stop coordinates are also assigned directly to **H3**, a hierarchical hexagonal spatial index, at resolutions **6, 7 and 8**. Resolution **7** was prespecified as the primary grid scale. Cell assignment uses coordinates independently of city names and polygon membership. The broad geographic distribution is similar across those scales, while absolute occupied-cell counts change with resolution.

Separate point-to-polygon distance diagnostics examine nearby coordinates outside the main city assignment. A zero distance can include a coordinate on a polygon boundary; that diagnostic convention does **not** replace the strict-interior main rule. Distances of 10, 25 and 50 km describe progressively broader proximity, not alternative cities or service areas.

A targeted geographic review retained all **37 flagged relationships across nine content hashes**, leaving the headline static city counts unchanged. The review supports those spatial relationships; it does not certify every coordinate or confirm current service operation. Current operation could not be established for one cross-border rail case, and one aggregate encodes aviation destinations. A suspected longitude-sign-error example was excluded from scientific distance interpretation, with its coordinates left unchanged.

Occupied H3 cells and nearby coordinates do not provide a global transport-service-area or population-coverage estimate.

## Implication and scope

Cross-city studies that use open transport feeds select cities through data discovery, acquisition, parsing and spatial linkage. The resulting sample reflects data visibility as well as the transport systems under study. Comparisons should state those rules and their city denominator before interpreting differences in transport outcomes. A missing match does not establish that a city lacks transport or public data elsewhere.

Catalogue and content results are geographically uneven. Five countries account for **74.72%** of the conservative 439-centre catalogue result. Those 439 centres comprise **3.84%** of the city frame but **9.17%** of its GHSL population. These percentages describe catalogue membership; the project map shows the separate static-content indicator.

National access points, OpenStreetMap, GBFS, official APIs, Transitous, SEDAC, research datasets and standards provide context in their own units and samples, separate from the headline city counts. The SEDAC analysis estimates descriptive associations with transport access among matched observations; these models do not identify causal effects of publishing data.

## Figure provenance

The world map shows the downloaded static-content result. The README banner uses the same geographic data. The spatial-view diagram illustrates the polygon and grid methods.

| Public figure | Basis and interpretation |
| --- | --- |
| [`hero-world.svg`](assets/hero-world.svg) | All 11,422 fixed urban-centre locations, with the downloaded static-content indicator distinguishing 2,883 positive centres and 8,539 others. Each point is a city, not a GTFS stop. |
| [`visibility-banner.svg`](assets/visibility-banner.svg) | README cover. Its geographic inset uses the same city locations and static-content classification as the world map. |
| [`spatial-views.svg`](assets/spatial-views.svg) | Synthetic stop coordinates shown against a schematic city polygon and planar hexagonal grid, rather than an observed city or empirical H3 tessellation. |

The world map and banner share the following geographic data lineage:

- **City classification:** `outputs/tables/v25a_3_4_global_city_analysis_matrix.csv`, field `gtfs_network_snapshot_any_inside_polygon_gtfs_stop_content`.
- **City display locations:** `outputs/tables/v12_1_urban_centre_point_map_input.csv`, joined one-to-one by `external_city_id`.
- **Geographic context:** `data/external_lookup/natural_earth/ne_110m_admin_0_countries.zip`, Natural Earth country geometry.

The geographic display includes the complete city frame without sampling. Point overlap can hide individual marks. Its colours describe the static-content indicator; the markers locate urban centres rather than transport services.

## Result sources

The filenames below identify the study's result definitions and methods. Research code, underlying data, feed archives and manuscript files are not included in this repository.

| Claim or method | Source file |
| --- | --- |
| Study identity and author | `paper/main.tex` |
| Urban frame, evidence units and linkage logic | `paper/sections/02_conceptual_framework.tex` |
| Acquisition, hashing, main spatial rule and realtime linkage | `paper/sections/04_methods.tex` |
| Main spatial predicate and exclusion of multiple matches | `scripts/analysis/match_v25a_3_gtfs_stops_to_ghsl.py` |
| Headline counts and interpretation | `paper/tables/table1_headline_results_m1.tex` |
| Detailed results, concentration and realtime states | `paper/sections/05_results.tex` |
| H3 scales and coordinate review | `paper/supplementary_information.tex` |
| Limits and practical implication | `paper/sections/07_limitations.tex`; `paper/sections/07_conclusion.tex` |

The city matrix stores catalogue membership in `strict_catalog_439`, static-content membership in `gtfs_*_any_inside_polygon_gtfs_stop_content`, and realtime states in `realtime_*_static_realtime_city_class`. The scope identifiers are `network_snapshot` and `all_retained`.

## Contextual source links

These links lead to provider and standards documentation. The study results refer to the fixed snapshot, rather than the providers' current inventories.

- [Mobility Database](https://mobilitydatabase.org/)
- [Transitland Atlas documentation](https://www.transit.land/documentation/atlas)
- [GTFS Schedule documentation](https://gtfs.org/documentation/schedule/)
- [GTFS Realtime documentation](https://gtfs.org/documentation/realtime/)
- [H3 documentation](https://h3geo.org/docs/)

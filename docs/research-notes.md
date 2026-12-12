# Research notes

*Open public-transport data visibility across global urban centres*

Hao Zheng

[Project website](https://scholarhaozheng.github.io/OMDV/) · [Repository overview](../README.md)

These notes define the results presented by OMDV and identify their source artifacts. The analysis is fixed to the study's **July 2026 source snapshots and inputs**. It is not a live monitoring service. Source filenames below identify the underlying research records; those files are not distributed in this public overview repository.

## The comparison

The study examines the same **11,422 GHSL urban centres** under different evidence rules. GHSL, the Global Human Settlement Layer, supplies statistical settlement polygons. An urban centre is the unit of comparison; it is not an administrative jurisdiction, a transit agency or a feed's service area.

Three observations support three results:

| Result | Required evidence | Counting unit |
| --- | --- | --- |
| Conservative catalogue discovery | A defensible city–country identity in public catalogue metadata | Distinct GHSL urban centres |
| Static GTFS content | At least one accepted parsed stop coordinate strictly within exactly one GHSL polygon | Distinct GHSL urban centres |
| Parsed realtime evidence | Static content in the city, an exact source-identifier link to a representative realtime endpoint, and a successful endpoint parse | Distinct GHSL urban centres |

The **439 catalogue cities** and **2,883 downloaded-content cities** are results of different rules. Their reported totals alone do not describe the intersection, establish a subset relation or count cities newly discovered by inspecting files. A regional feed may contain stops in cities absent from its city-name metadata. Conversely, a matched catalogue record does not establish that its referenced file can be obtained or parsed.

The realtime relationship is explicit: the **433 cities with parsed realtime evidence are a subset of the 2,883 cities with downloaded static evidence**. This follows from the required static-source linkage. The figures are not successive steps in a funnel beginning with the 439 catalogue matches.

## File scopes and results

**Downloaded files**, also called the *network snapshot*, were obtained during the study's acquisition. **All retained files** are the union of those downloads and previously retained files admitted under the same content rules. The two scopes overlap and must not be added.

| Result | Downloaded-file scope | All-retained scope |
| --- | ---: | ---: |
| Urban-centre denominator | 11,422 | 11,422 |
| Conservative catalogue cities | 439 (3.84%) | 439 (3.84%); unchanged |
| Cities with static stop-content evidence | 2,883 (25.24%) | 2,959 (25.91%) |
| Cities with static content and parsed realtime evidence | 433 (3.79%) | 505 (4.42%) |
| Parsed realtime cities as a share of static-content cities | 433 / 2,883 = 15.02% | 505 / 2,959 = 17.07% |

The percentages in parentheses use all 11,422 centres. The final row uses the static-content cities in its own scope. Neither percentage measures realtime service availability outside the evaluated inventory and exact-linkage rule.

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

Endpoint counts are different units. One endpoint can link to several cities, and a city can link to several endpoints. The headline values 433 and 505 count cities, not endpoints or endpoint–city relations.

## Catalogue matching

Exact normalized city-name and country matching in Mobility Database identifies **438** centres. A manually reviewed Transitland record adds **Hakodate**, giving the conservative result of **439**.

Names and entities are also examined under separate rules. A reviewed name-and-entity scenario contains **475** centres. Broader candidate rules identify **2,425**, reduced to **1,414** when geographic metadata are restricted to city, metropolitan or regional footprints. These are sensitivity scenarios with different evidence requirements, not additions to the 439-centre baseline. Candidate matches are not all confirmed city identities.

Local-language names, non-Latin scripts, transliterations, aliases, historical names, administrative labels, operator names and URL fields supply review signals. The conservative baseline preserves a narrow, reproducible identity rule; it does not enumerate every place for which public data exist.

## File content and the main spatial rule

GTFS means **General Transit Feed Specification**. GTFS Schedule packages contain tables for stops, routes, trips and other schedule information. The study distinguishes a catalogue or source record from a physical ZIP file and from the unique bytes that file contains.

1. Retain the source identity and acquisition outcome.
2. Hash the acquired ZIP. Parse identical content once while retaining all valid source-to-content relationships.
3. Check the required tables and coordinate fields. This is the parser needed for the analysis, rather than a full GTFS conformance audit.
4. Assign a valid stop to a city only when it lies **strictly within exactly one GHSL polygon**. A point on a polygon boundary is excluded by this primary rule. A point inside multiple polygons remains ambiguous.
5. Mark a city positive when it has at least one accepted stop assignment in the relevant file scope.

The final all-retained usable set contains **5,182 source records** resolving to **4,425 unique content hashes**. These are neither city counts nor counts of physical stops. Hash deduplication identifies byte-identical content; it does not merge every pair of semantically equivalent files.

An accepted stop is evidence that published content can be located in the statistical urban centre. It does not establish present operation, complete service geography, schedule currency, service frequency or accessibility for every resident.

## Realtime linkage and observation

The study deduplicates endpoint inventory rows to representative endpoints, observes their access and parsing states, and links them to static sources by exact identifiers. A matching country, domain or city-name hint is insufficient for the main linkage.

The successful-parsing result requires static evidence in the city and at least one exactly linked representative endpoint parsed during the one-time check. An HTTP response alone is not a successful parse. Successful parsing does not establish message freshness, completeness, passenger-facing accuracy or long-run uptime. A failed or absent exact link also does not rule out an interface elsewhere.

## Spatial sensitivity

The fixed stop coordinates are also assigned directly to **H3**, a hierarchical hexagonal spatial index, at resolutions **6, 7 and 8**. Resolution **7** was selected as the primary grid scale before the outputs were computed. Cell assignment does not first require a city name or polygon membership. The manuscript reports a broadly similar geographic distribution across those scales, while absolute occupied-cell counts change with resolution.

Separate point-to-polygon distance diagnostics examine nearby coordinates outside the main city assignment. A zero distance can include a coordinate on a polygon boundary; that diagnostic convention does **not** replace the strict-interior main rule. Distances of 10, 25 and 50 km describe progressively broader proximity, not alternative cities or service areas.

A targeted geographic review retained all **37 flagged relationships across nine content hashes**, leaving the headline static city counts unchanged. This review does not certify every coordinate or verify current operation. The manuscript retains temporal and modal limitations, and excludes a suspected longitude-sign-error example from scientific distance interpretation without automatically repairing its coordinates.

Occupied H3 cells and nearby coordinates do not provide a global transport-service-area or population-coverage estimate.

## Implication and scope

Cross-city studies that use open transport feeds select cities through data discovery, acquisition, parsing and spatial linkage. The resulting sample therefore reflects data visibility as well as the transport systems under study. The practical implication is to report those selection rules and the city denominator before interpreting differences in transport outcomes.

Catalogue and content results are geographically uneven. For example, the conservative 439-centre result places **74.72%** of its matched centres in five countries. Those 439 centres comprise **3.84%** of the city frame but **9.17%** of its GHSL population. These are descriptive summaries of the catalogue result, not findings about service quality or the distribution of the static-content indicator shown on the project map.

National access points, OpenStreetMap, GBFS, official APIs, Transitous, SEDAC, research datasets and standards provide additional context with their own units and samples. They do not increase the headline city counts. In particular, the separate SEDAC analysis uses matched observations and descriptive, non-causal models; it should not be read as an effect of publishing data on transport access.

## Figure provenance

The website uses three original project illustrations. The world map and banner render the study's city-level static-content result. The spatial-view diagram explains the method with illustrative geometry. None is an image exported from the presentation.

| Public figure | Basis and interpretation |
| --- | --- |
| [`hero-world.svg`](assets/hero-world.svg) | All 11,422 fixed urban-centre locations, with the downloaded static-content indicator distinguishing 2,883 positive centres and 8,539 others. Each point is a city, not a GTFS stop. |
| [`visibility-banner.svg`](assets/visibility-banner.svg) | Project cover and repository banner. Its geographic inset uses the same city locations and static-content classification as the world map; it introduces no additional result. |
| [`spatial-views.svg`](assets/spatial-views.svg) | Method illustration using the same synthetic stop coordinates in a schematic city polygon and a planar hexagonal grid. It depicts neither a sampled city nor an observed H3 tessellation, and supplies no additional empirical result. |

The world map and banner share the following geographic data lineage:

- **City classification:** `outputs/tables/v25a_3_4_global_city_analysis_matrix.csv`, field `gtfs_network_snapshot_any_inside_polygon_gtfs_stop_content`.
- **City display locations:** `outputs/tables/v12_1_urban_centre_point_map_input.csv`, joined one-to-one by `external_city_id`.
- **Geographic context:** `data/external_lookup/natural_earth/ne_110m_admin_0_countries.zip`, Natural Earth country geometry.

The geographic display uses the complete city frame without sampling. The map projects geographic coordinates for display; point overlap can hide individual marks. Its colours describe the static-content indicator, not all three evidence results or the presence of transport services.

The spatial-view illustration contrasts polygon containment with coordinate aggregation. Its synthetic points, boundary and hexagons are explanatory geometry, not evidence of service coverage. The main empirical city-assignment rule remains strict containment in exactly one GHSL polygon, as defined above. Other schematics of records, feeds and cities on the page likewise explain relationships without representing additional observed cases.

## Source-artifact reference

These filenames identify the local research artifacts used to prepare the public explanation. They are provenance references, not download links or claims that the underlying materials have been released.

| Claim or method | Source artifact |
| --- | --- |
| Study identity and author | `paper/main.tex` |
| Urban frame, evidence units and linkage logic | `paper/sections/02_conceptual_framework.tex` |
| Acquisition, hashing, main spatial rule and realtime linkage | `paper/sections/04_methods.tex` |
| Main spatial predicate and exclusion of multiple matches | `scripts/analysis/match_v25a_3_gtfs_stops_to_ghsl.py` |
| Headline counts and interpretation | `paper/tables/table1_headline_results_m1.tex` |
| Detailed results, concentration and realtime states | `paper/sections/05_results.tex` |
| H3 scales and coordinate review | `paper/supplementary_information.tex` |
| Limits and practical implication | `paper/sections/07_limitations.tex`; `paper/sections/07_conclusion.tex` |

The main counts were also checked against the city matrix named above: `strict_catalog_439`, the two `gtfs_*_any_inside_polygon_gtfs_stop_content` fields, and the two `realtime_*_static_realtime_city_class` fields. The relevant scope prefixes are `network_snapshot` and `all_retained`.

## Contextual source links

These links describe source ecosystems and standards. Their current contents may differ from the frozen study snapshot and do not independently reproduce the reported counts.

- [Mobility Database](https://mobilitydatabase.org/)
- [Transitland Atlas documentation](https://www.transit.land/documentation/atlas)
- [GTFS Schedule documentation](https://gtfs.org/documentation/schedule/)
- [GTFS Realtime documentation](https://gtfs.org/documentation/realtime/)
- [H3 documentation](https://h3geo.org/docs/)

This release contains research summaries and rendered website figures. Research code, underlying tables, feed archives and manuscript files remain outside this public repository.

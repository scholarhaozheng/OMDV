![Open Mobility Data Visibility: global data visibility audit](docs/assets/visibility-banner.svg)

# Open Mobility Data Visibility (OMDV)

*Open public-transport data visibility across global urban centres*

Hao Zheng

[Project website](https://scholarhaozheng.github.io/OMDV/) · [Research notes and figure sources](docs/research-notes.md)

**Which cities appear in open public-transport data depends on how the evidence is examined.** Across 11,422 urban centres, conservative catalogue matching identifies **439** cities. Reading downloaded General Transit Feed Specification (GTFS) files and locating their stops identifies **2,883**. Within those 2,883 cities, **433** have at least one exactly linked realtime endpoint that parsed successfully during the study's one-time check.

The study uses a fixed July 2026 snapshot. These observations measure data visibility through the evaluated sources and rules, rather than the extent or quality of transport service.

## Why catalogue and content results differ

A regional or national feed can contain stops in many cities while its catalogue entry names an operator or a region. Several catalogue records can also point to identical file content. A match to a city name and a stop located inside a city therefore establish different things.

The catalogue count combines **438** exact city–country matches in Mobility Database with **one** reviewed Transitland addition. The static-content count follows the coordinates in usable files. These counts do not establish that the 439 catalogue cities are a subset of the 2,883 static-content cities, and their difference is not a count of newly discovered cities.

## Results on a common city frame

The denominator is **11,422 Global Human Settlement Layer (GHSL) urban centres**: a fixed set of statistical settlement polygons, distinct from administrative cities and transit service areas.

| Observation | Cities | Share of the city frame |
| --- | ---: | ---: |
| Conservative city identity in catalogue metadata | **439** | **3.84%** |
| Parsed stop content in downloaded GTFS files | **2,883** | **25.24%** |
| Static content plus a successfully parsed realtime endpoint | **433** | **3.79%** |

The realtime result is conditional on static evidence: **433 of 2,883**, or **15.02%**, meet the exact-linkage and successful-parsing rule. An endpoint absent from this inventory or unlinked under that rule may still exist elsewhere.

Including files retained before the study's downloads gives **2,959** static-content cities and **505** cities with parsed realtime evidence. This broader file scope includes the downloaded files. The [research notes](docs/research-notes.md#file-scopes-and-results) give both scopes and their definitions.

![Static GTFS stop-content evidence across the fixed GHSL urban-centre frame](docs/assets/hero-world.svg)

*Each point represents an urban-centre reference location, not an individual stop. Lime marks the 2,883 cities with downloaded static-content evidence; muted blue marks the 8,539 without that evidence under the study's rule. Point overlap can obscure individual cities. [Map sources and interpretation](docs/research-notes.md#figure-provenance).*

## How cities receive evidence

**Catalogue discovery.** Normalized city names and country identities support a conservative match. Aliases, local-language names and broader geographic metadata are evaluated in separate sensitivity scenarios.

**Static content.** GTFS Schedule files contain tables describing stops, routes and scheduled trips. Identical ZIP content is deduplicated by SHA-256 before parsing. A city receives the main spatial indicator when a parsed stop lies **strictly within exactly one GHSL polygon**; boundary and multiple-polygon cases do not create a main match.

**Realtime observation.** A representative GTFS-Realtime endpoint is connected to a city through an exact static-source identifier and that source's parsed city evidence. A successful message parse records readability at the time of the check. It does not establish continuous uptime or message freshness.

The same fixed coordinates are also examined with H3 grids at resolutions 6, 7 and 8, and with separate boundary-distance diagnostics. These checks assess sensitivity to spatial representation without replacing the main city definition.

## Implication for cross-city research

A study assembled from open transport feeds samples **data visibility as well as transport systems**. Its city sample depends on discovery rules, file access, parsing and geographic linkage. Reporting those choices helps readers distinguish observed transport evidence from the selection process that made it available.

A missing match does not establish that a city lacks transport or data elsewhere. Published stop coordinates do not measure service completeness, frequency or quality. The [research notes](docs/research-notes.md) document the result definitions, sensitivity checks and figure sources.

## Available materials

This repository contains the project overview, research notes and static website. **Research code, underlying datasets, feed archives and manuscript files are not included in this release.** Publication and archival links will be added when available.

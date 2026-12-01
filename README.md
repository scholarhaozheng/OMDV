<p align="center">
  <img src="docs/assets/visibility-banner.svg" alt="OMDV: catalogue discovery, static GTFS content and realtime interfaces across a common global urban frame" width="1200">
</p>

<h1 align="center">Open Mobility Data Visibility</h1>

<p align="center"><strong>Open public-transport data visibility across global urban centres</strong></p>
<p align="center">Hao Zheng</p>
<p align="center"><a href="https://scholarhaozheng.github.io/OMDV/">Project website</a> · <a href="README.zh-CN.md">中文介绍</a></p>
<p align="center">A layered audit of how public-transport data can be discovered, inspected and geographically linked.</p>

[Overview](#overview) · [Headline findings](#headline-findings) · [Evidence framework](#evidence-framework) · [Spatial checks](#spatial-checks) · [Interpretation](#interpretation) · [Availability](#availability)

---

> **At a glance:** 11,422 GHSL urban centres · 439 conservative catalogue matches · 2,883 cities with downloaded static GTFS stop evidence · 433 cities with static evidence and a parsed realtime endpoint.
>
> Results refer to the study's fixed July 2026 source snapshots. The evidence layers overlap and must not be added.

## Overview

Open public-transport data helps cities appear in journey planners, accessibility analyses and urban research. But finding a catalogue entry, obtaining a usable file and observing a realtime interface each require different evidence.

**Open Mobility Data Visibility (OMDV)** examines these distinctions across a fixed frame of **11,422 Global Human Settlement Layer (GHSL) urban centres**. The study keeps that frame constant while tracing public metadata, retrieved GTFS Schedule content, stop coordinates and exactly linked GTFS-Realtime interfaces.

The central question is **how visible public-transport data is through the evaluated open-data sources**. The study records what each observation establishes and keeps source records, files, content hashes, coordinates, endpoints and cities as distinct units.

## Headline findings

| Evidence | Cities | Share of the 11,422-centre frame | What the observation establishes |
| --- | ---: | ---: | --- |
| Conservative catalogue discovery | **439** | **3.84%** | Exact city–country identity in public metadata, including one reviewed Transitland addition |
| Static GTFS, downloaded files | **2,883** | **25.24%** | At least one parsed stop coordinate inside the GHSL urban-centre polygon |
| Static GTFS, downloaded + previously retained files | **2,959** | **25.91%** | The same spatial rule applied to the broader retained file scope |
| Parsed realtime, downloaded static scope | **433** | **3.79%** | Static content plus at least one exactly linked representative endpoint successfully parsed during a one-time check |
| Parsed realtime, downloaded + retained static scope | **505** | **4.42%** | The same realtime rule under the broader, overlapping static scope |

**Downloaded files** are files acquired during this study, also called the *network scope*. **Downloaded + previously retained files** form the *all-retained scope*. The broader scope includes the downloaded files; these are alternative views of overlapping evidence.

### Why the counts differ

The catalogue layer requires a defensible city identity in public metadata. The static-content layer asks which urban-centre polygons contain coordinates from usable files. A regional or national feed can contain stops in several urban centres, while several catalogue records can point to identical content. The difference between **439** and **2,883** reflects those different evidence rules.

## Evidence framework

### Catalogue discovery

Exact normalized city-name and country matching in Mobility Database identifies **438** centres. One manually reviewed Transitland case adds **Hakodate**, giving the conservative baseline of **439**.

Local-language names, non-Latin scripts, transliterations, aliases, historical names, administrative or metropolitan labels, operator names and URL fields supply additional signals for review. A separately reviewed name-and-entity scenario contains **475** centres; broader candidate rules yield **2,425**, or **1,414** after geographic-scope filtering. These sensitivity scenarios remain separate from the 439-centre baseline.

### Static GTFS content

The study retrieves GTFS ZIP files, distinguishes source identities from physical files, and deduplicates identical content by **SHA-256**. Each retained content hash is parsed once while its source relationships are preserved. Valid stop coordinates are then evaluated against the fixed GHSL polygons.

This procedure identifies **2,883** centres using downloaded files and **2,959** when previously retained files are included. An inside-polygon stop supplies evidence that published content reaches an urban centre. It does not delimit an agency's service area.

### Realtime interfaces

Representative GTFS-Realtime endpoints are checked for access and message parsing. A city can inherit endpoint evidence only through an **exact static-source identifier** linked to parsed static content in that city.

The one-time check identifies **433** cities in the downloaded scope and **505** in the all-retained scope with static content plus at least one successfully parsed endpoint. The observation records machine readability at the time of the check.

## Spatial checks

The same frozen stop coordinates support two complementary spatial views:

| View | Rule | Purpose |
| --- | --- | --- |
| **GHSL urban centres** | Test stop coordinates for containment in fixed urban-centre polygons | Report reproducible city-level content evidence |
| **H3 coordinate grids** | Assign coordinates directly to hexagonal cells at resolutions **6, 7 and 8** | Examine spatial scale and boundary sensitivity without first assigning a city name |

H3 resolution 7 is the primary grid scale, selected before the grid outputs were computed. Occupied cells locate observed coordinates; they are not service areas. The coordinate review retained all **37** flagged spatial relationships across nine content hashes and left the headline city counts unchanged. This targeted review does not certify every coordinate or confirm current service operation.

## Interpretation

- **A catalogue match** establishes discoverable identity under a stated rule; it does not validate the underlying feed.
- **An inside-polygon stop** establishes published coordinate evidence; it does not measure transport access, service completeness or service quality.
- **A parsed realtime endpoint** establishes one successful interface observation; it does not measure continuous uptime, freshness or rider-facing accuracy.
- **A non-match** does not establish that a city lacks transport services or data elsewhere.
- **Different evidence units and overlapping scopes** must remain separate. OMDV does not combine them into a single availability score.

National access points, OpenStreetMap, GBFS, official APIs, Transitous, SEDAC, research datasets and standards provide additional context within their own scopes. They do not increase the headline catalogue, static-content or parsed-realtime city totals.

## Availability

This repository currently provides the **project overview and website**. Research code, processed datasets, source archives and manuscript files are **not included in this release**.

The underlying study is titled *Open public-transport data visibility across global urban centres*. Publication and archival links will be added when available.

## Source ecosystems

- [Mobility Database](https://mobilitydatabase.org/)
- [Transitland Atlas](https://www.transit.land/documentation/atlas)
- [GTFS Schedule documentation](https://gtfs.org/documentation/schedule/)
- [GTFS Realtime documentation](https://gtfs.org/documentation/realtime/)
- [H3 documentation](https://h3geo.org/docs/)

The results above describe a fixed study snapshot, rather than the current status of these evolving services.

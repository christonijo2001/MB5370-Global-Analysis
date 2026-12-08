# MB5370 – Global Analysis

## Author

**Christo Potteparambil Nijo**  
Master of Marine Biology – Fisheries Science  
James Cook University, Townsville, Australia

## Project Overview

This repository contains JavaScript scripts and analytical outputs
developed during the Global Analysis module of MB5370 – Techniques
in Marine Science 1 at James Cook University.

The module focuses on cloud-based geospatial analysis, remote sensing,
marine ecosystem mapping and environmental change assessment using
Google Earth Engine.

## Workshop Overview

### Workshop 1 – Google Earth Engine Fundamentals

- Introduction to Google Earth Engine.
- JavaScript programming fundamentals.
- Working with raster and vector datasets.
- Spatial data visualisation.
- Understanding Earth Engine objects and functions.

### Workshop 2 – Deep Ocean Ecosystems

- Analysis of global bathymetric data.
- Identification of potential deep-ocean habitats.
- Visualisation of continental slopes, abyssal plains and hadal trenches.
- Integration of marine protected area boundaries.
- Importing an external Exclusive Economic Zone (EEZ) vector dataset.
- Development of an interactive global mapping application.

[View Interactive Deep Ocean Ecosystems Map](https://mb5370-global-analysis-516907.projects.earthengine.app/view/global-deep-ocean-ecosystems)

### Workshop 3 – Nightlights in Global Coastlines

- Analysis of global population change between 2000 and 2015.
- Analysis of nighttime light intensity change between 2000 and 2013.
- Spatial filtering using five-degree coastal grid cells.
- Calculation of mean changes using regional reducers.
- Batch processing and exporting results to Earth Engine Assets.
- Sorting and visualisation of population change results.

Nighttime light intensity provides an indirect indicator of human
activity and development in coastal regions.

### Workshop 4 – Allen Coral Atlas

- Spatial analysis of coral reef habitats in the Great Barrier Reef.
- Creation of 800 m buffers around five research stations.
- Calculation of mapped coral and algae habitat area.
- Comparison and ranking of research stations.
- Export of analytical results as a CSV file.

## Workshop 4 Results

| Rank | Research Station | Coral/Algae Habitat Area (ha) |
|---|---|---:|
| 1 | Heron Island | 34.71 |
| 2 | Orpheus Island | 19.74 |
| 3 | Hamilton Island | 14.99 |
| 4 | Lizard Island | 11.52 |
| 5 | Daydream Island | 3.66 |

Heron Island contained the largest estimated area of mapped coral
and algae habitat within the selected buffer distance.

These results represent mapped coral/algae habitat rather than
direct measurements of live coral cover.

[View exported results](outputs/research_stations.csv)

## Repository Structure

    MB5370-Global-Analysis/
    ├── README.md
    ├── code/
    │   ├── Workshop1_EarthEngine_Basics.js
    │   ├── Workshop1_JavaScript_Basics.js
    │   ├── Workshop1_Visualising_Data.js
    │   ├── Workshop2_Deep_Ocean_Ecosystems.js
    │   ├── Workshop3_Nightlights.js
    │   ├── Workshop3_Nightlights_Results.js
    │   └── Workshop4_Allen_Coral_Atlas.js
    └── outputs/
        ├── README.md
        └── research_stations.csv

## Software and Tools

- Google Earth Engine
- JavaScript
- Google Earth Engine Code Editor
- Google Earth Engine Apps
- GitHub
- Google Sites

## Technical Skills Developed

- Cloud-based geospatial analysis
- Remote sensing
- JavaScript programming
- Raster and vector data processing
- Spatial filtering
- Image classification
- Regional statistical analysis
- Spatial buffer analysis
- Environmental change detection
- Data visualisation
- Batch processing and data export
- Scientific interpretation
- Research reproducibility

## Data Sources

| Dataset | Application |
|---|---|
| NOAA ETOPO1 | Global bathymetry |
| World Database on Protected Areas (WDPA) | Marine protected areas |
| Marine Regions World EEZ v12 | Maritime jurisdiction boundaries |
| GPW v4.11 | Global population change |
| NOAA DMSP-OLS | Nighttime light intensity |
| Allen Coral Atlas v2.0 | Coral reef habitat mapping |
| Workshop-provided coastal grid and coastline datasets | Coastal spatial analysis |

## Reproducibility and Asset Dependencies

The JavaScript scripts are designed to run in the Google Earth
Engine Code Editor.

Some scripts depend on Earth Engine assets associated with the
original project or supplied during the workshops.

The project-specific assets include:

- World_EEZ_v12
- pop_changePerEcoregion
- nl_changePerEcoregion

Users may need to obtain access to the relevant assets or recreate
them in their own Earth Engine projects and update the asset paths.

The World EEZ dataset can be obtained from Marine Regions and
uploaded to Earth Engine as a vector asset.

Marine Regions dataset:
https://www.marineregions.org/downloads.php

World EEZ v12 DOI:
https://doi.org/10.14284/632

The original external EEZ shapefile is not redistributed in this
repository.

## Scientific Applications

The techniques demonstrated in this repository are relevant to:

- Marine conservation planning
- Fisheries science and management
- Marine spatial planning
- Coral reef monitoring
- Coastal development assessment
- Environmental impact assessment
- Global marine ecosystem monitoring

## Acknowledgements

This repository was developed as part of MB5370 – Techniques in
Marine Science 1 at James Cook University.

The workshop materials, teaching resources and original example
code were provided by the subject teaching team. The repository
contains workshop exercises, adaptations and associated analytical
outputs completed during the module.

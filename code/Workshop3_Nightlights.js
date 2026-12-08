// Population
var population =
ee.ImageCollection("CIESIN/GPWv411/GPW_Population_Count")
//print(population)
//import two images for start and end
var population_2000 =
ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec')

var population_2015 =
ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec')

//print(population_2000)
var population_vis = {
  'max': 1000.0,
  'palette': [
    'ffffe7',
    '86a192',
    '509791',
    '307296',
    '2c4484',
    '000066'
  ],
  'min': 0.0
};

//Map.addLayer(population_2000, population_vis, 'population_count_2000');
//Map.addLayer(population_2015, population_vis, 'population_count_2015');

// Nightlights
var nl = ee.ImageCollection("NOAA/DMSP-OLS/NIGHTTIME_LIGHTS")
//print(nl)

// get two images for start and end
var nl_2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000')
var nl_2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013')

//print(nl_2000)
//print(nl_2013)

var nl_2000 = ee.Image
('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'],
['nightlight']) //select and rename

var nl_2013 = ee.Image
('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'],
['nightlight'])

//print('nightlight 2000 processed', nl_2000)

var nighttimeLightsVis = {
  min: 0,
  max: 63,
  palette: ['black', 'white']
};

//Map.addLayer(nl_2000, nighttimeLightsVis, 'Nighttime Lights 2000');
//Map.addLayer(nl_2013, nighttimeLightsVis, 'Nighttime Lights 2013');

// Here it is for the 5 degree grid option:
var grid = ee.FeatureCollection('users/murrnick/mb5370/worldgrid_5deg');
// 5 degree grid
//Map.addLayer(grid, {color:'white'}, '5 Degree Grid')

// Import a coastline
var coast =
ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1')

//Map.addLayer(coast, {color:'yellow'}, 'coast') //coastline dataset

// Your code here
var coastGrids = grid.filterBounds(coast)

//Map.addLayer(coastGrids, {color:'red'}, 'Coastal Grids')

var pop_change = population_2015
  .subtract(population_2000)
  .clip(coastGrids)

//Map.addLayer(pop_change, {palette: ['red', 'black', 'lime'], min:
//-500, max: 500}, 'pop_change', true, 0.9)

var nl_change = nl_2013
  .subtract(nl_2000)
  .clip(coastGrids)

//Map.addLayer(nl_change, {palette: ['red', 'black', 'lime'], min: -50,
//max: 50}, 'nl_change', true, 0.9)

// average change in nightlights per ecoregion
var nl_changePerEcoregion = nl_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000, // note computing at a larger scale for speed
});

//print(nl_changePerEcoregion.first()) // look at properties of the first one

// average change in population per ecoregion
var pop_changePerEcoregion = pop_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000,
});

// Export the result
// Approx 10-20 minute export for scale = 1000.
// Export the result to asset

Export.table.toAsset({
  collection: pop_changePerEcoregion,
  description: 'export_pop_toAsset',
  assetId: 'pop_changePerEcoregion'
});

Export.table.toAsset({
  collection: nl_changePerEcoregion,
  description: 'export_nl_toAsset',
  assetId: 'nl_changePerEcoregion'
});

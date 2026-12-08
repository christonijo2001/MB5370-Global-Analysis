// Workshop 4 - Allen Coral Atlas
// Author: Christo Potteparambil Nijo
// Purpose: Identify the best research station for coral fieldwork.

// Global Variables
var distance = 800 // metres we are allowed to snorkel from the station

// Research station locations


// Vector operations

var heron = ee.Feature(
  ee.Geometry.Point([151.91400746, -23.44100605]),
  {name: 'Heron Island'}
);

var hamilton = ee.Feature(
  ee.Geometry.Point([148.95757924, -20.34639327]),
  {name: 'Hamilton Island'}
);

var lizard = ee.Feature(
  ee.Geometry.Point([145.44647541, -14.66767257]),
  {name: 'Lizard Island'}
);

var daydream = ee.Feature(
  ee.Geometry.Point([148.81555647, -20.25161732]),
  {name: 'Daydream Island'}
);

var orpheus = ee.Feature(
  ee.Geometry.Point([146.49992691, -18.63411616]),
  {name: 'Orpheus Island'}
);

// Combine research stations into a FeatureCollection
var field_stations = ee.FeatureCollection([
  heron,
  hamilton,
  lizard,
  daydream,
  orpheus
]);

// Display research stations
Map.addLayer(field_stations, {color: 'red'}, 'Research Stations');
Map.centerObject(field_stations, 6);

print(field_stations);


// ACA operations


// Exports / results

// Print and review Allen Coral Atlas data
print(aca);

// Add ACA to the map
Map.addLayer(aca, {}, 'Allen Coral Atlas');

// Select the benthic band
var benthic = aca.select('benthic');

// Build a binary image of coral/algae
var coral = benthic.eq(15);

// Mask all 0 values
coral = coral.selfMask();

// Display coral/algae
Map.addLayer(coral, {palette: ['red']}, 'Coral/Algae');

// Make a buffer around the first research station
var buffered = ee.Feature(field_stations.first()).buffer(distance);

// Display the buffer
Map.addLayer(buffered, {color: 'yellow'}, 'Station Buffer');

// Zoom to the buffered station
Map.centerObject(buffered, 14);

// Create a function to buffer each research station
var bufferStation = function(feature) {
  return feature.buffer(distance);
};

// Apply the function to all research stations
var buffered_stations = field_stations.map(bufferStation);

// Display all buffered stations
Map.addLayer(buffered_stations, {color: 'yellow'}, 'Buffered Stations');

// Display all research stations
Map.centerObject(buffered_stations, 6);

// Inspect the buffered stations
print(buffered_stations);

// Calculate coral/algae pixel area
var coral_area = coral.multiply(ee.Image.pixelArea());

// Calculate coral/algae area within each station buffer
var results = coral_area.reduceRegions({
  collection: buffered_stations,
  reducer: ee.Reducer.sum(),
  scale: 5
});

// Print the results
print('Coral area at each station (m2)', results);

// ==================================================
// RESULTS
// ==================================================

// Coral/algae habitat area within an 800 m radius:

// Heron Island:     347124.97 m2
// Orpheus Island:   197374.06 m2
// Hamilton Island:  149934.92 m2
// Lizard Island:    115247.99 m2
// Daydream Island:   36620.71 m2

// Best research station: Heron Island.

// ==================================================
// SCIENTIFIC INTERPRETATION
// ==================================================

// Heron Island had the largest coral/algae habitat area
// within the 800 m buffer, followed by Orpheus Island
// and Hamilton Island.

// Daydream Island had the smallest habitat area.

// Based on habitat availability, Heron Island is the
// most suitable research station for coral fieldwork.

// However, water depth, currents, weather conditions
// and accessibility should also be considered.

// The Allen Coral Atlas coral/algae classification
// represents combined habitat rather than exclusively
// live coral cover.

// ****************************/
// 4. Package up results and export
// ****************************/

Export.table.toDrive({
  collection: results,
  description: 'exportToDrive',
  fileNamePrefix: 'research_stations',
  fileFormat: 'CSV'
});

Map.centerObject(heron, 15);

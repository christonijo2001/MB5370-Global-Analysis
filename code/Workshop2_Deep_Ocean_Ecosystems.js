// Workshop 2 - Mapping the World's Deep Ocean Ecosystems
// Author: Christo Potteparambil Nijo

// Import ETOPO1 bathymetry data
var dataset = ee.Image('NOAA/NGDC/ETOPO1');

// Select the bedrock band
var bedrock = dataset.select('bedrock');

// Inspect the dataset
print(dataset);

// Set visualisation parameters
var bathymetryVis = {
  min: -11000,
  max: 0,
  palette: ['081d58', '253494', '225ea8', '41b6c4', 'c7e9b4']
};

// Display the global bathymetry map
Map.setCenter(0, 0, 2);
Map.addLayer(bedrock, bathymetryVis, 'Global Bathymetry');
// Classify deep ocean ecosystems

// Hadal trenches and troughs
var hadal = bedrock.lt(-6000).selfMask();

// Abyssal plains
var abyssal = bedrock.gte(-6000)
  .and(bedrock.lt(-3000)).selfMask();

// Continental and island slopes
var continental = bedrock.gte(-3000)
  .and(bedrock.lte(-250)).selfMask();

// Calculate seabed slope
var slope = ee.Terrain.slope(bedrock);

// Submarine canyons
var canyons = bedrock.lt(-200)
  .and(slope.gt(6)).selfMask();
  // Visualise deep ocean ecosystems

Map.addLayer(hadal, {palette: ['54278f']},
  'Hadal Trenches and Troughs');

Map.addLayer(abyssal, {palette: ['2171b5']},
  'Abyssal Plains');

Map.addLayer(continental, {palette: ['41b6c4']},
  'Continental and Island Slopes');

Map.addLayer(canyons, {palette: ['ff7f00']},
  'Submarine Canyons');
  // Import the protected areas dataset
var protected_areas = ee.FeatureCollection(
  "WCMC/WDPA/current/polygons"
);

var marine_areas = protected_areas.filter(
  ee.Filter.inList('REALM', ['Marine', 'Coastal'])
);
// Visualise marine protected areas
Map.addLayer(marine_areas.style({
  color: '00ff00',
  fillColor: '00000000',
  width: 1
}), {}, 'Marine Protected Areas');
print('Marine protected areas:', marine_areas.size());
// Create a map legend
var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '12px 15px'
  }
});

// Add legend title
var legendTitle = ui.Label({
  value: 'Global Deep Ocean Ecosystems',
  style: {
    fontWeight: 'bold',
    fontSize: '18px',
    margin: '0 0 10px 0'
  }
});

legend.add(legendTitle);

// Function to create legend rows
var makeRow = function(color, name) {
  var colorBox = ui.Label({
    style: {
      backgroundColor: '#' + color,
      padding: '8px',
      margin: '0 8px 4px 0'
    }
  });

  var description = ui.Label({
    value: name,
    style: {margin: '0 0 4px 0'}
  });

  return ui.Panel({
    widgets: [colorBox, description],
    layout: ui.Panel.Layout.Flow('horizontal')
  });
};

// Add ecosystem categories
legend.add(makeRow('54278f', 'Hadal trenches (>6000 m)'));
legend.add(makeRow('2171b5', 'Abyssal plains (3000–6000 m)'));
legend.add(makeRow('41b6c4', 'Continental slopes (250–3000 m)'));
legend.add(makeRow('ff7f00', 'Submarine canyons'));
legend.add(makeRow('00ff00', 'Marine protected area boundaries'));
legend.add(makeRow('ffff00', 'Exclusive Economic Zone boundaries'));
// Add data source
legend.add(ui.Label({
  value: 'Data sources: NOAA ETOPO1, WDPA and Marine Regions (2023)',
  style: {
    fontSize: '11px',
    color: 'gray'
  }
}));

// Display legend
Map.add(legend);

// External vector dataset: World EEZ v12
// Source: Flanders Marine Institute (2023)
// DOI: 10.14284/632

var eez = ee.FeatureCollection(
  'projects/mb5370-global-analysis-516907/assets/World_EEZ_v12'
);

// Visualise EEZ boundaries
var eezStyle = eez.style({
  color: 'FFFF00',
  fillColor: '00000000',
  width: 1
});

Map.addLayer(eezStyle, {}, 'Exclusive Economic Zones (EEZ)', false);

print('World EEZ dataset', eez);

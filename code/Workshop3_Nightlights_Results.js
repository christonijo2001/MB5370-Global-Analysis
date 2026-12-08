// Visualise your data
var pop_result = ee.FeatureCollection('projects/mb5370-global-analysis-516907/assets/pop_changePerEcoregion')

Map.addLayer(pop_result)
print(pop_result)

print(pop_result.sort('mean', false))

// Visualise result

var empty = ee.Image().byte() // make an empty image
var palette = ['green','yellow', 'orange', 'red'];

var popChangePerEcoregion = empty.paint({
  featureCollection: pop_result,
  color:'mean'
})

Map.addLayer(popChangePerEcoregion, {max:112, palette: palette},
'popChange_result')

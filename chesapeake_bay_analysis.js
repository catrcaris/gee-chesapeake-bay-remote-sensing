// Chesapeake Bay Remote Sensing Analysis
// Author: Catherine Arcaris
// Description: Analysis of land cover change, NDVI, and land surface temperature
// using Landsat imagery in Google Earth Engine.

/**** Start of imports. If edited, may not auto-convert in the playground. ****/
var water = ee.Image("JRC/GSW1_4/GlobalSurfaceWater");
/***** End of imports. If edited, may not auto-convert in the playground. *****/

// Define the area of interest: Chesapeake Bay
var chesapeakeBay = ee.Geometry.Rectangle([-77.5, 36.5, -75.0, 39.5]);
Map.centerObject(chesapeakeBay, 8);

// Load Sentinel-2 surface reflectance image collection
var s2 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
  .filterBounds(chesapeakeBay)
  .filterDate('2023-06-01', '2023-08-31') // Summer months for better turbidity detection
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20))
  .median(); // Use median composite to reduce cloud effects
  
// Compute NDWI: (Green - NIR) / (Green + NIR)
var ndwi = s2.normalizedDifference(['B3', 'B8']).rename('NDWI');

// Create a mask where NDWI > 0.3 (water)
var waterMask = ndwi.gt(0.3);

// Mask the original image to keep only water (mask out land)
var waterOnly = s2.updateMask(waterMask);

// Visualization for RGB
var visParams = {
  bands: ['B4', 'B3', 'B2'],
  min: 0,
  max: 3000
};

// Center map and add water-only layer
Map.centerObject(s2, 8);
Map.addLayer(waterOnly, visParams, 'Water Only');
Map.addLayer(ndwi.updateMask(waterMask), {min: 0, max: 1, palette: ['lightblue', 'blue']}, 'NDWI Mask');

// Select Red (B4) and Green (B3) bands
var red = s2.select('B4');
var green = s2.select('B3');

// Compute NDTI = (Red - Green) / (Red + Green)
var ndti = red.subtract(green).divide(red.add(green)).rename('NDTI');

// Visualization parameters
var ndtiViz = {
  min: -1,
  max: 1,
  palette: ['blue', 'white', 'brown']
};

// Add layers to the map
Map.centerObject(chesapeakeBay, 8);
Map.addLayer(ndti, ndtiViz, 'NDTI (Chesapeake Bay)');
Map.addLayer(chesapeakeBay, {color: 'red'}, 'Chesapeake Bay AOI', false);

var geometries = water.geometry()
var visualization = {
  bands: ['occurrence'],
  min: 0.0,
  max: 100.0,
  palette: ['ffffff', 'ffbbbb', '0000ff']
};
//Map.addLayer(water, visualization, 'water boundary');
Map.addLayer(geometries, visualization, 'water boundary');

var water = ee.Image('JRC/GSW1_4/GlobalSurfaceWater');
var visualization = {
  bands: ['occurrence'],
  min: 0.0,
  max: 100.0,
  palette: ['ffffff', 'ffbbbb', '0000ff']
};
Map.addLayer(water, visualization, 'Occurrence');

//NDTI time-series chart//
//3.Display a time-series chart ---
var chart = ui.Chart.image.series({
  imageCollection: ndti.select('NDTI'),
  region: chesapeakeBay,
  reducer: ee.Reducer.mean(),//median (), max(),min()
  scale: 10
}).setOptions({ //customizes the appearance of the chart
      lineWidth: 1,
      pointSize: 2,
      title: 'NDTI Time Series',
      interpolateNulls: false,
      vAxis: {title: 'NDTI'},
      hAxis: {title: '', format: 'YYYY-MMM'} //other format: 'MM/YYYY'
    })
print(chart);



  
  



  
  

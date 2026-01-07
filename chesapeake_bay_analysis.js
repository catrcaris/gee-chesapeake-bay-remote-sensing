// Chesapeake Bay Remote Sensing Analysis
// Author: Catherine Arcaris
// Description: Supervised classification & training of data to determine land-use; NDTI (Normalized Difference Turbidity Index)
// using Landsat imagery in Google Earth Engine.

var s2 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED"),
    bay = /* color: #2d61d6 */ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([-76.30765585580068, 39.10962602901562]),
            {
              "landcover": 2,
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.12454518771439, 39.10387323077146]),
            {
              "landcover": 2,
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.46375319695231, 38.66384504520683]),
            {
              "landcover": 2,
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1522941345785, 39.630283218799775]),
            {
              "landcover": 2,
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.46293948050972, 39.181985007943595]),
            {
              "landcover": 2,
              "system:index": "4"
            })]),
    farmland = /* color: #98ff00 */ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([-76.15738652604558, 39.31871996519781]),
            {
              "landcover": 1,
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1302343516281, 39.3050305469813]),
            {
              "landcover": 1,
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.15976010846404, 39.30044779889955]),
            {
              "landcover": 1,
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.14431058453826, 39.29148068487265]),
            {
              "landcover": 1,
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.13435422467498, 39.28702991295701]),
            {
              "landcover": 1,
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1884463296551, 39.268658312540474]),
            {
              "landcover": 1,
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.19869442515049, 39.273774696117535]),
            {
              "landcover": 1,
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1751330188474, 39.258516414546]),
            {
              "landcover": 1,
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.93193737899709, 39.40626016321926]),
            {
              "landcover": 1,
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.95596997177053, 39.419124726940545]),
            {
              "landcover": 1,
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.95811573898244, 39.419323644855616]),
            {
              "landcover": 1,
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.98114438970225, 39.40065497133309]),
            {
              "landcover": 1,
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.02780966468632, 39.39760647224901]),
            {
              "landcover": 1,
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.79104459836044, 39.44314305761694]),
            {
              "landcover": 1,
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([-75.81963030656966, 39.45013558557206]),
            {
              "landcover": 1,
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1966817770608, 39.164497616741464]),
            {
              "landcover": 1,
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.18037394625026, 39.16782491903171]),
            {
              "landcover": 1,
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.16711310488063, 39.16602819534407]),
            {
              "landcover": 1,
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.18329218965846, 39.17138495816747]),
            {
              "landcover": 1,
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.15981749636012, 39.171717662897215]),
            {
              "landcover": 1,
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.15830595815797, 39.16102232149284]),
            {
              "landcover": 1,
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.1927036831707, 39.14805423481544]),
            {
              "landcover": 1,
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.04988974208008, 39.05005337457117]),
            {
              "landcover": 1,
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.09237593287598, 39.0576850467412]),
            {
              "landcover": 1,
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.07993048304688, 39.05558558598001]),
            {
              "landcover": 1,
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.0719911443628, 39.065115969796935]),
            {
              "landcover": 1,
              "system:index": "25"
            })]),
    urban = /* color: #0b4a8b */ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([-76.43360101291663, 39.04390072075877]),
            {
              "landcover": 0,
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.46006688899627, 39.05970546039462]),
            {
              "landcover": 0,
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.53854115559385, 39.134177870425845]),
            {
              "landcover": 0,
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.5269480090703, 39.17609913564992]),
            {
              "landcover": 0,
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.44386390262498, 39.22771261002226]),
            {
              "landcover": 0,
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.49055579715623, 39.274770164775234]),
            {
              "landcover": 0,
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.30376236955298, 39.42330033773438]),
            {
              "landcover": 0,
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([-76.13300028489445, 39.478906214912385]),
            {
              "landcover": 0,
              "system:index": "7"
            })]),
    chesapeakeBay = 
    /* color: #d63000 */
    /* shown: false */
    ee.Geometry({
      "type": "GeometryCollection",
      "geometries": [
        {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -77.494384765625,
                40.216831257268105
              ],
              [
                -77.3955078125,
                37.37809175931723
              ],
              [
                -75.21972656250001,
                36.922746782176496
              ],
              [
                -75.35156250000001,
                39.960476874904494
              ],
              [
                -76.57476444807465,
                40.18387779948672
              ]
            ]
          ],
          "geodesic": true,
          "evenOdd": true
        },
        {
          "type": "Point",
          "coordinates": [
            -78.29215411804284,
            40.372651736187755
          ]
        }
      ],
      "coordinates": []
    });
Map.centerObject(chesapeakeBay);

// Filter the Sentinel-2 image collection to serve as a layer upon which to perform a supervised classification. //
var filtered = s2
.filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 30))
  .filter(ee.Filter.date('2019-01-01', '2020-01-01'))
  .filter(ee.Filter.bounds(chesapeakeBay))
  .select('B.*');
var composite = filtered.median();
var rgbVis = {min: 0.0, max: 3000, bands: ['B4', 'B3', 'B2']};
Map.addLayer(composite.clip(chesapeakeBay), rgbVis, 'image');

// Code to perform a supervised classification to visually define regions of farmland, water, and urban areas. Process includes importing geometry points, merging the import classes, and training the classifier data. // //
var gcps = urban.merge(farmland).merge(bay);

var training = composite.sampleRegions({
   collection: gcps, 
   properties: ['landcover'], 
   scale: 10,
   tileScale: 16
 });
 print(training);

 var classifier = ee.Classifier.smileRandomForest(50).train({
   features: training,  
   classProperty: 'landcover', 
   inputProperties: composite.bandNames()
 });
 var classified = composite.classify(classifier);

var palette = ['#cc6d8f', '#ffc107', '#1e88e5', '#004d40' ];

Map.addLayer(classified.clip(chesapeakeBay), {min: 0, max: 3, palette: palette}, '2019');

// Create a layer visualizing NDTI (Normalized Difference Turbidity Index) for any given region. //
var startDate = '2023-01-01';
var endDate = '2023-12-31';

var collection = ee.ImageCollection('LANDSAT/LC08/C02/T1_L2')
  .filterBounds(chesapeakeBay)
  .filterDate(startDate, endDate)
  .filter(ee.Filter.lt('CLOUD_COVER', 20)) // Filter cloudy scenes
  .map(function(image) {
    // Convert scale factor to TOA reflectance. //
    var toa = image.multiply(0.0000275).add(-0.2);
    return toa
      .select(['SR_B4', 'SR_B3'], ['Red', 'Green']) 
      .copyProperties(image, image.propertyNames());
  });

// Compute NDTI = (Red - Green) / (Red + Green). //
var ndtiCollection = collection.map(function(image) {
  var ndti = image.normalizedDifference(['Red', 'Green']).rename('NDTI');
  return image.addBands(ndti);
});

var ndtiComposite = ndtiCollection.select('NDTI').median();
var ndtiVis = {
  min: -0.5,
  max: 0.5,
  palette: ['blue', 'white', 'red']
};

Map.addLayer(ndtiComposite, ndtiVis, 'Median NDTI');



  
  

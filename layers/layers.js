var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Lighting_pole_1 = new ol.format.GeoJSON();
var features_Lighting_pole_1 = format_Lighting_pole_1.readFeatures(json_Lighting_pole_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lighting_pole_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lighting_pole_1.addFeatures(features_Lighting_pole_1);
var lyr_Lighting_pole_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lighting_pole_1, 
                style: style_Lighting_pole_1,
                popuplayertitle: 'Lighting_pole',
                interactive: true,
                title: '<img src="styles/legend/Lighting_pole_1.png" /> Lighting_pole'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'เสาไฟ',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> เสาไฟ'
            });
var format_Pothole_3 = new ol.format.GeoJSON();
var features_Pothole_3 = format_Pothole_3.readFeatures(json_Pothole_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pothole_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pothole_3.addFeatures(features_Pothole_3);
var lyr_Pothole_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pothole_3, 
                style: style_Pothole_3,
                popuplayertitle: 'Pothole',
                interactive: true,
                title: '<img src="styles/legend/Pothole_3.png" /> Pothole'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'หลุมบ่อ',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> หลุมบ่อ'
            });
var format_Speed_bump_5 = new ol.format.GeoJSON();
var features_Speed_bump_5 = format_Speed_bump_5.readFeatures(json_Speed_bump_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Speed_bump_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Speed_bump_5.addFeatures(features_Speed_bump_5);
var lyr_Speed_bump_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Speed_bump_5, 
                style: style_Speed_bump_5,
                popuplayertitle: 'Speed_bump',
                interactive: true,
                title: '<img src="styles/legend/Speed_bump_5.png" /> Speed_bump'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'ลูกระนาด',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> ลูกระนาด'
            });
var format_Bin_7 = new ol.format.GeoJSON();
var features_Bin_7 = format_Bin_7.readFeatures(json_Bin_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bin_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bin_7.addFeatures(features_Bin_7);
var lyr_Bin_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bin_7, 
                style: style_Bin_7,
                popuplayertitle: 'Bin',
                interactive: true,
                title: '<img src="styles/legend/Bin_7.png" /> Bin'
            });
var format__8 = new ol.format.GeoJSON();
var features__8 = format__8.readFeatures(json__8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__8.addFeatures(features__8);
var lyr__8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__8, 
                style: style__8,
                popuplayertitle: 'ถังขยะ',
                interactive: true,
                title: '<img src="styles/legend/_8.png" /> ถังขยะ'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Lighting_pole_1.setVisible(true);lyr__2.setVisible(true);lyr_Pothole_3.setVisible(true);lyr__4.setVisible(true);lyr_Speed_bump_5.setVisible(true);lyr__6.setVisible(true);lyr_Bin_7.setVisible(true);lyr__8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Lighting_pole_1,lyr__2,lyr_Pothole_3,lyr__4,lyr_Speed_bump_5,lyr__6,lyr_Bin_7,lyr__8];
lyr_Lighting_pole_1.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', 'type': 'type', 'condition': 'condition', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', 'type': 'type', 'condition': 'condition', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr_Pothole_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'condition': 'condition', 'size_desc': 'size_desc', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr__4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'condition': 'condition', 'size_desc': 'size_desc', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr_Speed_bump_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'condition': 'condition', 'size_desc': 'size_desc', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr__6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'condition': 'condition', 'size_desc': 'size_desc', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr_Bin_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'bin_count': 'bin_count', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr__8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'bin_count': 'bin_count', 'note': 'note', 'photo': 'photo', 'Date Created': 'Date Created', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Northing': 'Northing', 'Easting': 'Easting', 'Elevation': 'Elevation', });
lyr_Lighting_pole_1.set('fieldImages', {'fid': '', 'Id': '', 'type': '', 'condition': '', 'note': '', 'photo': '', 'Date Created': '', 'Latitude': '', 'Longitude': '', 'Northing': '', 'Easting': '', 'Elevation': '', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', 'Id': 'TextEdit', 'type': 'TextEdit', 'condition': 'TextEdit', 'note': 'TextEdit', 'photo': 'ExternalResource', 'Date Created': 'DateTime', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Northing': 'TextEdit', 'Easting': 'TextEdit', 'Elevation': 'TextEdit', });
lyr_Pothole_3.set('fieldImages', {'fid': '', 'id': '', 'type': '', 'condition': '', 'size_desc': '', 'note': '', 'photo': '', 'Date Created': '', 'Latitude': '', 'Longitude': '', 'Northing': '', 'Easting': '', 'Elevation': '', });
lyr__4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'type': 'TextEdit', 'condition': 'TextEdit', 'size_desc': 'TextEdit', 'note': 'TextEdit', 'photo': 'ExternalResource', 'Date Created': 'DateTime', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Northing': 'TextEdit', 'Easting': 'TextEdit', 'Elevation': 'TextEdit', });
lyr_Speed_bump_5.set('fieldImages', {'fid': '', 'id': '', 'type': '', 'condition': '', 'size_desc': '', 'note': '', 'photo': '', 'Date Created': '', 'Latitude': '', 'Longitude': '', 'Northing': '', 'Easting': '', 'Elevation': '', });
lyr__6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'type': 'TextEdit', 'condition': 'TextEdit', 'size_desc': 'TextEdit', 'note': 'TextEdit', 'photo': 'ExternalResource', 'Date Created': 'DateTime', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Northing': 'TextEdit', 'Easting': 'TextEdit', 'Elevation': 'TextEdit', });
lyr_Bin_7.set('fieldImages', {'fid': '', 'id': '', 'type': '', 'bin_count': '', 'note': '', 'photo': '', 'Date Created': '', 'Latitude': '', 'Longitude': '', 'Northing': '', 'Easting': '', 'Elevation': '', });
lyr__8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'type': 'TextEdit', 'bin_count': 'Range', 'note': 'TextEdit', 'photo': 'ExternalResource', 'Date Created': 'DateTime', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Northing': 'TextEdit', 'Easting': 'TextEdit', 'Elevation': 'TextEdit', });
lyr_Lighting_pole_1.set('fieldLabels', {'fid': 'no label', 'Id': 'no label', 'type': 'no label', 'condition': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'Id': 'no label', 'type': 'no label', 'condition': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr_Pothole_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'condition': 'no label', 'size_desc': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr__4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'condition': 'no label', 'size_desc': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr_Speed_bump_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'condition': 'no label', 'size_desc': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr__6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'condition': 'no label', 'size_desc': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr_Bin_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'bin_count': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr__8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'bin_count': 'no label', 'note': 'no label', 'photo': 'no label', 'Date Created': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Northing': 'no label', 'Easting': 'no label', 'Elevation': 'no label', });
lyr__8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
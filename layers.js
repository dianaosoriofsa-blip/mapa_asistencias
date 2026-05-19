var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.642000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Parajes_Formosa_1 = new ol.format.GeoJSON();
var features_Parajes_Formosa_1 = format_Parajes_Formosa_1.readFeatures(json_Parajes_Formosa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parajes_Formosa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parajes_Formosa_1.addFeatures(features_Parajes_Formosa_1);
var lyr_Parajes_Formosa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parajes_Formosa_1, 
                style: style_Parajes_Formosa_1,
                popuplayertitle: 'Parajes_Formosa',
                interactive: true,
                title: 'Parajes_Formosa'
            });
var format_Localidades_Formosa_2 = new ol.format.GeoJSON();
var features_Localidades_Formosa_2 = format_Localidades_Formosa_2.readFeatures(json_Localidades_Formosa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localidades_Formosa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localidades_Formosa_2.addFeatures(features_Localidades_Formosa_2);
var lyr_Localidades_Formosa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localidades_Formosa_2, 
                style: style_Localidades_Formosa_2,
                popuplayertitle: 'Localidades_Formosa',
                interactive: true,
                title: 'Localidades_Formosa'
            });
var format_Mapa_Formosa_3 = new ol.format.GeoJSON();
var features_Mapa_Formosa_3 = format_Mapa_Formosa_3.readFeatures(json_Mapa_Formosa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapa_Formosa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapa_Formosa_3.addFeatures(features_Mapa_Formosa_3);
var lyr_Mapa_Formosa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapa_Formosa_3, 
                style: style_Mapa_Formosa_3,
                popuplayertitle: 'Mapa_Formosa',
                interactive: true,
                title: '<img src="styles/legend/Mapa_Formosa_3.png" /> Mapa_Formosa'
            });
var format_CEIBO13GPSasistencias2025_4 = new ol.format.GeoJSON();
var features_CEIBO13GPSasistencias2025_4 = format_CEIBO13GPSasistencias2025_4.readFeatures(json_CEIBO13GPSasistencias2025_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CEIBO13GPSasistencias2025_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CEIBO13GPSasistencias2025_4.addFeatures(features_CEIBO13GPSasistencias2025_4);
cluster_CEIBO13GPSasistencias2025_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_CEIBO13GPSasistencias2025_4
});
var lyr_CEIBO13GPSasistencias2025_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_CEIBO13GPSasistencias2025_4, 
                style: style_CEIBO13GPSasistencias2025_4,
                popuplayertitle: 'CEIBO13 GPS asistencias 2025',
                interactive: true,
                title: 'CEIBO13 GPS asistencias 2025'
            });
var format_Ubicacin_CEDEVAS_5 = new ol.format.GeoJSON();
var features_Ubicacin_CEDEVAS_5 = format_Ubicacin_CEDEVAS_5.readFeatures(json_Ubicacin_CEDEVAS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ubicacin_CEDEVAS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ubicacin_CEDEVAS_5.addFeatures(features_Ubicacin_CEDEVAS_5);
cluster_Ubicacin_CEDEVAS_5 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Ubicacin_CEDEVAS_5
});
var lyr_Ubicacin_CEDEVAS_5 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Ubicacin_CEDEVAS_5, 
                style: style_Ubicacin_CEDEVAS_5,
                popuplayertitle: 'Ubicación_CEDEVAS',
                interactive: true,
                title: '<img src="styles/legend/Ubicacin_CEDEVAS_5.png" /> Ubicación_CEDEVAS'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Parajes_Formosa_1.setVisible(true);lyr_Localidades_Formosa_2.setVisible(true);lyr_Mapa_Formosa_3.setVisible(true);lyr_CEIBO13GPSasistencias2025_4.setVisible(true);lyr_Ubicacin_CEDEVAS_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Parajes_Formosa_1,lyr_Localidades_Formosa_2,lyr_Mapa_Formosa_3,lyr_CEIBO13GPSasistencias2025_4,lyr_Ubicacin_CEDEVAS_5];
lyr_Parajes_Formosa_1.set('fieldAliases', {'gid': 'gid', 'cod_pcia': 'cod_pcia', 'nom_pcia': 'nom_pcia', 'cod_depto': 'cod_depto', 'nom_depto': 'nom_depto', 'cod_ase': 'cod_ase', 'fna': 'fna', 'tipo_asent': 'tipo_asent', 'cod_aglo': 'cod_aglo', 'nom_aglo': 'nom_aglo', 'cod_agl': 'cod_agl', 'nom_agl': 'nom_agl', 'lat_gd': 'lat_gd', 'long_gd': 'long_gd', 'lat_gs': 'lat_gs', 'long_gs': 'long_gs', 'fdc': 'fdc', });
lyr_Localidades_Formosa_2.set('fieldAliases', {'gid': 'gid', 'cod_pcia': 'cod_pcia', 'nom_pcia': 'nom_pcia', 'cod_depto': 'cod_depto', 'nom_depto': 'nom_depto', 'cod_ase': 'cod_ase', 'fna': 'fna', 'tipo_asent': 'tipo_asent', 'cod_aglo': 'cod_aglo', 'nom_aglo': 'nom_aglo', 'cod_agl': 'cod_agl', 'nom_agl': 'nom_agl', 'lat_gd': 'lat_gd', 'long_gd': 'long_gd', 'lat_gs': 'lat_gs', 'long_gs': 'long_gs', 'fdc': 'fdc', });
lyr_Mapa_Formosa_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ENTIDAD': 'ENTIDAD', 'Objeto': 'Objeto', 'FNA': 'FNA', 'GNA': 'GNA', 'NAM': 'NAM', 'SAG': 'SAG', 'FDC': 'FDC', 'IN1': 'IN1', });
lyr_CEIBO13GPSasistencias2025_4.set('fieldAliases', {'Año': 'Año', 'Fecha': 'Fecha', 'Asistencia': 'Asistencia', 'Cantidad': 'Cantidad', 'Detalle': 'Detalle', 'Productor': 'Productor', 'Paraje': 'Paraje', 'Localidad': 'Localidad', 'Dpto': 'Dpto', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', });
lyr_Ubicacin_CEDEVAS_5.set('fieldAliases', {'id': 'id', 'CEDEVA': 'CEDEVA', 'LAT (Y)': 'LAT (Y)', 'LONG (X)': 'LONG (X)', });
lyr_Parajes_Formosa_1.set('fieldImages', {'gid': 'TextEdit', 'cod_pcia': 'TextEdit', 'nom_pcia': 'TextEdit', 'cod_depto': 'TextEdit', 'nom_depto': 'TextEdit', 'cod_ase': 'TextEdit', 'fna': 'TextEdit', 'tipo_asent': 'TextEdit', 'cod_aglo': 'TextEdit', 'nom_aglo': 'TextEdit', 'cod_agl': 'TextEdit', 'nom_agl': 'TextEdit', 'lat_gd': 'TextEdit', 'long_gd': 'TextEdit', 'lat_gs': 'TextEdit', 'long_gs': 'TextEdit', 'fdc': 'TextEdit', });
lyr_Localidades_Formosa_2.set('fieldImages', {'gid': 'TextEdit', 'cod_pcia': 'TextEdit', 'nom_pcia': 'TextEdit', 'cod_depto': 'TextEdit', 'nom_depto': 'TextEdit', 'cod_ase': 'TextEdit', 'fna': 'TextEdit', 'tipo_asent': 'TextEdit', 'cod_aglo': 'TextEdit', 'nom_aglo': 'TextEdit', 'cod_agl': 'TextEdit', 'nom_agl': 'TextEdit', 'lat_gd': 'TextEdit', 'long_gd': 'TextEdit', 'lat_gs': 'TextEdit', 'long_gs': 'TextEdit', 'fdc': 'TextEdit', });
lyr_Mapa_Formosa_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'ENTIDAD': 'TextEdit', 'Objeto': 'TextEdit', 'FNA': 'TextEdit', 'GNA': 'TextEdit', 'NAM': 'TextEdit', 'SAG': 'TextEdit', 'FDC': 'TextEdit', 'IN1': 'TextEdit', });
lyr_CEIBO13GPSasistencias2025_4.set('fieldImages', {'Año': 'Range', 'Fecha': 'TextEdit', 'Asistencia': 'TextEdit', 'Cantidad': 'Range', 'Detalle': 'TextEdit', 'Productor': 'TextEdit', 'Paraje': 'TextEdit', 'Localidad': 'TextEdit', 'Dpto': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', 'field_14': 'TextEdit', 'field_15': 'TextEdit', 'field_16': 'TextEdit', 'field_17': 'TextEdit', 'field_18': 'TextEdit', 'field_19': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', });
lyr_Ubicacin_CEDEVAS_5.set('fieldImages', {'id': 'Range', 'CEDEVA': 'TextEdit', 'LAT (Y)': 'TextEdit', 'LONG (X)': 'TextEdit', });
lyr_Parajes_Formosa_1.set('fieldLabels', {'gid': 'no label', 'cod_pcia': 'no label', 'nom_pcia': 'no label', 'cod_depto': 'no label', 'nom_depto': 'no label', 'cod_ase': 'no label', 'fna': 'no label', 'tipo_asent': 'no label', 'cod_aglo': 'no label', 'nom_aglo': 'no label', 'cod_agl': 'no label', 'nom_agl': 'no label', 'lat_gd': 'no label', 'long_gd': 'no label', 'lat_gs': 'no label', 'long_gs': 'no label', 'fdc': 'no label', });
lyr_Localidades_Formosa_2.set('fieldLabels', {'gid': 'no label', 'cod_pcia': 'no label', 'nom_pcia': 'no label', 'cod_depto': 'no label', 'nom_depto': 'no label', 'cod_ase': 'no label', 'fna': 'no label', 'tipo_asent': 'no label', 'cod_aglo': 'no label', 'nom_aglo': 'no label', 'cod_agl': 'no label', 'nom_agl': 'no label', 'lat_gd': 'no label', 'long_gd': 'no label', 'lat_gs': 'no label', 'long_gs': 'no label', 'fdc': 'no label', });
lyr_Mapa_Formosa_3.set('fieldLabels', {'OBJECTID': 'no label', 'ENTIDAD': 'no label', 'Objeto': 'no label', 'FNA': 'no label', 'GNA': 'no label', 'NAM': 'no label', 'SAG': 'no label', 'FDC': 'no label', 'IN1': 'no label', });
lyr_CEIBO13GPSasistencias2025_4.set('fieldLabels', {'Año': 'no label', 'Fecha': 'no label', 'Asistencia': 'no label', 'Cantidad': 'no label', 'Detalle': 'no label', 'Productor': 'no label', 'Paraje': 'no label', 'Localidad': 'no label', 'Dpto': 'no label', 'Latitud': 'no label', 'Longitud': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', });
lyr_Ubicacin_CEDEVAS_5.set('fieldLabels', {'id': 'no label', 'CEDEVA': 'no label', 'LAT (Y)': 'no label', 'LONG (X)': 'no label', });
lyr_Ubicacin_CEDEVAS_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
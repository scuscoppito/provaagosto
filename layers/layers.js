var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_CasettaDAscensodallastradaperFonteCrovella_1 = new ol.format.GeoJSON();
var features_CasettaDAscensodallastradaperFonteCrovella_1 = format_CasettaDAscensodallastradaperFonteCrovella_1.readFeatures(json_CasettaDAscensodallastradaperFonteCrovella_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasettaDAscensodallastradaperFonteCrovella_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasettaDAscensodallastradaperFonteCrovella_1.addFeatures(features_CasettaDAscensodallastradaperFonteCrovella_1);
var lyr_CasettaDAscensodallastradaperFonteCrovella_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasettaDAscensodallastradaperFonteCrovella_1, 
                style: style_CasettaDAscensodallastradaperFonteCrovella_1,
                popuplayertitle: 'Casetta D\'Ascenso dalla strada per Fonte Crovella',
                interactive: true,
                title: '<img src="styles/legend/CasettaDAscensodallastradaperFonteCrovella_1.png" /> Casetta D\'Ascenso dalla strada per Fonte Crovella'
            });
var format_CimadiMonteSoffiaventodaSantaBrigida_2 = new ol.format.GeoJSON();
var features_CimadiMonteSoffiaventodaSantaBrigida_2 = format_CimadiMonteSoffiaventodaSantaBrigida_2.readFeatures(json_CimadiMonteSoffiaventodaSantaBrigida_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CimadiMonteSoffiaventodaSantaBrigida_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CimadiMonteSoffiaventodaSantaBrigida_2.addFeatures(features_CimadiMonteSoffiaventodaSantaBrigida_2);
var lyr_CimadiMonteSoffiaventodaSantaBrigida_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CimadiMonteSoffiaventodaSantaBrigida_2, 
                style: style_CimadiMonteSoffiaventodaSantaBrigida_2,
                popuplayertitle: 'Cima di Monte Soffiavento da Santa Brigida',
                interactive: true,
                title: '<img src="styles/legend/CimadiMonteSoffiaventodaSantaBrigida_2.png" /> Cima di Monte Soffiavento da Santa Brigida'
            });
var format_MonteSoffiaventodallaCava_3 = new ol.format.GeoJSON();
var features_MonteSoffiaventodallaCava_3 = format_MonteSoffiaventodallaCava_3.readFeatures(json_MonteSoffiaventodallaCava_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonteSoffiaventodallaCava_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonteSoffiaventodallaCava_3.addFeatures(features_MonteSoffiaventodallaCava_3);
var lyr_MonteSoffiaventodallaCava_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonteSoffiaventodallaCava_3, 
                style: style_MonteSoffiaventodallaCava_3,
                popuplayertitle: 'Monte Soffiavento dalla Cava',
                interactive: true,
                title: '<img src="styles/legend/MonteSoffiaventodallaCava_3.png" /> Monte Soffiavento dalla Cava'
            });
var format_CasettaDAscensodaFonteCrovella_4 = new ol.format.GeoJSON();
var features_CasettaDAscensodaFonteCrovella_4 = format_CasettaDAscensodaFonteCrovella_4.readFeatures(json_CasettaDAscensodaFonteCrovella_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasettaDAscensodaFonteCrovella_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasettaDAscensodaFonteCrovella_4.addFeatures(features_CasettaDAscensodaFonteCrovella_4);
var lyr_CasettaDAscensodaFonteCrovella_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasettaDAscensodaFonteCrovella_4, 
                style: style_CasettaDAscensodaFonteCrovella_4,
                popuplayertitle: 'Casetta D\'Ascenso da Fonte Crovella',
                interactive: true,
                title: '<img src="styles/legend/CasettaDAscensodaFonteCrovella_4.png" /> Casetta D\'Ascenso da Fonte Crovella'
            });
var format_GirodeimontiminoridiScoppitodaForcellette_5 = new ol.format.GeoJSON();
var features_GirodeimontiminoridiScoppitodaForcellette_5 = format_GirodeimontiminoridiScoppitodaForcellette_5.readFeatures(json_GirodeimontiminoridiScoppitodaForcellette_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GirodeimontiminoridiScoppitodaForcellette_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GirodeimontiminoridiScoppitodaForcellette_5.addFeatures(features_GirodeimontiminoridiScoppitodaForcellette_5);
var lyr_GirodeimontiminoridiScoppitodaForcellette_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GirodeimontiminoridiScoppitodaForcellette_5, 
                style: style_GirodeimontiminoridiScoppitodaForcellette_5,
                popuplayertitle: 'Giro dei monti minori di Scoppito da Forcellette',
                interactive: true,
                title: '<img src="styles/legend/GirodeimontiminoridiScoppitodaForcellette_5.png" /> Giro dei monti minori di Scoppito da Forcellette'
            });
var format_FaggiodellanottedarifugioAcquaCrovella_6 = new ol.format.GeoJSON();
var features_FaggiodellanottedarifugioAcquaCrovella_6 = format_FaggiodellanottedarifugioAcquaCrovella_6.readFeatures(json_FaggiodellanottedarifugioAcquaCrovella_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FaggiodellanottedarifugioAcquaCrovella_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FaggiodellanottedarifugioAcquaCrovella_6.addFeatures(features_FaggiodellanottedarifugioAcquaCrovella_6);
var lyr_FaggiodellanottedarifugioAcquaCrovella_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FaggiodellanottedarifugioAcquaCrovella_6, 
                style: style_FaggiodellanottedarifugioAcquaCrovella_6,
                popuplayertitle: 'Faggio della notte da rifugio Acqua Crovella',
                interactive: true,
                title: '<img src="styles/legend/FaggiodellanottedarifugioAcquaCrovella_6.png" /> Faggio della notte da rifugio Acqua Crovella'
            });
var format_LeTurridaSantaBrigida_7 = new ol.format.GeoJSON();
var features_LeTurridaSantaBrigida_7 = format_LeTurridaSantaBrigida_7.readFeatures(json_LeTurridaSantaBrigida_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeTurridaSantaBrigida_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeTurridaSantaBrigida_7.addFeatures(features_LeTurridaSantaBrigida_7);
var lyr_LeTurridaSantaBrigida_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeTurridaSantaBrigida_7, 
                style: style_LeTurridaSantaBrigida_7,
                popuplayertitle: 'Le Turri da Santa Brigida',
                interactive: true,
                title: '<img src="styles/legend/LeTurridaSantaBrigida_7.png" /> Le Turri da Santa Brigida'
            });
var format_MonteCalvodairipetitori_8 = new ol.format.GeoJSON();
var features_MonteCalvodairipetitori_8 = format_MonteCalvodairipetitori_8.readFeatures(json_MonteCalvodairipetitori_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonteCalvodairipetitori_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonteCalvodairipetitori_8.addFeatures(features_MonteCalvodairipetitori_8);
var lyr_MonteCalvodairipetitori_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonteCalvodairipetitori_8, 
                style: style_MonteCalvodairipetitori_8,
                popuplayertitle: 'Monte Calvo dai ripetitori',
                interactive: true,
                title: '<img src="styles/legend/MonteCalvodairipetitori_8.png" /> Monte Calvo dai ripetitori'
            });
var format_FonteCrovelladalleCave_9 = new ol.format.GeoJSON();
var features_FonteCrovelladalleCave_9 = format_FonteCrovelladalleCave_9.readFeatures(json_FonteCrovelladalleCave_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FonteCrovelladalleCave_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FonteCrovelladalleCave_9.addFeatures(features_FonteCrovelladalleCave_9);
var lyr_FonteCrovelladalleCave_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FonteCrovelladalleCave_9, 
                style: style_FonteCrovelladalleCave_9,
                popuplayertitle: 'Fonte Crovella dalle Cave',
                interactive: true,
                title: '<img src="styles/legend/FonteCrovelladalleCave_9.png" /> Fonte Crovella dalle Cave'
            });
var format_FonteCrovelladallasalitavicinoallacava_10 = new ol.format.GeoJSON();
var features_FonteCrovelladallasalitavicinoallacava_10 = format_FonteCrovelladallasalitavicinoallacava_10.readFeatures(json_FonteCrovelladallasalitavicinoallacava_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FonteCrovelladallasalitavicinoallacava_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FonteCrovelladallasalitavicinoallacava_10.addFeatures(features_FonteCrovelladallasalitavicinoallacava_10);
var lyr_FonteCrovelladallasalitavicinoallacava_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FonteCrovelladallasalitavicinoallacava_10, 
                style: style_FonteCrovelladallasalitavicinoallacava_10,
                popuplayertitle: 'Fonte Crovella dalla salita vicino alla cava',
                interactive: true,
                title: '<img src="styles/legend/FonteCrovelladallasalitavicinoallacava_10.png" /> Fonte Crovella dalla salita vicino alla cava'
            });
var format_MadonnadelConcone_11 = new ol.format.GeoJSON();
var features_MadonnadelConcone_11 = format_MadonnadelConcone_11.readFeatures(json_MadonnadelConcone_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MadonnadelConcone_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MadonnadelConcone_11.addFeatures(features_MadonnadelConcone_11);
var lyr_MadonnadelConcone_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MadonnadelConcone_11, 
                style: style_MadonnadelConcone_11,
                popuplayertitle: 'Madonna del Concone',
                interactive: true,
                title: '<img src="styles/legend/MadonnadelConcone_11.png" /> Madonna del Concone'
            });
var format_MonteCalvodaSelladiCorno_12 = new ol.format.GeoJSON();
var features_MonteCalvodaSelladiCorno_12 = format_MonteCalvodaSelladiCorno_12.readFeatures(json_MonteCalvodaSelladiCorno_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonteCalvodaSelladiCorno_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonteCalvodaSelladiCorno_12.addFeatures(features_MonteCalvodaSelladiCorno_12);
var lyr_MonteCalvodaSelladiCorno_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonteCalvodaSelladiCorno_12, 
                style: style_MonteCalvodaSelladiCorno_12,
                popuplayertitle: 'Monte Calvo da Sella di Corno',
                interactive: true,
                title: '<img src="styles/legend/MonteCalvodaSelladiCorno_12.png" /> Monte Calvo da Sella di Corno'
            });
var format_SantaBrigidadalserbatoio_13 = new ol.format.GeoJSON();
var features_SantaBrigidadalserbatoio_13 = format_SantaBrigidadalserbatoio_13.readFeatures(json_SantaBrigidadalserbatoio_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SantaBrigidadalserbatoio_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SantaBrigidadalserbatoio_13.addFeatures(features_SantaBrigidadalserbatoio_13);
var lyr_SantaBrigidadalserbatoio_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SantaBrigidadalserbatoio_13, 
                style: style_SantaBrigidadalserbatoio_13,
                popuplayertitle: 'Santa Brigida dal serbatoio',
                interactive: true,
                title: '<img src="styles/legend/SantaBrigidadalserbatoio_13.png" /> Santa Brigida dal serbatoio'
            });
var format_MonteCalvodaCesediPreturo_14 = new ol.format.GeoJSON();
var features_MonteCalvodaCesediPreturo_14 = format_MonteCalvodaCesediPreturo_14.readFeatures(json_MonteCalvodaCesediPreturo_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonteCalvodaCesediPreturo_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonteCalvodaCesediPreturo_14.addFeatures(features_MonteCalvodaCesediPreturo_14);
var lyr_MonteCalvodaCesediPreturo_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonteCalvodaCesediPreturo_14, 
                style: style_MonteCalvodaCesediPreturo_14,
                popuplayertitle: 'Monte Calvo da Cese di Preturo',
                interactive: true,
                title: '<img src="styles/legend/MonteCalvodaCesediPreturo_14.png" /> Monte Calvo da Cese di Preturo'
            });
var format_ColleIubberadaFonteCrovella_15 = new ol.format.GeoJSON();
var features_ColleIubberadaFonteCrovella_15 = format_ColleIubberadaFonteCrovella_15.readFeatures(json_ColleIubberadaFonteCrovella_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ColleIubberadaFonteCrovella_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ColleIubberadaFonteCrovella_15.addFeatures(features_ColleIubberadaFonteCrovella_15);
var lyr_ColleIubberadaFonteCrovella_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ColleIubberadaFonteCrovella_15, 
                style: style_ColleIubberadaFonteCrovella_15,
                popuplayertitle: 'Colle  Iubbera da Fonte Crovella',
                interactive: true,
                title: '<img src="styles/legend/ColleIubberadaFonteCrovella_15.png" /> Colle  Iubbera da Fonte Crovella'
            });
var format_CasettaDAscensodaSantaDorotea_16 = new ol.format.GeoJSON();
var features_CasettaDAscensodaSantaDorotea_16 = format_CasettaDAscensodaSantaDorotea_16.readFeatures(json_CasettaDAscensodaSantaDorotea_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasettaDAscensodaSantaDorotea_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasettaDAscensodaSantaDorotea_16.addFeatures(features_CasettaDAscensodaSantaDorotea_16);
var lyr_CasettaDAscensodaSantaDorotea_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasettaDAscensodaSantaDorotea_16, 
                style: style_CasettaDAscensodaSantaDorotea_16,
                popuplayertitle: 'Casetta D\'Ascenso da Santa Dorotea',
                interactive: true,
                title: '<img src="styles/legend/CasettaDAscensodaSantaDorotea_16.png" /> Casetta D\'Ascenso da Santa Dorotea'
            });
var format_CasettaDAscensodalleTurri_17 = new ol.format.GeoJSON();
var features_CasettaDAscensodalleTurri_17 = format_CasettaDAscensodalleTurri_17.readFeatures(json_CasettaDAscensodalleTurri_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasettaDAscensodalleTurri_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasettaDAscensodalleTurri_17.addFeatures(features_CasettaDAscensodalleTurri_17);
var lyr_CasettaDAscensodalleTurri_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasettaDAscensodalleTurri_17, 
                style: style_CasettaDAscensodalleTurri_17,
                popuplayertitle: 'Casetta D\'Ascenso dalle Turri',
                interactive: true,
                title: '<img src="styles/legend/CasettaDAscensodalleTurri_17.png" /> Casetta D\'Ascenso dalle Turri'
            });
var format_CasettaDAscensoeFontedellOrsodaSantaBrigida_18 = new ol.format.GeoJSON();
var features_CasettaDAscensoeFontedellOrsodaSantaBrigida_18 = format_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.readFeatures(json_CasettaDAscensoeFontedellOrsodaSantaBrigida_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasettaDAscensoeFontedellOrsodaSantaBrigida_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.addFeatures(features_CasettaDAscensoeFontedellOrsodaSantaBrigida_18);
var lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasettaDAscensoeFontedellOrsodaSantaBrigida_18, 
                style: style_CasettaDAscensoeFontedellOrsodaSantaBrigida_18,
                popuplayertitle: 'Casetta D\'Ascenso e Fonte dell\'Orso da Santa Brigida',
                interactive: true,
                title: '<img src="styles/legend/CasettaDAscensoeFontedellOrsodaSantaBrigida_18.png" /> Casetta D\'Ascenso e Fonte dell\'Orso da Santa Brigida'
            });
var format_RifugioMonteCalvoeJiPuzzidalripetitore_19 = new ol.format.GeoJSON();
var features_RifugioMonteCalvoeJiPuzzidalripetitore_19 = format_RifugioMonteCalvoeJiPuzzidalripetitore_19.readFeatures(json_RifugioMonteCalvoeJiPuzzidalripetitore_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RifugioMonteCalvoeJiPuzzidalripetitore_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RifugioMonteCalvoeJiPuzzidalripetitore_19.addFeatures(features_RifugioMonteCalvoeJiPuzzidalripetitore_19);
var lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RifugioMonteCalvoeJiPuzzidalripetitore_19, 
                style: style_RifugioMonteCalvoeJiPuzzidalripetitore_19,
                popuplayertitle: 'Rifugio Monte Calvo e Ji Puzzi dal ripetitore',
                interactive: true,
                title: '<img src="styles/legend/RifugioMonteCalvoeJiPuzzidalripetitore_19.png" /> Rifugio Monte Calvo e Ji Puzzi dal ripetitore'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_CasettaDAscensodallastradaperFonteCrovella_1.setVisible(true);lyr_CimadiMonteSoffiaventodaSantaBrigida_2.setVisible(true);lyr_MonteSoffiaventodallaCava_3.setVisible(true);lyr_CasettaDAscensodaFonteCrovella_4.setVisible(true);lyr_GirodeimontiminoridiScoppitodaForcellette_5.setVisible(true);lyr_FaggiodellanottedarifugioAcquaCrovella_6.setVisible(true);lyr_LeTurridaSantaBrigida_7.setVisible(true);lyr_MonteCalvodairipetitori_8.setVisible(true);lyr_FonteCrovelladalleCave_9.setVisible(true);lyr_FonteCrovelladallasalitavicinoallacava_10.setVisible(true);lyr_MadonnadelConcone_11.setVisible(true);lyr_MonteCalvodaSelladiCorno_12.setVisible(true);lyr_SantaBrigidadalserbatoio_13.setVisible(true);lyr_MonteCalvodaCesediPreturo_14.setVisible(true);lyr_ColleIubberadaFonteCrovella_15.setVisible(true);lyr_CasettaDAscensodaSantaDorotea_16.setVisible(true);lyr_CasettaDAscensodalleTurri_17.setVisible(true);lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.setVisible(true);lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_CasettaDAscensodallastradaperFonteCrovella_1,lyr_CimadiMonteSoffiaventodaSantaBrigida_2,lyr_MonteSoffiaventodallaCava_3,lyr_CasettaDAscensodaFonteCrovella_4,lyr_GirodeimontiminoridiScoppitodaForcellette_5,lyr_FaggiodellanottedarifugioAcquaCrovella_6,lyr_LeTurridaSantaBrigida_7,lyr_MonteCalvodairipetitori_8,lyr_FonteCrovelladalleCave_9,lyr_FonteCrovelladallasalitavicinoallacava_10,lyr_MadonnadelConcone_11,lyr_MonteCalvodaSelladiCorno_12,lyr_SantaBrigidadalserbatoio_13,lyr_MonteCalvodaCesediPreturo_14,lyr_ColleIubberadaFonteCrovella_15,lyr_CasettaDAscensodaSantaDorotea_16,lyr_CasettaDAscensodalleTurri_17,lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18,lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19];
lyr_CasettaDAscensodallastradaperFonteCrovella_1.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CimadiMonteSoffiaventodaSantaBrigida_2.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_MonteSoffiaventodallaCava_3.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CasettaDAscensodaFonteCrovella_4.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_GirodeimontiminoridiScoppitodaForcellette_5.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_FaggiodellanottedarifugioAcquaCrovella_6.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_LeTurridaSantaBrigida_7.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_MonteCalvodairipetitori_8.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_FonteCrovelladalleCave_9.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_FonteCrovelladallasalitavicinoallacava_10.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_MadonnadelConcone_11.set('fieldAliases', {'desc': 'desc', 'src': 'src', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', 'nome': 'nome', });
lyr_MonteCalvodaSelladiCorno_12.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_SantaBrigidadalserbatoio_13.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_MonteCalvodaCesediPreturo_14.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_ColleIubberadaFonteCrovella_15.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CasettaDAscensodaSantaDorotea_16.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CasettaDAscensodalleTurri_17.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19.set('fieldAliases', {'link1_href': 'link1_href', 'nome': 'nome', '📕PDF': '📕PDF', '🪧STRAVA': '🪧STRAVA', });
lyr_CasettaDAscensodallastradaperFonteCrovella_1.set('fieldImages', {'link1_href': 'TextEdit', 'nome': 'TextEdit', '📕PDF': 'TextEdit', '🪧STRAVA': 'TextEdit', });
lyr_CimadiMonteSoffiaventodaSantaBrigida_2.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_MonteSoffiaventodallaCava_3.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_CasettaDAscensodaFonteCrovella_4.set('fieldImages', {'link1_href': 'TextEdit', 'nome': 'TextEdit', '📕PDF': 'TextEdit', '🪧STRAVA': 'TextEdit', });
lyr_GirodeimontiminoridiScoppitodaForcellette_5.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_FaggiodellanottedarifugioAcquaCrovella_6.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_LeTurridaSantaBrigida_7.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_MonteCalvodairipetitori_8.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_FonteCrovelladalleCave_9.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_FonteCrovelladallasalitavicinoallacava_10.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_MadonnadelConcone_11.set('fieldImages', {'desc': 'TextEdit', 'src': 'TextEdit', '📕PDF': '', '🪧STRAVA': '', 'nome': '', });
lyr_MonteCalvodaSelladiCorno_12.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_SantaBrigidadalserbatoio_13.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_MonteCalvodaCesediPreturo_14.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_ColleIubberadaFonteCrovella_15.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_CasettaDAscensodaSantaDorotea_16.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_CasettaDAscensodalleTurri_17.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19.set('fieldImages', {'link1_href': 'TextEdit', 'nome': '', '📕PDF': '', '🪧STRAVA': '', });
lyr_CasettaDAscensodallastradaperFonteCrovella_1.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_CimadiMonteSoffiaventodaSantaBrigida_2.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_MonteSoffiaventodallaCava_3.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - always visible', '🪧STRAVA': 'inline label - visible with data', });
lyr_CasettaDAscensodaFonteCrovella_4.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_GirodeimontiminoridiScoppitodaForcellette_5.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_FaggiodellanottedarifugioAcquaCrovella_6.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_LeTurridaSantaBrigida_7.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_MonteCalvodairipetitori_8.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_FonteCrovelladalleCave_9.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_FonteCrovelladallasalitavicinoallacava_10.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_MadonnadelConcone_11.set('fieldLabels', {'desc': 'no label', 'src': 'no label', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', 'nome': 'hidden field', });
lyr_MonteCalvodaSelladiCorno_12.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_SantaBrigidadalserbatoio_13.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_MonteCalvodaCesediPreturo_14.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_ColleIubberadaFonteCrovella_15.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_CasettaDAscensodaSantaDorotea_16.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_CasettaDAscensodalleTurri_17.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_CasettaDAscensoeFontedellOrsodaSantaBrigida_18.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19.set('fieldLabels', {'link1_href': 'no label', 'nome': 'hidden field', '📕PDF': 'inline label - visible with data', '🪧STRAVA': 'inline label - visible with data', });
lyr_RifugioMonteCalvoeJiPuzzidalripetitore_19.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
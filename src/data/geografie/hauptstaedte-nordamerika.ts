// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteNordamerika: Collection = {
  id: 'hauptstaedte-nordamerika',
  sector: 'geografie',
  title: 'Hauptstädte Nordamerikas',
  source:
    'https://query.wikidata.org/#%23%20Wissens-App%3A%20Hauptst%C3%A4dte%0ASELECT%20%3Fcountry%20%3Fiso%20%3FcountryLabel%20%3FisCountry%20%3Fcontinent%20%3Fcapital%20%3FcapitalLabel%20%3Fcoord%20WHERE%20%7B%0A%20%20%3Fcountry%20wdt%3AP297%20%3Fiso.%0A%20%20FILTER%20NOT%20EXISTS%20%7B%20%3Fcountry%20wdt%3AP576%20%3Fdissolved.%20%7D%0A%20%20BIND(EXISTS%20%7B%0A%20%20%20%20%3Fcountry%20wdt%3AP31%20%3Ftype.%0A%20%20%20%20FILTER(%3Ftype%20IN%20(wd%3AQ6256%2C%20wd%3AQ3624078))%0A%20%20%7D%20AS%20%3FisCountry)%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20wdt%3AP30%20%3Fcontinent.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20rdfs%3Alabel%20%3FcountryDe.%20FILTER(LANG(%3FcountryDe)%20%3D%20%22de%22)%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20rdfs%3Alabel%20%3FcountryMul.%20FILTER(LANG(%3FcountryMul)%20%3D%20%22mul%22)%20%7D%0A%20%20BIND(COALESCE(%3FcountryDe%2C%20%3FcountryMul)%20AS%20%3FcountryLabel)%0A%20%20OPTIONAL%20%7B%0A%20%20%20%20%3Fcountry%20wdt%3AP36%20%3Fcapital.%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20rdfs%3Alabel%20%3FcapitalDe.%20FILTER(LANG(%3FcapitalDe)%20%3D%20%22de%22)%20%7D%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20rdfs%3Alabel%20%3FcapitalMul.%20FILTER(LANG(%3FcapitalMul)%20%3D%20%22mul%22)%20%7D%0A%20%20%20%20BIND(COALESCE(%3FcapitalDe%2C%20%3FcapitalMul)%20AS%20%3FcapitalLabel)%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20wdt%3AP625%20%3Fcoord.%20%7D%0A%20%20%7D%0A%7D%0AORDER%20BY%20%3Fiso',
  fieldLabels: { name: 'Land', capital: 'Hauptstadt' },
  questions: [
    {
      id: 'capital',
      label: 'Wie heisst die Hauptstadt?',
      promptField: 'name',
      answerField: 'capital',
    },
    {
      id: 'country',
      label: 'Von welchem Land ist das die Hauptstadt?',
      promptField: 'capital',
      answerField: 'name',
    },
  ],
  map: {
    id: 'nordamerika',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AG', fields: { name: 'Antigua und Barbuda', capital: 'St. John\'s' }, points: [{ name: 'St. John\'s', lonLat: [-61.8447, 17.1211] }] }, // Q781
    { id: 'AW', fields: { name: 'Aruba', capital: 'Oranjestad' }, points: [{ name: 'Oranjestad', lonLat: [-70.0358, 12.5186] }] }, // Q21203
    { id: 'BS', fields: { name: 'Bahamas', capital: 'Nassau' }, points: [{ name: 'Nassau', lonLat: [-77.3386, 25.0781] }] }, // Q778
    { id: 'BB', fields: { name: 'Barbados', capital: 'Bridgetown' }, points: [{ name: 'Bridgetown', lonLat: [-59.6167, 13.0975] }] }, // Q244
    { id: 'BZ', fields: { name: 'Belize', capital: 'Belmopan' }, points: [{ name: 'Belmopan', lonLat: [-88.7675, 17.25] }] }, // Q242
    { id: 'CR', fields: { name: 'Costa Rica', capital: 'San José' }, points: [{ name: 'San José', lonLat: [-84.0796, 9.9327] }] }, // Q800
    { id: 'CW', fields: { name: 'Curaçao', capital: 'Willemstad' }, points: [{ name: 'Willemstad', lonLat: [-68.935, 12.108] }] }, // Q25279
    { id: 'DM', fields: { name: 'Dominica', capital: 'Roseau' }, points: [{ name: 'Roseau', lonLat: [-61.3833, 15.3] }] }, // Q784
    { id: 'DO', fields: { name: 'Dominikanische Republik', capital: 'Santo Domingo' }, points: [{ name: 'Santo Domingo', lonLat: [-69.9361, 18.4625] }] }, // Q786
    { id: 'SV', fields: { name: 'El Salvador', capital: 'San Salvador' }, points: [{ name: 'San Salvador', lonLat: [-89.1912, 13.6976] }] }, // Q792
    { id: 'GD', fields: { name: 'Grenada', capital: 'St. George’s' }, points: [{ name: 'St. George’s', lonLat: [-61.7531, 12.0525] }] }, // Q769
    { id: 'GT', fields: { name: 'Guatemala', capital: 'Guatemala-Stadt' }, points: [{ name: 'Guatemala-Stadt', lonLat: [-90.5133, 14.6417] }] }, // Q774
    { id: 'HT', fields: { name: 'Haiti', capital: 'Port-au-Prince' }, points: [{ name: 'Port-au-Prince', lonLat: [-72.3403, 18.5469] }] }, // Q790
    { id: 'HN', fields: { name: 'Honduras', capital: 'Tegucigalpa' }, points: [{ name: 'Tegucigalpa', lonLat: [-87.2047, 14.1058] }] }, // Q783
    { id: 'JM', fields: { name: 'Jamaika', capital: 'Kingston' }, points: [{ name: 'Kingston', lonLat: [-76.7931, 17.9714] }] }, // Q766
    { id: 'CA', fields: { name: 'Kanada', capital: 'Ottawa' }, points: [{ name: 'Ottawa', lonLat: [-75.695, 45.4247] }] }, // Q16
    { id: 'CU', fields: { name: 'Kuba', capital: 'Havanna' }, points: [{ name: 'Havanna', lonLat: [-82.3589, 23.1367] }] }, // Q241
    { id: 'MX', fields: { name: 'Mexiko', capital: 'Mexiko-Stadt' }, points: [{ name: 'Mexiko-Stadt', lonLat: [-99.1359, 19.3538] }] }, // Q96
    { id: 'NI', fields: { name: 'Nicaragua', capital: 'Managua' }, points: [{ name: 'Managua', lonLat: [-86.2737, 12.1547] }] }, // Q811
    { id: 'PA', fields: { name: 'Panama', capital: 'Panama-Stadt' }, points: [{ name: 'Panama-Stadt', lonLat: [-79.5347, 8.9711] }] }, // Q804
    { id: 'SX', fields: { name: 'Sint Maarten', capital: 'Philipsburg' }, points: [{ name: 'Philipsburg', lonLat: [-63.0433, 18.0242] }] }, // Q26273
    { id: 'KN', fields: { name: 'St. Kitts und Nevis', capital: 'Basseterre' }, points: [{ name: 'Basseterre', lonLat: [-62.7342, 17.2983] }] }, // Q763
    { id: 'LC', fields: { name: 'St. Lucia', capital: 'Castries' }, points: [{ name: 'Castries', lonLat: [-60.9894, 14.0108] }] }, // Q760
    { id: 'VC', fields: { name: 'St. Vincent und die Grenadinen', capital: 'Kingstown' }, points: [{ name: 'Kingstown', lonLat: [-61.2274, 13.1553] }] }, // Q757
    { id: 'TT', fields: { name: 'Trinidad und Tobago', capital: 'Port of Spain' }, points: [{ name: 'Port of Spain', lonLat: [-61.5167, 10.6667] }] }, // Q754
    { id: 'US', fields: { name: 'Vereinigte Staaten', capital: 'Washington, D.C.' }, points: [{ name: 'Washington, D.C.', lonLat: [-77.0367, 38.895] }] }, // Q30
  ],
}

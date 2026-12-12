// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteNordamerika: Collection = {
  id: 'hauptstaedte-nordamerika',
  sector: 'geografie',
  title: 'Hauptstädte Nordamerikas',
  source:
    'https://query.wikidata.org/#%23%20Wissens-App%3A%20Hauptst%C3%A4dte%0ASELECT%20%3Fcountry%20%3Fiso%20%3FcountryLabel%20%3FisCountry%20%3Fcontinent%20%3Fcapital%20%3FcapitalLabel%20WHERE%20%7B%0A%20%20%3Fcountry%20wdt%3AP297%20%3Fiso.%0A%20%20FILTER%20NOT%20EXISTS%20%7B%20%3Fcountry%20wdt%3AP576%20%3Fdissolved.%20%7D%0A%20%20BIND(EXISTS%20%7B%0A%20%20%20%20%3Fcountry%20wdt%3AP31%20%3Ftype.%0A%20%20%20%20FILTER(%3Ftype%20IN%20(wd%3AQ6256%2C%20wd%3AQ3624078))%0A%20%20%7D%20AS%20%3FisCountry)%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20wdt%3AP30%20%3Fcontinent.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20rdfs%3Alabel%20%3FcountryDe.%20FILTER(LANG(%3FcountryDe)%20%3D%20%22de%22)%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcountry%20rdfs%3Alabel%20%3FcountryMul.%20FILTER(LANG(%3FcountryMul)%20%3D%20%22mul%22)%20%7D%0A%20%20BIND(COALESCE(%3FcountryDe%2C%20%3FcountryMul)%20AS%20%3FcountryLabel)%0A%20%20OPTIONAL%20%7B%0A%20%20%20%20%3Fcountry%20wdt%3AP36%20%3Fcapital.%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20rdfs%3Alabel%20%3FcapitalDe.%20FILTER(LANG(%3FcapitalDe)%20%3D%20%22de%22)%20%7D%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20rdfs%3Alabel%20%3FcapitalMul.%20FILTER(LANG(%3FcapitalMul)%20%3D%20%22mul%22)%20%7D%0A%20%20%20%20BIND(COALESCE(%3FcapitalDe%2C%20%3FcapitalMul)%20AS%20%3FcapitalLabel)%0A%20%20%7D%0A%7D%0AORDER%20BY%20%3Fiso',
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
    ],
  },
  items: [
    { id: 'AG', fields: { name: 'Antigua und Barbuda', capital: 'St. John\'s' } }, // Q781
    { id: 'AW', fields: { name: 'Aruba', capital: 'Oranjestad' } }, // Q21203
    { id: 'BS', fields: { name: 'Bahamas', capital: 'Nassau' } }, // Q778
    { id: 'BB', fields: { name: 'Barbados', capital: 'Bridgetown' } }, // Q244
    { id: 'BZ', fields: { name: 'Belize', capital: 'Belmopan' } }, // Q242
    { id: 'CR', fields: { name: 'Costa Rica', capital: 'San José' } }, // Q800
    { id: 'CW', fields: { name: 'Curaçao', capital: 'Willemstad' } }, // Q25279
    { id: 'DM', fields: { name: 'Dominica', capital: 'Roseau' } }, // Q784
    { id: 'DO', fields: { name: 'Dominikanische Republik', capital: 'Santo Domingo' } }, // Q786
    { id: 'SV', fields: { name: 'El Salvador', capital: 'San Salvador' } }, // Q792
    { id: 'GD', fields: { name: 'Grenada', capital: 'St. George’s' } }, // Q769
    { id: 'GT', fields: { name: 'Guatemala', capital: 'Guatemala-Stadt' } }, // Q774
    { id: 'HT', fields: { name: 'Haiti', capital: 'Port-au-Prince' } }, // Q790
    { id: 'HN', fields: { name: 'Honduras', capital: 'Tegucigalpa' } }, // Q783
    { id: 'JM', fields: { name: 'Jamaika', capital: 'Kingston' } }, // Q766
    { id: 'CA', fields: { name: 'Kanada', capital: 'Ottawa' } }, // Q16
    { id: 'CU', fields: { name: 'Kuba', capital: 'Havanna' } }, // Q241
    { id: 'MX', fields: { name: 'Mexiko', capital: 'Mexiko-Stadt' } }, // Q96
    { id: 'NI', fields: { name: 'Nicaragua', capital: 'Managua' } }, // Q811
    { id: 'PA', fields: { name: 'Panama', capital: 'Panama-Stadt' } }, // Q804
    { id: 'SX', fields: { name: 'Sint Maarten', capital: 'Philipsburg' } }, // Q26273
    { id: 'KN', fields: { name: 'St. Kitts und Nevis', capital: 'Basseterre' } }, // Q763
    { id: 'LC', fields: { name: 'St. Lucia', capital: 'Castries' } }, // Q760
    { id: 'VC', fields: { name: 'St. Vincent und die Grenadinen', capital: 'Kingstown' } }, // Q757
    { id: 'TT', fields: { name: 'Trinidad und Tobago', capital: 'Port of Spain' } }, // Q754
    { id: 'US', fields: { name: 'Vereinigte Staaten', capital: 'Washington, D.C.' } }, // Q30
  ],
}

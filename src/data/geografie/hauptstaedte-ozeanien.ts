// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteOzeanien: Collection = {
  id: 'hauptstaedte-ozeanien',
  sector: 'geografie',
  title: 'Hauptstädte Ozeaniens',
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
    id: 'ozeanien',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
    { id: 'AU', fields: { name: 'Australien', capital: 'Canberra' } }, // Q408
    { id: 'CK', fields: { name: 'Cookinseln', capital: 'Avarua' } }, // Q26988
    { id: 'FJ', fields: { name: 'Fidschi', capital: 'Suva' } }, // Q712
    { id: 'FM', fields: { name: 'Föderierte Staaten von Mikronesien', capital: 'Palikir' } }, // Q702
    { id: 'KI', fields: { name: 'Kiribati', capital: 'South Tarawa' } }, // Q710
    { id: 'MH', fields: { name: 'Marshallinseln', capital: 'Majuro' } }, // Q709
    { id: 'NR', fields: { name: 'Nauru', capital: 'Yaren' } }, // Q697
    { id: 'NZ', fields: { name: 'Neuseeland', capital: 'Wellington' } }, // Q664
    { id: 'NU', fields: { name: 'Niue', capital: 'Alofi' } }, // Q34020
    { id: 'PW', fields: { name: 'Palau', capital: 'Ngerulmud' } }, // Q695
    { id: 'PG', fields: { name: 'Papua-Neuguinea', capital: 'Port Moresby' } }, // Q691
    { id: 'SB', fields: { name: 'Salomonen', capital: 'Honiara' } }, // Q685
    { id: 'WS', fields: { name: 'Samoa', capital: 'Apia' } }, // Q683
    { id: 'TO', fields: { name: 'Tonga', capital: 'Nukuʻalofa' } }, // Q678
    { id: 'TV', fields: { name: 'Tuvalu', capital: 'Funafuti' } }, // Q672
    { id: 'VU', fields: { name: 'Vanuatu', capital: 'Port Vila' } }, // Q686
  ],
}

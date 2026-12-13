// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteOzeanien: Collection = {
  id: 'hauptstaedte-ozeanien',
  sector: 'geografie',
  title: 'Hauptstädte Ozeaniens',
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
    id: 'ozeanien',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AU', fields: { name: 'Australien', capital: 'Canberra' }, points: [{ name: 'Canberra', lonLat: [149.1269, -35.2931] }] }, // Q408
    { id: 'CK', fields: { name: 'Cookinseln', capital: 'Avarua' }, points: [{ name: 'Avarua', lonLat: [-159.771, -21.207] }] }, // Q26988
    { id: 'FJ', fields: { name: 'Fidschi', capital: 'Suva' }, points: [{ name: 'Suva', lonLat: [178.44, -18.1267] }] }, // Q712
    { id: 'FM', fields: { name: 'Föderierte Staaten von Mikronesien', capital: 'Palikir' }, points: [{ name: 'Palikir', lonLat: [158.185, 6.9178] }] }, // Q702
    { id: 'KI', fields: { name: 'Kiribati', capital: 'South Tarawa' }, points: [{ name: 'South Tarawa', lonLat: [172.9667, 1.3333] }] }, // Q710
    { id: 'MH', fields: { name: 'Marshallinseln', capital: 'Majuro' }, points: [{ name: 'Majuro', lonLat: [171.3802, 7.0918] }] }, // Q709
    { id: 'NR', fields: { name: 'Nauru', capital: 'Yaren' }, points: [{ name: 'Yaren', lonLat: [166.9209, -0.5477] }] }, // Q697
    { id: 'NZ', fields: { name: 'Neuseeland', capital: 'Wellington' }, points: [{ name: 'Wellington', lonLat: [174.7772, -41.2889] }] }, // Q664
    { id: 'NU', fields: { name: 'Niue', capital: 'Alofi' }, points: [{ name: 'Alofi', lonLat: [-169.921, -19.056] }] }, // Q34020
    { id: 'PW', fields: { name: 'Palau', capital: 'Ngerulmud' }, points: [{ name: 'Ngerulmud', lonLat: [134.6242, 7.5006] }] }, // Q695
    { id: 'PG', fields: { name: 'Papua-Neuguinea', capital: 'Port Moresby' }, points: [{ name: 'Port Moresby', lonLat: [147.1494, -9.4789] }] }, // Q691
    { id: 'SB', fields: { name: 'Salomonen', capital: 'Honiara' }, points: [{ name: 'Honiara', lonLat: [159.95, -9.4333] }] }, // Q685
    { id: 'WS', fields: { name: 'Samoa', capital: 'Apia' }, points: [{ name: 'Apia', lonLat: [-171.8333, -13.8333] }] }, // Q683
    { id: 'TO', fields: { name: 'Tonga', capital: 'Nukuʻalofa' }, points: [{ name: 'Nukuʻalofa', lonLat: [-175.2018, -21.1343] }] }, // Q678
    { id: 'TV', fields: { name: 'Tuvalu', capital: 'Funafuti' }, points: [{ name: 'Funafuti', lonLat: [179.1174, -8.5048] }] }, // Q672
    { id: 'VU', fields: { name: 'Vanuatu', capital: 'Port Vila' }, points: [{ name: 'Port Vila', lonLat: [168.3167, -17.7333] }] }, // Q686
  ],
}

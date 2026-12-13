// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteSuedamerika: Collection = {
  id: 'hauptstaedte-suedamerika',
  sector: 'geografie',
  title: 'Hauptstädte Südamerikas',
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
    id: 'suedamerika',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AR', fields: { name: 'Argentinien', capital: 'Buenos Aires' }, points: [{ name: 'Buenos Aires', lonLat: [-58.3819, -34.5997] }] }, // Q414
    { id: 'BO', fields: { name: 'Bolivien', capital: 'La Paz / Sucre' }, points: [{ name: 'La Paz', lonLat: [-68.1333, -16.4958] }, { name: 'Sucre', lonLat: [-65.26, -19.0475] }] }, // Q750
    { id: 'BR', fields: { name: 'Brasilien', capital: 'Brasília' }, points: [{ name: 'Brasília', lonLat: [-47.8828, -15.7939] }] }, // Q155
    { id: 'CL', fields: { name: 'Chile', capital: 'Santiago de Chile' }, points: [{ name: 'Santiago de Chile', lonLat: [-70.65, -33.4375] }] }, // Q298
    { id: 'EC', fields: { name: 'Ecuador', capital: 'Quito' }, points: [{ name: 'Quito', lonLat: [-78.5125, -0.22] }] }, // Q736
    { id: 'GY', fields: { name: 'Guyana', capital: 'Georgetown' }, points: [{ name: 'Georgetown', lonLat: [-58.1508, 6.8058] }] }, // Q734
    { id: 'CO', fields: { name: 'Kolumbien', capital: 'Bogotá' }, points: [{ name: 'Bogotá', lonLat: [-74.0817, 4.6097] }] }, // Q739
    { id: 'PY', fields: { name: 'Paraguay', capital: 'Asunción' }, points: [{ name: 'Asunción', lonLat: [-57.6344, -25.28] }] }, // Q733
    { id: 'PE', fields: { name: 'Peru', capital: 'Lima' }, points: [{ name: 'Lima', lonLat: [-77.0375, -12.06] }] }, // Q419
    { id: 'SR', fields: { name: 'Suriname', capital: 'Paramaribo' }, points: [{ name: 'Paramaribo', lonLat: [-55.1667, 5.8667] }] }, // Q730
    { id: 'UY', fields: { name: 'Uruguay', capital: 'Montevideo' }, points: [{ name: 'Montevideo', lonLat: [-56.1913, -34.9059] }] }, // Q77
    { id: 'VE', fields: { name: 'Venezuela', capital: 'Caracas' }, points: [{ name: 'Caracas', lonLat: [-66.9144, 10.5061] }] }, // Q717
  ],
}

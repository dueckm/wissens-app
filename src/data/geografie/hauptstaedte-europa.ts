// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteEuropa: Collection = {
  id: 'hauptstaedte-europa',
  sector: 'geografie',
  title: 'Hauptstädte Europas',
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
    id: 'europa',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AL', fields: { name: 'Albanien', capital: 'Tirana' }, points: [{ name: 'Tirana', lonLat: [19.8181, 41.3283] }] }, // Q222
    { id: 'AD', fields: { name: 'Andorra', capital: 'Andorra la Vella' }, points: [{ name: 'Andorra la Vella', lonLat: [1.5222, 42.5072] }] }, // Q228
    { id: 'BY', fields: { name: 'Belarus', capital: 'Minsk' }, points: [{ name: 'Minsk', lonLat: [27.5618, 53.9022] }] }, // Q184
    { id: 'BE', fields: { name: 'Belgien', capital: 'Brüssel' }, points: [{ name: 'Brüssel', lonLat: [4.3517, 50.8467] }] }, // Q31
    { id: 'BA', fields: { name: 'Bosnien und Herzegowina', capital: 'Sarajevo' }, points: [{ name: 'Sarajevo', lonLat: [18.4131, 43.8564] }] }, // Q225
    { id: 'BG', fields: { name: 'Bulgarien', capital: 'Sofia' }, points: [{ name: 'Sofia', lonLat: [23.3217, 42.6979] }] }, // Q219
    { id: 'DK', fields: { name: 'Dänemark', capital: 'Kopenhagen' }, points: [{ name: 'Kopenhagen', lonLat: [12.5689, 55.6761] }] }, // Q35
    { id: 'DE', fields: { name: 'Deutschland', capital: 'Berlin' }, points: [{ name: 'Berlin', lonLat: [13.3833, 52.5167] }] }, // Q183
    { id: 'EE', fields: { name: 'Estland', capital: 'Tallinn' }, points: [{ name: 'Tallinn', lonLat: [24.745, 59.4372] }] }, // Q191
    { id: 'FI', fields: { name: 'Finnland', capital: 'Helsinki' }, points: [{ name: 'Helsinki', lonLat: [24.9375, 60.1708] }] }, // Q33
    { id: 'FR', fields: { name: 'Frankreich', capital: 'Paris' }, points: [{ name: 'Paris', lonLat: [2.3522, 48.8567] }] }, // Q142
    { id: 'GE', fields: { name: 'Georgien', capital: 'Tiflis' }, points: [{ name: 'Tiflis', lonLat: [44.7925, 41.7225] }] }, // Q230
    { id: 'GR', fields: { name: 'Griechenland', capital: 'Athen' }, points: [{ name: 'Athen', lonLat: [23.7281, 37.9842] }] }, // Q41
    { id: 'IE', fields: { name: 'Irland', capital: 'Dublin' }, points: [{ name: 'Dublin', lonLat: [-6.2603, 53.3497] }] }, // Q27
    { id: 'IS', fields: { name: 'Island', capital: 'Reykjavík' }, points: [{ name: 'Reykjavík', lonLat: [-21.935, 64.1475] }] }, // Q189
    { id: 'IT', fields: { name: 'Italien', capital: 'Rom' }, points: [{ name: 'Rom', lonLat: [12.4828, 41.8931] }] }, // Q38
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' }, points: [{ name: 'Astana', lonLat: [71.4333, 51.1333] }] }, // Q232
    { id: 'XK', fields: { name: 'Kosovo', capital: 'Pristina' }, points: [{ name: 'Pristina', lonLat: [21.1667, 42.6667] }] }, // Q1246
    { id: 'HR', fields: { name: 'Kroatien', capital: 'Zagreb' }, points: [{ name: 'Zagreb', lonLat: [15.9772, 45.8131] }] }, // Q224
    { id: 'LV', fields: { name: 'Lettland', capital: 'Riga' }, points: [{ name: 'Riga', lonLat: [24.1069, 56.9475] }] }, // Q211
    { id: 'LI', fields: { name: 'Liechtenstein', capital: 'Vaduz' }, points: [{ name: 'Vaduz', lonLat: [9.5222, 47.1406] }] }, // Q347
    { id: 'LT', fields: { name: 'Litauen', capital: 'Vilnius' }, points: [{ name: 'Vilnius', lonLat: [25.28, 54.6872] }] }, // Q37
    { id: 'LU', fields: { name: 'Luxemburg', capital: 'Luxemburg' }, points: [{ name: 'Luxemburg', lonLat: [6.13, 49.6114] }] }, // Q32
    { id: 'MT', fields: { name: 'Malta', capital: 'Valletta' }, points: [{ name: 'Valletta', lonLat: [14.5125, 35.8978] }] }, // Q233
    { id: 'MD', fields: { name: 'Moldau', capital: 'Kischinau' }, points: [{ name: 'Kischinau', lonLat: [28.8353, 47.0228] }] }, // Q217
    { id: 'MC', fields: { name: 'Monaco', capital: 'Monaco' }, points: [{ name: 'Monaco', lonLat: [7.42, 43.7311] }] }, // Q235
    { id: 'ME', fields: { name: 'Montenegro', capital: 'Podgorica' }, points: [{ name: 'Podgorica', lonLat: [19.2628, 42.4414] }] }, // Q236
    { id: 'NL', fields: { name: 'Niederlande', capital: 'Amsterdam' }, points: [{ name: 'Amsterdam', lonLat: [4.8833, 52.3667] }] }, // Q55
    { id: 'MK', fields: { name: 'Nordmazedonien', capital: 'Skopje' }, points: [{ name: 'Skopje', lonLat: [21.4317, 41.9961] }] }, // Q221
    { id: 'NO', fields: { name: 'Norwegen', capital: 'Oslo' }, points: [{ name: 'Oslo', lonLat: [10.7389, 59.9133] }] }, // Q20
    { id: 'AT', fields: { name: 'Österreich', capital: 'Wien' }, points: [{ name: 'Wien', lonLat: [16.3725, 48.2083] }] }, // Q40
    { id: 'PL', fields: { name: 'Polen', capital: 'Warschau' }, points: [{ name: 'Warschau', lonLat: [21.0111, 52.23] }] }, // Q36
    { id: 'PT', fields: { name: 'Portugal', capital: 'Lissabon' }, points: [{ name: 'Lissabon', lonLat: [-9.139, 38.708] }] }, // Q45
    { id: 'RO', fields: { name: 'Rumänien', capital: 'Bukarest' }, points: [{ name: 'Bukarest', lonLat: [26.0978, 44.4134] }] }, // Q218
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' }, points: [{ name: 'Moskau', lonLat: [37.6175, 55.7506] }] }, // Q159
    { id: 'SM', fields: { name: 'San Marino', capital: 'San Marino' }, points: [{ name: 'San Marino', lonLat: [12.4485, 43.932] }] }, // Q238
    { id: 'SE', fields: { name: 'Schweden', capital: 'Stockholm' }, points: [{ name: 'Stockholm', lonLat: [18.0686, 59.3294] }] }, // Q34
    { id: 'CH', fields: { name: 'Schweiz', capital: 'Bern' }, points: [{ name: 'Bern', lonLat: [7.4474, 46.948] }] }, // Q39
    { id: 'RS', fields: { name: 'Serbien', capital: 'Belgrad' }, points: [{ name: 'Belgrad', lonLat: [20.4569, 44.8178] }] }, // Q403
    { id: 'SK', fields: { name: 'Slowakei', capital: 'Bratislava' }, points: [{ name: 'Bratislava', lonLat: [17.1093, 48.1517] }] }, // Q214
    { id: 'SI', fields: { name: 'Slowenien', capital: 'Ljubljana' }, points: [{ name: 'Ljubljana', lonLat: [14.5061, 46.0514] }] }, // Q215
    { id: 'ES', fields: { name: 'Spanien', capital: 'Madrid' }, points: [{ name: 'Madrid', lonLat: [-3.7033, 40.4169] }] }, // Q29
    { id: 'CZ', fields: { name: 'Tschechien', capital: 'Prag' }, points: [{ name: 'Prag', lonLat: [14.4214, 50.0875] }] }, // Q213
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' }, points: [{ name: 'Ankara', lonLat: [32.8387, 39.9358] }] }, // Q43
    { id: 'UA', fields: { name: 'Ukraine', capital: 'Kiew' }, points: [{ name: 'Kiew', lonLat: [30.5236, 50.45] }] }, // Q212
    { id: 'HU', fields: { name: 'Ungarn', capital: 'Budapest' }, points: [{ name: 'Budapest', lonLat: [19.0408, 47.4983] }] }, // Q28
    { id: 'VA', fields: { name: 'Vatikanstadt', capital: 'Vatikanstadt' }, points: [{ name: 'Vatikanstadt', lonLat: [12.453, 41.904] }] }, // Q237
    { id: 'GB', fields: { name: 'Vereinigtes Königreich', capital: 'London' }, points: [{ name: 'London', lonLat: [-0.1275, 51.5072] }] }, // Q145
    { id: 'CY', fields: { name: 'Zypern', capital: 'Nikosia' }, points: [{ name: 'Nikosia', lonLat: [33.365, 35.1725] }] }, // Q229
  ],
}

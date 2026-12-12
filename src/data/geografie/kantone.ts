// Automatisch erzeugt von scripts/import-kantone.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:kantone` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const kantone: Collection = {
  id: 'kantone',
  sector: 'geografie',
  title: 'Schweizer Kantone',
  source:
    'https://query.wikidata.org/#%23%20Wissens-App%3A%20Schweizer%20Kantone%0ASELECT%20%3Fcanton%20%3Fiso%20%3FcantonLabel%20%3Fcapital%20%3FcapitalLabel%20WHERE%20%7B%0A%20%20%3Fcanton%20wdt%3AP31%20wd%3AQ23058.%0A%20%20FILTER%20NOT%20EXISTS%20%7B%20%3Fcanton%20wdt%3AP576%20%3Fdissolved.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcanton%20wdt%3AP300%20%3Fiso.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fcanton%20rdfs%3Alabel%20%3FcantonLabel.%20FILTER(LANG(%3FcantonLabel)%20%3D%20%22de%22)%20%7D%0A%20%20OPTIONAL%20%7B%0A%20%20%20%20%3Fcanton%20wdt%3AP36%20%3Fcapital.%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcapital%20rdfs%3Alabel%20%3FcapitalLabel.%20FILTER(LANG(%3FcapitalLabel)%20%3D%20%22de%22)%20%7D%0A%20%20%7D%0A%7D%0AORDER%20BY%20%3Fiso',
  fieldLabels: { name: 'Kanton', capital: 'Hauptort', code: 'Kürzel' },
  questions: [
    { id: 'capital', label: 'Wie heisst der Hauptort?', promptField: 'name', answerField: 'capital' },
    { id: 'canton', label: 'Von welchem Kanton ist das der Hauptort?', promptField: 'capital', answerField: 'name' },
    { id: 'code-name', label: 'Welcher Kanton hat dieses Kürzel?', promptField: 'code', answerField: 'name' },
    { id: 'name-code', label: 'Wie lautet das Kürzel?', promptField: 'name', answerField: 'code' },
  ],
  map: {
    id: 'schweiz',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieser Kanton?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Kanton liegt dieser Hauptort?', promptField: 'capital' },
      { id: 'map-code', label: 'Welcher Kanton hat dieses Kürzel?', promptField: 'code' },
    ],
  },
  items: [
    { id: 'AG', fields: { name: 'Aargau', capital: 'Aarau', code: 'AG' } }, // Q11972
    { id: 'AR', fields: { name: 'Appenzell Ausserrhoden', capital: 'Herisau / Trogen', code: 'AR' } }, // Q12079
    { id: 'AI', fields: { name: 'Appenzell Innerrhoden', capital: 'Appenzell', code: 'AI' } }, // Q12094
    { id: 'BL', fields: { name: 'Basel-Landschaft', capital: 'Liestal', code: 'BL' } }, // Q12146
    { id: 'BS', fields: { name: 'Basel-Stadt', capital: 'Basel', code: 'BS' } }, // Q12172
    { id: 'BE', fields: { name: 'Bern', capital: 'Bern', code: 'BE' } }, // Q11911
    { id: 'FR', fields: { name: 'Freiburg', capital: 'Freiburg im Üechtland', code: 'FR' } }, // Q12640
    { id: 'GE', fields: { name: 'Genf', capital: 'Genf', code: 'GE' } }, // Q11917
    { id: 'GL', fields: { name: 'Glarus', capital: 'Glarus', code: 'GL' } }, // Q11922
    { id: 'GR', fields: { name: 'Graubünden', capital: 'Chur', code: 'GR' } }, // Q11925
    { id: 'JU', fields: { name: 'Jura', capital: 'Delsberg', code: 'JU' } }, // Q12755
    { id: 'LU', fields: { name: 'Luzern', capital: 'Luzern', code: 'LU' } }, // Q12121
    { id: 'NE', fields: { name: 'Neuenburg', capital: 'Neuenburg', code: 'NE' } }, // Q12738
    { id: 'NW', fields: { name: 'Nidwalden', capital: 'Stans', code: 'NW' } }, // Q12592
    { id: 'OW', fields: { name: 'Obwalden', capital: 'Sarnen', code: 'OW' } }, // Q12573
    { id: 'SH', fields: { name: 'Schaffhausen', capital: 'Schaffhausen', code: 'SH' } }, // Q12697
    { id: 'SZ', fields: { name: 'Schwyz', capital: 'Schwyz', code: 'SZ' } }, // Q12433
    { id: 'SO', fields: { name: 'Solothurn', capital: 'Solothurn', code: 'SO' } }, // Q11929
    { id: 'SG', fields: { name: 'St. Gallen', capital: 'St. Gallen', code: 'SG' } }, // Q12746
    { id: 'TI', fields: { name: 'Tessin', capital: 'Bellinzona', code: 'TI' } }, // Q12724
    { id: 'TG', fields: { name: 'Thurgau', capital: 'Frauenfeld', code: 'TG' } }, // Q12713
    { id: 'UR', fields: { name: 'Uri', capital: 'Altdorf', code: 'UR' } }, // Q12404
    { id: 'VD', fields: { name: 'Waadt', capital: 'Lausanne', code: 'VD' } }, // Q12771
    { id: 'VS', fields: { name: 'Wallis', capital: 'Sitten', code: 'VS' } }, // Q834
    { id: 'ZG', fields: { name: 'Zug', capital: 'Zug', code: 'ZG' } }, // Q11933
    { id: 'ZH', fields: { name: 'Zürich', capital: 'Zürich', code: 'ZH' } }, // Q11943
  ],
}

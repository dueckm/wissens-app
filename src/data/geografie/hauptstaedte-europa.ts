// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteEuropa: Collection = {
  id: 'hauptstaedte-europa',
  sector: 'geografie',
  title: 'Hauptstädte Europas',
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
    id: 'europa',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
    { id: 'AL', fields: { name: 'Albanien', capital: 'Tirana' } }, // Q222
    { id: 'AD', fields: { name: 'Andorra', capital: 'Andorra la Vella' } }, // Q228
    { id: 'BY', fields: { name: 'Belarus', capital: 'Minsk' } }, // Q184
    { id: 'BE', fields: { name: 'Belgien', capital: 'Brüssel' } }, // Q31
    { id: 'BA', fields: { name: 'Bosnien und Herzegowina', capital: 'Sarajevo' } }, // Q225
    { id: 'BG', fields: { name: 'Bulgarien', capital: 'Sofia' } }, // Q219
    { id: 'DK', fields: { name: 'Dänemark', capital: 'Kopenhagen' } }, // Q35
    { id: 'DE', fields: { name: 'Deutschland', capital: 'Berlin' } }, // Q183
    { id: 'EE', fields: { name: 'Estland', capital: 'Tallinn' } }, // Q191
    { id: 'FI', fields: { name: 'Finnland', capital: 'Helsinki' } }, // Q33
    { id: 'FR', fields: { name: 'Frankreich', capital: 'Paris' } }, // Q142
    { id: 'GE', fields: { name: 'Georgien', capital: 'Tiflis' } }, // Q230
    { id: 'GR', fields: { name: 'Griechenland', capital: 'Athen' } }, // Q41
    { id: 'IE', fields: { name: 'Irland', capital: 'Dublin' } }, // Q27
    { id: 'IS', fields: { name: 'Island', capital: 'Reykjavík' } }, // Q189
    { id: 'IT', fields: { name: 'Italien', capital: 'Rom' } }, // Q38
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' } }, // Q232
    { id: 'XK', fields: { name: 'Kosovo', capital: 'Pristina' } }, // Q1246
    { id: 'HR', fields: { name: 'Kroatien', capital: 'Zagreb' } }, // Q224
    { id: 'LV', fields: { name: 'Lettland', capital: 'Riga' } }, // Q211
    { id: 'LI', fields: { name: 'Liechtenstein', capital: 'Vaduz' } }, // Q347
    { id: 'LT', fields: { name: 'Litauen', capital: 'Vilnius' } }, // Q37
    { id: 'LU', fields: { name: 'Luxemburg', capital: 'Luxemburg' } }, // Q32
    { id: 'MT', fields: { name: 'Malta', capital: 'Valletta' } }, // Q233
    { id: 'MD', fields: { name: 'Moldau', capital: 'Kischinau' } }, // Q217
    { id: 'MC', fields: { name: 'Monaco', capital: 'Monaco' } }, // Q235
    { id: 'ME', fields: { name: 'Montenegro', capital: 'Podgorica' } }, // Q236
    { id: 'NL', fields: { name: 'Niederlande', capital: 'Amsterdam' } }, // Q55
    { id: 'MK', fields: { name: 'Nordmazedonien', capital: 'Skopje' } }, // Q221
    { id: 'NO', fields: { name: 'Norwegen', capital: 'Oslo' } }, // Q20
    { id: 'AT', fields: { name: 'Österreich', capital: 'Wien' } }, // Q40
    { id: 'PL', fields: { name: 'Polen', capital: 'Warschau' } }, // Q36
    { id: 'PT', fields: { name: 'Portugal', capital: 'Lissabon' } }, // Q45
    { id: 'RO', fields: { name: 'Rumänien', capital: 'Bukarest' } }, // Q218
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' } }, // Q159
    { id: 'SM', fields: { name: 'San Marino', capital: 'San Marino' } }, // Q238
    { id: 'SE', fields: { name: 'Schweden', capital: 'Stockholm' } }, // Q34
    { id: 'CH', fields: { name: 'Schweiz', capital: 'Bern' } }, // Q39
    { id: 'RS', fields: { name: 'Serbien', capital: 'Belgrad' } }, // Q403
    { id: 'SK', fields: { name: 'Slowakei', capital: 'Bratislava' } }, // Q214
    { id: 'SI', fields: { name: 'Slowenien', capital: 'Ljubljana' } }, // Q215
    { id: 'ES', fields: { name: 'Spanien', capital: 'Madrid' } }, // Q29
    { id: 'CZ', fields: { name: 'Tschechien', capital: 'Prag' } }, // Q213
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' } }, // Q43
    { id: 'UA', fields: { name: 'Ukraine', capital: 'Kiew' } }, // Q212
    { id: 'HU', fields: { name: 'Ungarn', capital: 'Budapest' } }, // Q28
    { id: 'VA', fields: { name: 'Vatikanstadt', capital: 'Vatikanstadt' } }, // Q237
    { id: 'GB', fields: { name: 'Vereinigtes Königreich', capital: 'London' } }, // Q145
    { id: 'CY', fields: { name: 'Zypern', capital: 'Nikosia' } }, // Q229
  ],
}

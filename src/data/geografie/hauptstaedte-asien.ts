// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteAsien: Collection = {
  id: 'hauptstaedte-asien',
  sector: 'geografie',
  title: 'Hauptstädte Asiens',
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
    id: 'asien',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
    { id: 'AF', fields: { name: 'Afghanistan', capital: 'Kabul' } }, // Q889
    { id: 'AM', fields: { name: 'Armenien', capital: 'Jerewan' } }, // Q399
    { id: 'AZ', fields: { name: 'Aserbaidschan', capital: 'Baku' } }, // Q227
    { id: 'BH', fields: { name: 'Bahrain', capital: 'Manama' } }, // Q398
    { id: 'BD', fields: { name: 'Bangladesch', capital: 'Dhaka' } }, // Q902
    { id: 'BT', fields: { name: 'Bhutan', capital: 'Thimphu' } }, // Q917
    { id: 'BN', fields: { name: 'Brunei', capital: 'Bandar Seri Begawan' } }, // Q921
    { id: 'IN', fields: { name: 'Indien', capital: 'Neu-Delhi' } }, // Q668
    { id: 'ID', fields: { name: 'Indonesien', capital: 'Jakarta' } }, // Q252
    { id: 'IQ', fields: { name: 'Irak', capital: 'Bagdad' } }, // Q796
    { id: 'IR', fields: { name: 'Iran', capital: 'Teheran' } }, // Q794
    { id: 'IL', fields: { name: 'Israel', capital: 'Jerusalem' } }, // Q801
    { id: 'JP', fields: { name: 'Japan', capital: 'Tokio' } }, // Q17
    { id: 'YE', fields: { name: 'Jemen', capital: 'Aden / Sanaa' } }, // Q805
    { id: 'JO', fields: { name: 'Jordanien', capital: 'Amman' } }, // Q810
    { id: 'KH', fields: { name: 'Kambodscha', capital: 'Phnom Penh' } }, // Q424
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' } }, // Q232
    { id: 'QA', fields: { name: 'Katar', capital: 'Doha' } }, // Q846
    { id: 'KG', fields: { name: 'Kirgisistan', capital: 'Bischkek' } }, // Q813
    { id: 'KW', fields: { name: 'Kuwait', capital: 'Kuweit-Stadt' } }, // Q817
    { id: 'LA', fields: { name: 'Laos', capital: 'Vientiane' } }, // Q819
    { id: 'LB', fields: { name: 'Libanon', capital: 'Beirut' } }, // Q822
    { id: 'MY', fields: { name: 'Malaysia', capital: 'Kuala Lumpur' } }, // Q833
    { id: 'MV', fields: { name: 'Malediven', capital: 'Malé' } }, // Q826
    { id: 'MN', fields: { name: 'Mongolei', capital: 'Ulaanbaatar' } }, // Q711
    { id: 'MM', fields: { name: 'Myanmar', capital: 'Naypyidaw' } }, // Q836
    { id: 'NP', fields: { name: 'Nepal', capital: 'Kathmandu' } }, // Q837
    { id: 'KP', fields: { name: 'Nordkorea', capital: 'Pjöngjang' } }, // Q423
    { id: 'OM', fields: { name: 'Oman', capital: 'Maskat' } }, // Q842
    { id: 'TL', fields: { name: 'Osttimor', capital: 'Dili' } }, // Q574
    { id: 'PK', fields: { name: 'Pakistan', capital: 'Islamabad' } }, // Q843
    { id: 'PS', fields: { name: 'Palästina', capital: 'Ostjerusalem / Ramallah' } }, // Q219060
    { id: 'PH', fields: { name: 'Philippinen', capital: 'Manila' } }, // Q928
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' } }, // Q159
    { id: 'SA', fields: { name: 'Saudi-Arabien', capital: 'Riad' } }, // Q851
    { id: 'SG', fields: { name: 'Singapur', capital: 'Singapur' } }, // Q334
    { id: 'LK', fields: { name: 'Sri Lanka', capital: 'Colombo / Sri Jayewardenepura Kotte' } }, // Q854
    { id: 'KR', fields: { name: 'Südkorea', capital: 'Seoul' } }, // Q884
    { id: 'SY', fields: { name: 'Syrien', capital: 'Damaskus' } }, // Q858
    { id: 'TJ', fields: { name: 'Tadschikistan', capital: 'Duschanbe' } }, // Q863
    { id: 'TW', fields: { name: 'Taiwan', capital: 'Taipeh' } }, // Q865
    { id: 'TH', fields: { name: 'Thailand', capital: 'Bangkok' } }, // Q869
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' } }, // Q43
    { id: 'TM', fields: { name: 'Turkmenistan', capital: 'Aşgabat' } }, // Q874
    { id: 'UZ', fields: { name: 'Usbekistan', capital: 'Taschkent' } }, // Q265
    { id: 'AE', fields: { name: 'Vereinigte Arabische Emirate', capital: 'Abu Dhabi' } }, // Q878
    { id: 'VN', fields: { name: 'Vietnam', capital: 'Hanoi' } }, // Q881
    { id: 'CN', fields: { name: 'Volksrepublik China', capital: 'Peking' } }, // Q148
  ],
}

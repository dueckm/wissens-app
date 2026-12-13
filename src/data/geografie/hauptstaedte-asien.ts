// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteAsien: Collection = {
  id: 'hauptstaedte-asien',
  sector: 'geografie',
  title: 'Hauptstädte Asiens',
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
    id: 'asien',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AF', fields: { name: 'Afghanistan', capital: 'Kabul' }, points: [{ name: 'Kabul', lonLat: [69.1658, 34.5328] }] }, // Q889
    { id: 'AM', fields: { name: 'Armenien', capital: 'Jerewan' }, points: [{ name: 'Jerewan', lonLat: [44.5144, 40.1814] }] }, // Q399
    { id: 'AZ', fields: { name: 'Aserbaidschan', capital: 'Baku' }, points: [{ name: 'Baku', lonLat: [49.8352, 40.3667] }] }, // Q227
    { id: 'BH', fields: { name: 'Bahrain', capital: 'Manama' }, points: [{ name: 'Manama', lonLat: [50.5833, 26.2167] }] }, // Q398
    { id: 'BD', fields: { name: 'Bangladesch', capital: 'Dhaka' }, points: [{ name: 'Dhaka', lonLat: [90.3944, 23.7289] }] }, // Q902
    { id: 'BT', fields: { name: 'Bhutan', capital: 'Thimphu' }, points: [{ name: 'Thimphu', lonLat: [89.6337, 27.4714] }] }, // Q917
    { id: 'BN', fields: { name: 'Brunei', capital: 'Bandar Seri Begawan' }, points: [{ name: 'Bandar Seri Begawan', lonLat: [114.9167, 4.9167] }] }, // Q921
    { id: 'IN', fields: { name: 'Indien', capital: 'Neu-Delhi' }, points: [{ name: 'Neu-Delhi', lonLat: [77.2089, 28.6139] }] }, // Q668
    { id: 'ID', fields: { name: 'Indonesien', capital: 'Jakarta' }, points: [{ name: 'Jakarta', lonLat: [106.8269, -6.1753] }] }, // Q252
    { id: 'IQ', fields: { name: 'Irak', capital: 'Bagdad' }, points: [{ name: 'Bagdad', lonLat: [44.3661, 33.3153] }] }, // Q796
    { id: 'IR', fields: { name: 'Iran', capital: 'Teheran' }, points: [{ name: 'Teheran', lonLat: [51.3897, 35.6889] }] }, // Q794
    { id: 'IL', fields: { name: 'Israel', capital: 'Jerusalem' }, points: [{ name: 'Jerusalem', lonLat: [35.2342, 31.7767] }] }, // Q801
    { id: 'JP', fields: { name: 'Japan', capital: 'Tokio' }, points: [{ name: 'Tokio', lonLat: [139.6917, 35.6894] }] }, // Q17
    { id: 'YE', fields: { name: 'Jemen', capital: 'Aden / Sanaa' }, points: [{ name: 'Aden', lonLat: [45.0333, 12.8] }, { name: 'Sanaa', lonLat: [44.2, 15.35] }] }, // Q805
    { id: 'JO', fields: { name: 'Jordanien', capital: 'Amman' }, points: [{ name: 'Amman', lonLat: [35.9297, 31.9405] }] }, // Q810
    { id: 'KH', fields: { name: 'Kambodscha', capital: 'Phnom Penh' }, points: [{ name: 'Phnom Penh', lonLat: [104.921, 11.5696] }] }, // Q424
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' }, points: [{ name: 'Astana', lonLat: [71.4333, 51.1333] }] }, // Q232
    { id: 'QA', fields: { name: 'Katar', capital: 'Doha' }, points: [{ name: 'Doha', lonLat: [51.5294, 25.2861] }] }, // Q846
    { id: 'KG', fields: { name: 'Kirgisistan', capital: 'Bischkek' }, points: [{ name: 'Bischkek', lonLat: [74.5667, 42.8667] }] }, // Q813
    { id: 'KW', fields: { name: 'Kuwait', capital: 'Kuweit-Stadt' }, points: [{ name: 'Kuweit-Stadt', lonLat: [47.98, 29.375] }] }, // Q817
    { id: 'LA', fields: { name: 'Laos', capital: 'Vientiane' }, points: [{ name: 'Vientiane', lonLat: [102.63, 17.98] }] }, // Q819
    { id: 'LB', fields: { name: 'Libanon', capital: 'Beirut' }, points: [{ name: 'Beirut', lonLat: [35.5131, 33.8869] }] }, // Q822
    { id: 'MY', fields: { name: 'Malaysia', capital: 'Kuala Lumpur' }, points: [{ name: 'Kuala Lumpur', lonLat: [101.6953, 3.1478] }] }, // Q833
    { id: 'MV', fields: { name: 'Malediven', capital: 'Malé' }, points: [{ name: 'Malé', lonLat: [73.5083, 4.175] }] }, // Q826
    { id: 'MN', fields: { name: 'Mongolei', capital: 'Ulaanbaatar' }, points: [{ name: 'Ulaanbaatar', lonLat: [106.9055, 47.9214] }] }, // Q711
    { id: 'MM', fields: { name: 'Myanmar', capital: 'Naypyidaw' }, points: [{ name: 'Naypyidaw', lonLat: [96.115, 19.7475] }] }, // Q836
    { id: 'NP', fields: { name: 'Nepal', capital: 'Kathmandu' }, points: [{ name: 'Kathmandu', lonLat: [85.32, 27.71] }] }, // Q837
    { id: 'KP', fields: { name: 'Nordkorea', capital: 'Pjöngjang' }, points: [{ name: 'Pjöngjang', lonLat: [125.7475, 39.0167] }] }, // Q423
    { id: 'OM', fields: { name: 'Oman', capital: 'Maskat' }, points: [{ name: 'Maskat', lonLat: [58.5922, 23.6139] }] }, // Q842
    { id: 'TL', fields: { name: 'Osttimor', capital: 'Dili' }, points: [{ name: 'Dili', lonLat: [125.5783, -8.5536] }] }, // Q574
    { id: 'PK', fields: { name: 'Pakistan', capital: 'Islamabad' }, points: [{ name: 'Islamabad', lonLat: [73.0369, 33.6989] }] }, // Q843
    { id: 'PS', fields: { name: 'Palästina', capital: 'Ostjerusalem / Ramallah' }, points: [{ name: 'Ostjerusalem', lonLat: [35.2339, 31.7834] }, { name: 'Ramallah', lonLat: [35.2017, 31.8969] }] }, // Q219060
    { id: 'PH', fields: { name: 'Philippinen', capital: 'Manila' }, points: [{ name: 'Manila', lonLat: [120.9772, 14.5958] }] }, // Q928
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' }, points: [{ name: 'Moskau', lonLat: [37.6175, 55.7506] }] }, // Q159
    { id: 'SA', fields: { name: 'Saudi-Arabien', capital: 'Riad' }, points: [{ name: 'Riad', lonLat: [46.715, 24.6383] }] }, // Q851
    { id: 'SG', fields: { name: 'Singapur', capital: 'Singapur' }, points: [{ name: 'Singapur', lonLat: [103.8, 1.3] }] }, // Q334
    { id: 'LK', fields: { name: 'Sri Lanka', capital: 'Colombo / Sri Jayewardenepura Kotte' }, points: [{ name: 'Colombo', lonLat: [79.8606, 6.9267] }, { name: 'Sri Jayewardenepura Kotte', lonLat: [79.9164, 6.9] }] }, // Q854
    { id: 'KR', fields: { name: 'Südkorea', capital: 'Seoul' }, points: [{ name: 'Seoul', lonLat: [126.99, 37.56] }] }, // Q884
    { id: 'SY', fields: { name: 'Syrien', capital: 'Damaskus' }, points: [{ name: 'Damaskus', lonLat: [36.292, 33.513] }] }, // Q858
    { id: 'TJ', fields: { name: 'Tadschikistan', capital: 'Duschanbe' }, points: [{ name: 'Duschanbe', lonLat: [68.7864, 38.5731] }] }, // Q863
    { id: 'TW', fields: { name: 'Taiwan', capital: 'Taipeh' }, points: [{ name: 'Taipeh', lonLat: [121.5625, 25.0375] }] }, // Q865
    { id: 'TH', fields: { name: 'Thailand', capital: 'Bangkok' }, points: [{ name: 'Bangkok', lonLat: [100.5167, 13.75] }] }, // Q869
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' }, points: [{ name: 'Ankara', lonLat: [32.8387, 39.9358] }] }, // Q43
    { id: 'TM', fields: { name: 'Turkmenistan', capital: 'Aşgabat' }, points: [{ name: 'Aşgabat', lonLat: [58.3833, 37.95] }] }, // Q874
    { id: 'UZ', fields: { name: 'Usbekistan', capital: 'Taschkent' }, points: [{ name: 'Taschkent', lonLat: [69.2797, 41.3111] }] }, // Q265
    { id: 'AE', fields: { name: 'Vereinigte Arabische Emirate', capital: 'Abu Dhabi' }, points: [{ name: 'Abu Dhabi', lonLat: [54.3969, 24.4511] }] }, // Q878
    { id: 'VN', fields: { name: 'Vietnam', capital: 'Hanoi' }, points: [{ name: 'Hanoi', lonLat: [105.8412, 21.0245] }] }, // Q881
    { id: 'CN', fields: { name: 'Volksrepublik China', capital: 'Peking' }, points: [{ name: 'Peking', lonLat: [116.4075, 39.904] }] }, // Q148
  ],
}

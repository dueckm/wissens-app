// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteAfrika: Collection = {
  id: 'hauptstaedte-afrika',
  sector: 'geografie',
  title: 'Hauptstädte Afrikas',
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
    id: 'afrika',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'EG', fields: { name: 'Ägypten', capital: 'Kairo' }, points: [{ name: 'Kairo', lonLat: [31.2358, 30.0444] }] }, // Q79
    { id: 'DZ', fields: { name: 'Algerien', capital: 'Algier' }, points: [{ name: 'Algier', lonLat: [3.0586, 36.7764] }] }, // Q262
    { id: 'AO', fields: { name: 'Angola', capital: 'Luanda' }, points: [{ name: 'Luanda', lonLat: [13.23, -8.815] }] }, // Q916
    { id: 'GQ', fields: { name: 'Äquatorialguinea', capital: 'Ciudad de la Paz' }, points: [{ name: 'Ciudad de la Paz', lonLat: [10.8222, 1.5917] }] }, // Q983
    { id: 'ET', fields: { name: 'Äthiopien', capital: 'Addis Abeba' }, points: [{ name: 'Addis Abeba', lonLat: [38.7525, 9.0358] }] }, // Q115
    { id: 'BJ', fields: { name: 'Benin', capital: 'Porto-Novo' }, points: [{ name: 'Porto-Novo', lonLat: [2.6167, 6.4833] }] }, // Q962
    { id: 'BW', fields: { name: 'Botswana', capital: 'Gaborone' }, points: [{ name: 'Gaborone', lonLat: [25.9086, -24.6569] }] }, // Q963
    { id: 'BF', fields: { name: 'Burkina Faso', capital: 'Ouagadougou' }, points: [{ name: 'Ouagadougou', lonLat: [-1.5275, 12.3686] }] }, // Q965
    { id: 'BI', fields: { name: 'Burundi', capital: 'Gitega' }, points: [{ name: 'Gitega', lonLat: [29.925, -3.4283] }] }, // Q967
    { id: 'CD', fields: { name: 'Demokratische Republik Kongo', capital: 'Kinshasa' }, points: [{ name: 'Kinshasa', lonLat: [15.3119, -4.3219] }] }, // Q974
    { id: 'DJ', fields: { name: 'Dschibuti', capital: 'Dschibuti' }, points: [{ name: 'Dschibuti', lonLat: [43.1481, 11.595] }] }, // Q977
    { id: 'CI', fields: { name: 'Elfenbeinküste', capital: 'Yamoussoukro' }, points: [{ name: 'Yamoussoukro', lonLat: [-5.2742, 6.8161] }] }, // Q1008
    { id: 'ER', fields: { name: 'Eritrea', capital: 'Asmara' }, points: [{ name: 'Asmara', lonLat: [38.9167, 15.3333] }] }, // Q986
    { id: 'SZ', fields: { name: 'Eswatini', capital: 'Lobamba / Mbabane' }, points: [{ name: 'Lobamba', lonLat: [31.2064, -26.4465] }, { name: 'Mbabane', lonLat: [31.1333, -26.3167] }] }, // Q1050
    { id: 'GA', fields: { name: 'Gabun', capital: 'Libreville' }, points: [{ name: 'Libreville', lonLat: [9.4403, 0.4078] }] }, // Q1000
    { id: 'GM', fields: { name: 'Gambia', capital: 'Banjul' }, points: [{ name: 'Banjul', lonLat: [-16.5775, 13.4531] }] }, // Q1005
    { id: 'GH', fields: { name: 'Ghana', capital: 'Accra' }, points: [{ name: 'Accra', lonLat: [-0.1969, 5.556] }] }, // Q117
    { id: 'GN', fields: { name: 'Guinea', capital: 'Conakry' }, points: [{ name: 'Conakry', lonLat: [-13.7122, 9.5092] }] }, // Q1006
    { id: 'GW', fields: { name: 'Guinea-Bissau', capital: 'Bissau' }, points: [{ name: 'Bissau', lonLat: [-15.5833, 11.86] }] }, // Q1007
    { id: 'CM', fields: { name: 'Kamerun', capital: 'Yaoundé' }, points: [{ name: 'Yaoundé', lonLat: [11.5181, 3.8578] }] }, // Q1009
    { id: 'CV', fields: { name: 'Kap Verde', capital: 'Praia' }, points: [{ name: 'Praia', lonLat: [-23.5092, 14.9177] }] }, // Q1011
    { id: 'KE', fields: { name: 'Kenia', capital: 'Nairobi' }, points: [{ name: 'Nairobi', lonLat: [36.8172, -1.2864] }] }, // Q114
    { id: 'KM', fields: { name: 'Komoren', capital: 'Moroni' }, points: [{ name: 'Moroni', lonLat: [43.2536, -11.7036] }] }, // Q970
    { id: 'LS', fields: { name: 'Lesotho', capital: 'Maseru' }, points: [{ name: 'Maseru', lonLat: [27.48, -29.31] }] }, // Q1013
    { id: 'LR', fields: { name: 'Liberia', capital: 'Monrovia' }, points: [{ name: 'Monrovia', lonLat: [-10.8047, 6.3106] }] }, // Q1014
    { id: 'LY', fields: { name: 'Libyen', capital: 'Tripolis' }, points: [{ name: 'Tripolis', lonLat: [13.1875, 32.8875] }] }, // Q1016
    { id: 'MG', fields: { name: 'Madagaskar', capital: 'Antananarivo' }, points: [{ name: 'Antananarivo', lonLat: [47.525, -18.91] }] }, // Q1019
    { id: 'MW', fields: { name: 'Malawi', capital: 'Lilongwe' }, points: [{ name: 'Lilongwe', lonLat: [33.7681, -13.9864] }] }, // Q1020
    { id: 'ML', fields: { name: 'Mali', capital: 'Bamako' }, points: [{ name: 'Bamako', lonLat: [-7.9922, 12.6458] }] }, // Q912
    { id: 'MA', fields: { name: 'Marokko', capital: 'Rabat' }, points: [{ name: 'Rabat', lonLat: [-6.8414, 34.0211] }] }, // Q1028
    { id: 'MR', fields: { name: 'Mauretanien', capital: 'Nouakchott' }, points: [{ name: 'Nouakchott', lonLat: [-15.9785, 18.0858] }] }, // Q1025
    { id: 'MU', fields: { name: 'Mauritius', capital: 'Port Louis' }, points: [{ name: 'Port Louis', lonLat: [57.4989, -20.1619] }] }, // Q1027
    { id: 'MZ', fields: { name: 'Mosambik', capital: 'Maputo' }, points: [{ name: 'Maputo', lonLat: [32.5733, -25.9689] }] }, // Q1029
    { id: 'NA', fields: { name: 'Namibia', capital: 'Windhoek' }, points: [{ name: 'Windhoek', lonLat: [17.0836, -22.57] }] }, // Q1030
    { id: 'NE', fields: { name: 'Niger', capital: 'Niamey' }, points: [{ name: 'Niamey', lonLat: [2.1175, 13.515] }] }, // Q1032
    { id: 'NG', fields: { name: 'Nigeria', capital: 'Abuja' }, points: [{ name: 'Abuja', lonLat: [7.4914, 9.0556] }] }, // Q1033
    { id: 'CG', fields: { name: 'Republik Kongo', capital: 'Brazzaville' }, points: [{ name: 'Brazzaville', lonLat: [15.2711, -4.2694] }] }, // Q971
    { id: 'RW', fields: { name: 'Ruanda', capital: 'Kigali' }, points: [{ name: 'Kigali', lonLat: [30.115, -1.9525] }] }, // Q1037
    { id: 'ZM', fields: { name: 'Sambia', capital: 'Lusaka' }, points: [{ name: 'Lusaka', lonLat: [28.2833, -15.4167] }] }, // Q953
    { id: 'ST', fields: { name: 'São Tomé und Príncipe', capital: 'São Tomé' }, points: [{ name: 'São Tomé', lonLat: [6.7283, 0.3375] }] }, // Q1039
    { id: 'SN', fields: { name: 'Senegal', capital: 'Dakar' }, points: [{ name: 'Dakar', lonLat: [-17.432, 14.6726] }] }, // Q1041
    { id: 'SC', fields: { name: 'Seychellen', capital: 'Victoria' }, points: [{ name: 'Victoria', lonLat: [55.4544, -4.6236] }] }, // Q1042
    { id: 'SL', fields: { name: 'Sierra Leone', capital: 'Freetown' }, points: [{ name: 'Freetown', lonLat: [-13.2356, 8.4872] }] }, // Q1044
    { id: 'ZW', fields: { name: 'Simbabwe', capital: 'Harare' }, points: [{ name: 'Harare', lonLat: [31.0522, -17.8292] }] }, // Q954
    { id: 'SO', fields: { name: 'Somalia', capital: 'Mogadischu' }, points: [{ name: 'Mogadischu', lonLat: [45.3419, 2.0392] }] }, // Q1045
    { id: 'ZA', fields: { name: 'Südafrika', capital: 'Bloemfontein / Kapstadt / Pretoria' }, points: [{ name: 'Bloemfontein', lonLat: [26.2167, -29.1] }, { name: 'Kapstadt', lonLat: [18.4239, -33.9253] }, { name: 'Pretoria', lonLat: [28.1881, -25.7464] }] }, // Q258
    { id: 'SD', fields: { name: 'Sudan', capital: 'Chartum' }, points: [{ name: 'Chartum', lonLat: [32.5265, 15.6031] }] }, // Q1049
    { id: 'SS', fields: { name: 'Südsudan', capital: 'Juba' }, points: [{ name: 'Juba', lonLat: [31.5825, 4.8539] }] }, // Q958
    { id: 'TZ', fields: { name: 'Tansania', capital: 'Dodoma' }, points: [{ name: 'Dodoma', lonLat: [35.746, -6.1835] }] }, // Q924
    { id: 'TG', fields: { name: 'Togo', capital: 'Lomé' }, points: [{ name: 'Lomé', lonLat: [1.2158, 6.13] }] }, // Q945
    { id: 'TD', fields: { name: 'Tschad', capital: 'N’Djamena' }, points: [{ name: 'N’Djamena', lonLat: [15.05, 12.11] }] }, // Q657
    { id: 'TN', fields: { name: 'Tunesien', capital: 'Tunis' }, points: [{ name: 'Tunis', lonLat: [10.18, 36.8008] }] }, // Q948
    { id: 'UG', fields: { name: 'Uganda', capital: 'Kampala' }, points: [{ name: 'Kampala', lonLat: [32.5811, 0.3136] }] }, // Q1036
    { id: 'CF', fields: { name: 'Zentralafrikanische Republik', capital: 'Bangui' }, points: [{ name: 'Bangui', lonLat: [18.5628, 4.3733] }] }, // Q929
  ],
}

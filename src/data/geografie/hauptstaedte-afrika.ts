// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteAfrika: Collection = {
  id: 'hauptstaedte-afrika',
  sector: 'geografie',
  title: 'Hauptstädte Afrikas',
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
    id: 'afrika',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
    { id: 'EG', fields: { name: 'Ägypten', capital: 'Kairo' } }, // Q79
    { id: 'DZ', fields: { name: 'Algerien', capital: 'Algier' } }, // Q262
    { id: 'AO', fields: { name: 'Angola', capital: 'Luanda' } }, // Q916
    { id: 'GQ', fields: { name: 'Äquatorialguinea', capital: 'Ciudad de la Paz' } }, // Q983
    { id: 'ET', fields: { name: 'Äthiopien', capital: 'Addis Abeba' } }, // Q115
    { id: 'BJ', fields: { name: 'Benin', capital: 'Porto-Novo' } }, // Q962
    { id: 'BW', fields: { name: 'Botswana', capital: 'Gaborone' } }, // Q963
    { id: 'BF', fields: { name: 'Burkina Faso', capital: 'Ouagadougou' } }, // Q965
    { id: 'BI', fields: { name: 'Burundi', capital: 'Gitega' } }, // Q967
    { id: 'CD', fields: { name: 'Demokratische Republik Kongo', capital: 'Kinshasa' } }, // Q974
    { id: 'DJ', fields: { name: 'Dschibuti', capital: 'Dschibuti' } }, // Q977
    { id: 'CI', fields: { name: 'Elfenbeinküste', capital: 'Yamoussoukro' } }, // Q1008
    { id: 'ER', fields: { name: 'Eritrea', capital: 'Asmara' } }, // Q986
    { id: 'SZ', fields: { name: 'Eswatini', capital: 'Lobamba / Mbabane' } }, // Q1050
    { id: 'GA', fields: { name: 'Gabun', capital: 'Libreville' } }, // Q1000
    { id: 'GM', fields: { name: 'Gambia', capital: 'Banjul' } }, // Q1005
    { id: 'GH', fields: { name: 'Ghana', capital: 'Accra' } }, // Q117
    { id: 'GN', fields: { name: 'Guinea', capital: 'Conakry' } }, // Q1006
    { id: 'GW', fields: { name: 'Guinea-Bissau', capital: 'Bissau' } }, // Q1007
    { id: 'CM', fields: { name: 'Kamerun', capital: 'Yaoundé' } }, // Q1009
    { id: 'CV', fields: { name: 'Kap Verde', capital: 'Praia' } }, // Q1011
    { id: 'KE', fields: { name: 'Kenia', capital: 'Nairobi' } }, // Q114
    { id: 'KM', fields: { name: 'Komoren', capital: 'Moroni' } }, // Q970
    { id: 'LS', fields: { name: 'Lesotho', capital: 'Maseru' } }, // Q1013
    { id: 'LR', fields: { name: 'Liberia', capital: 'Monrovia' } }, // Q1014
    { id: 'LY', fields: { name: 'Libyen', capital: 'Tripolis' } }, // Q1016
    { id: 'MG', fields: { name: 'Madagaskar', capital: 'Antananarivo' } }, // Q1019
    { id: 'MW', fields: { name: 'Malawi', capital: 'Lilongwe' } }, // Q1020
    { id: 'ML', fields: { name: 'Mali', capital: 'Bamako' } }, // Q912
    { id: 'MA', fields: { name: 'Marokko', capital: 'Rabat' } }, // Q1028
    { id: 'MR', fields: { name: 'Mauretanien', capital: 'Nouakchott' } }, // Q1025
    { id: 'MU', fields: { name: 'Mauritius', capital: 'Port Louis' } }, // Q1027
    { id: 'MZ', fields: { name: 'Mosambik', capital: 'Maputo' } }, // Q1029
    { id: 'NA', fields: { name: 'Namibia', capital: 'Windhoek' } }, // Q1030
    { id: 'NE', fields: { name: 'Niger', capital: 'Niamey' } }, // Q1032
    { id: 'NG', fields: { name: 'Nigeria', capital: 'Abuja' } }, // Q1033
    { id: 'CG', fields: { name: 'Republik Kongo', capital: 'Brazzaville' } }, // Q971
    { id: 'RW', fields: { name: 'Ruanda', capital: 'Kigali' } }, // Q1037
    { id: 'ZM', fields: { name: 'Sambia', capital: 'Lusaka' } }, // Q953
    { id: 'ST', fields: { name: 'São Tomé und Príncipe', capital: 'São Tomé' } }, // Q1039
    { id: 'SN', fields: { name: 'Senegal', capital: 'Dakar' } }, // Q1041
    { id: 'SC', fields: { name: 'Seychellen', capital: 'Victoria' } }, // Q1042
    { id: 'SL', fields: { name: 'Sierra Leone', capital: 'Freetown' } }, // Q1044
    { id: 'ZW', fields: { name: 'Simbabwe', capital: 'Harare' } }, // Q954
    { id: 'SO', fields: { name: 'Somalia', capital: 'Mogadischu' } }, // Q1045
    { id: 'ZA', fields: { name: 'Südafrika', capital: 'Bloemfontein / Kapstadt / Pretoria' } }, // Q258
    { id: 'SD', fields: { name: 'Sudan', capital: 'Chartum' } }, // Q1049
    { id: 'SS', fields: { name: 'Südsudan', capital: 'Juba' } }, // Q958
    { id: 'TZ', fields: { name: 'Tansania', capital: 'Dodoma' } }, // Q924
    { id: 'TG', fields: { name: 'Togo', capital: 'Lomé' } }, // Q945
    { id: 'TD', fields: { name: 'Tschad', capital: 'N’Djamena' } }, // Q657
    { id: 'TN', fields: { name: 'Tunesien', capital: 'Tunis' } }, // Q948
    { id: 'UG', fields: { name: 'Uganda', capital: 'Kampala' } }, // Q1036
    { id: 'CF', fields: { name: 'Zentralafrikanische Republik', capital: 'Bangui' } }, // Q929
  ],
}

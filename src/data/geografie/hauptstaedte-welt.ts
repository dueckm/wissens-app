// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteWelt: Collection = {
  id: 'hauptstaedte-welt',
  sector: 'geografie',
  title: 'Hauptstädte der Welt',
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
    id: 'welt',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
    ],
  },
  items: [
    { id: 'AF', fields: { name: 'Afghanistan', capital: 'Kabul' }, points: [{ name: 'Kabul', lonLat: [69.1658, 34.5328] }] }, // Q889
    { id: 'EG', fields: { name: 'Ägypten', capital: 'Kairo' }, points: [{ name: 'Kairo', lonLat: [31.2358, 30.0444] }] }, // Q79
    { id: 'AL', fields: { name: 'Albanien', capital: 'Tirana' }, points: [{ name: 'Tirana', lonLat: [19.8181, 41.3283] }] }, // Q222
    { id: 'DZ', fields: { name: 'Algerien', capital: 'Algier' }, points: [{ name: 'Algier', lonLat: [3.0586, 36.7764] }] }, // Q262
    { id: 'AD', fields: { name: 'Andorra', capital: 'Andorra la Vella' }, points: [{ name: 'Andorra la Vella', lonLat: [1.5222, 42.5072] }] }, // Q228
    { id: 'AO', fields: { name: 'Angola', capital: 'Luanda' }, points: [{ name: 'Luanda', lonLat: [13.23, -8.815] }] }, // Q916
    { id: 'AG', fields: { name: 'Antigua und Barbuda', capital: 'St. John\'s' }, points: [{ name: 'St. John\'s', lonLat: [-61.8447, 17.1211] }] }, // Q781
    { id: 'GQ', fields: { name: 'Äquatorialguinea', capital: 'Ciudad de la Paz' }, points: [{ name: 'Ciudad de la Paz', lonLat: [10.8222, 1.5917] }] }, // Q983
    { id: 'AR', fields: { name: 'Argentinien', capital: 'Buenos Aires' }, points: [{ name: 'Buenos Aires', lonLat: [-58.3819, -34.5997] }] }, // Q414
    { id: 'AM', fields: { name: 'Armenien', capital: 'Jerewan' }, points: [{ name: 'Jerewan', lonLat: [44.5144, 40.1814] }] }, // Q399
    { id: 'AW', fields: { name: 'Aruba', capital: 'Oranjestad' }, points: [{ name: 'Oranjestad', lonLat: [-70.0358, 12.5186] }] }, // Q21203
    { id: 'AZ', fields: { name: 'Aserbaidschan', capital: 'Baku' }, points: [{ name: 'Baku', lonLat: [49.8352, 40.3667] }] }, // Q227
    { id: 'ET', fields: { name: 'Äthiopien', capital: 'Addis Abeba' }, points: [{ name: 'Addis Abeba', lonLat: [38.7525, 9.0358] }] }, // Q115
    { id: 'AU', fields: { name: 'Australien', capital: 'Canberra' }, points: [{ name: 'Canberra', lonLat: [149.1269, -35.2931] }] }, // Q408
    { id: 'BS', fields: { name: 'Bahamas', capital: 'Nassau' }, points: [{ name: 'Nassau', lonLat: [-77.3386, 25.0781] }] }, // Q778
    { id: 'BH', fields: { name: 'Bahrain', capital: 'Manama' }, points: [{ name: 'Manama', lonLat: [50.5833, 26.2167] }] }, // Q398
    { id: 'BD', fields: { name: 'Bangladesch', capital: 'Dhaka' }, points: [{ name: 'Dhaka', lonLat: [90.3944, 23.7289] }] }, // Q902
    { id: 'BB', fields: { name: 'Barbados', capital: 'Bridgetown' }, points: [{ name: 'Bridgetown', lonLat: [-59.6167, 13.0975] }] }, // Q244
    { id: 'BY', fields: { name: 'Belarus', capital: 'Minsk' }, points: [{ name: 'Minsk', lonLat: [27.5618, 53.9022] }] }, // Q184
    { id: 'BE', fields: { name: 'Belgien', capital: 'Brüssel' }, points: [{ name: 'Brüssel', lonLat: [4.3517, 50.8467] }] }, // Q31
    { id: 'BZ', fields: { name: 'Belize', capital: 'Belmopan' }, points: [{ name: 'Belmopan', lonLat: [-88.7675, 17.25] }] }, // Q242
    { id: 'BJ', fields: { name: 'Benin', capital: 'Porto-Novo' }, points: [{ name: 'Porto-Novo', lonLat: [2.6167, 6.4833] }] }, // Q962
    { id: 'BT', fields: { name: 'Bhutan', capital: 'Thimphu' }, points: [{ name: 'Thimphu', lonLat: [89.6337, 27.4714] }] }, // Q917
    { id: 'BO', fields: { name: 'Bolivien', capital: 'La Paz / Sucre' }, points: [{ name: 'La Paz', lonLat: [-68.1333, -16.4958] }, { name: 'Sucre', lonLat: [-65.26, -19.0475] }] }, // Q750
    { id: 'BA', fields: { name: 'Bosnien und Herzegowina', capital: 'Sarajevo' }, points: [{ name: 'Sarajevo', lonLat: [18.4131, 43.8564] }] }, // Q225
    { id: 'BW', fields: { name: 'Botswana', capital: 'Gaborone' }, points: [{ name: 'Gaborone', lonLat: [25.9086, -24.6569] }] }, // Q963
    { id: 'BR', fields: { name: 'Brasilien', capital: 'Brasília' }, points: [{ name: 'Brasília', lonLat: [-47.8828, -15.7939] }] }, // Q155
    { id: 'BN', fields: { name: 'Brunei', capital: 'Bandar Seri Begawan' }, points: [{ name: 'Bandar Seri Begawan', lonLat: [114.9167, 4.9167] }] }, // Q921
    { id: 'BG', fields: { name: 'Bulgarien', capital: 'Sofia' }, points: [{ name: 'Sofia', lonLat: [23.3217, 42.6979] }] }, // Q219
    { id: 'BF', fields: { name: 'Burkina Faso', capital: 'Ouagadougou' }, points: [{ name: 'Ouagadougou', lonLat: [-1.5275, 12.3686] }] }, // Q965
    { id: 'BI', fields: { name: 'Burundi', capital: 'Gitega' }, points: [{ name: 'Gitega', lonLat: [29.925, -3.4283] }] }, // Q967
    { id: 'CL', fields: { name: 'Chile', capital: 'Santiago de Chile' }, points: [{ name: 'Santiago de Chile', lonLat: [-70.65, -33.4375] }] }, // Q298
    { id: 'CK', fields: { name: 'Cookinseln', capital: 'Avarua' }, points: [{ name: 'Avarua', lonLat: [-159.771, -21.207] }] }, // Q26988
    { id: 'CR', fields: { name: 'Costa Rica', capital: 'San José' }, points: [{ name: 'San José', lonLat: [-84.0796, 9.9327] }] }, // Q800
    { id: 'CW', fields: { name: 'Curaçao', capital: 'Willemstad' }, points: [{ name: 'Willemstad', lonLat: [-68.935, 12.108] }] }, // Q25279
    { id: 'DK', fields: { name: 'Dänemark', capital: 'Kopenhagen' }, points: [{ name: 'Kopenhagen', lonLat: [12.5689, 55.6761] }] }, // Q35
    { id: 'CD', fields: { name: 'Demokratische Republik Kongo', capital: 'Kinshasa' }, points: [{ name: 'Kinshasa', lonLat: [15.3119, -4.3219] }] }, // Q974
    { id: 'DE', fields: { name: 'Deutschland', capital: 'Berlin' }, points: [{ name: 'Berlin', lonLat: [13.3833, 52.5167] }] }, // Q183
    { id: 'DM', fields: { name: 'Dominica', capital: 'Roseau' }, points: [{ name: 'Roseau', lonLat: [-61.3833, 15.3] }] }, // Q784
    { id: 'DO', fields: { name: 'Dominikanische Republik', capital: 'Santo Domingo' }, points: [{ name: 'Santo Domingo', lonLat: [-69.9361, 18.4625] }] }, // Q786
    { id: 'DJ', fields: { name: 'Dschibuti', capital: 'Dschibuti' }, points: [{ name: 'Dschibuti', lonLat: [43.1481, 11.595] }] }, // Q977
    { id: 'EC', fields: { name: 'Ecuador', capital: 'Quito' }, points: [{ name: 'Quito', lonLat: [-78.5125, -0.22] }] }, // Q736
    { id: 'SV', fields: { name: 'El Salvador', capital: 'San Salvador' }, points: [{ name: 'San Salvador', lonLat: [-89.1912, 13.6976] }] }, // Q792
    { id: 'CI', fields: { name: 'Elfenbeinküste', capital: 'Yamoussoukro' }, points: [{ name: 'Yamoussoukro', lonLat: [-5.2742, 6.8161] }] }, // Q1008
    { id: 'ER', fields: { name: 'Eritrea', capital: 'Asmara' }, points: [{ name: 'Asmara', lonLat: [38.9167, 15.3333] }] }, // Q986
    { id: 'EE', fields: { name: 'Estland', capital: 'Tallinn' }, points: [{ name: 'Tallinn', lonLat: [24.745, 59.4372] }] }, // Q191
    { id: 'SZ', fields: { name: 'Eswatini', capital: 'Lobamba / Mbabane' }, points: [{ name: 'Lobamba', lonLat: [31.2064, -26.4465] }, { name: 'Mbabane', lonLat: [31.1333, -26.3167] }] }, // Q1050
    { id: 'FJ', fields: { name: 'Fidschi', capital: 'Suva' }, points: [{ name: 'Suva', lonLat: [178.44, -18.1267] }] }, // Q712
    { id: 'FI', fields: { name: 'Finnland', capital: 'Helsinki' }, points: [{ name: 'Helsinki', lonLat: [24.9375, 60.1708] }] }, // Q33
    { id: 'FM', fields: { name: 'Föderierte Staaten von Mikronesien', capital: 'Palikir' }, points: [{ name: 'Palikir', lonLat: [158.185, 6.9178] }] }, // Q702
    { id: 'FR', fields: { name: 'Frankreich', capital: 'Paris' }, points: [{ name: 'Paris', lonLat: [2.3522, 48.8567] }] }, // Q142
    { id: 'GA', fields: { name: 'Gabun', capital: 'Libreville' }, points: [{ name: 'Libreville', lonLat: [9.4403, 0.4078] }] }, // Q1000
    { id: 'GM', fields: { name: 'Gambia', capital: 'Banjul' }, points: [{ name: 'Banjul', lonLat: [-16.5775, 13.4531] }] }, // Q1005
    { id: 'GE', fields: { name: 'Georgien', capital: 'Tiflis' }, points: [{ name: 'Tiflis', lonLat: [44.7925, 41.7225] }] }, // Q230
    { id: 'GH', fields: { name: 'Ghana', capital: 'Accra' }, points: [{ name: 'Accra', lonLat: [-0.1969, 5.556] }] }, // Q117
    { id: 'GD', fields: { name: 'Grenada', capital: 'St. George’s' }, points: [{ name: 'St. George’s', lonLat: [-61.7531, 12.0525] }] }, // Q769
    { id: 'GR', fields: { name: 'Griechenland', capital: 'Athen' }, points: [{ name: 'Athen', lonLat: [23.7281, 37.9842] }] }, // Q41
    { id: 'GT', fields: { name: 'Guatemala', capital: 'Guatemala-Stadt' }, points: [{ name: 'Guatemala-Stadt', lonLat: [-90.5133, 14.6417] }] }, // Q774
    { id: 'GN', fields: { name: 'Guinea', capital: 'Conakry' }, points: [{ name: 'Conakry', lonLat: [-13.7122, 9.5092] }] }, // Q1006
    { id: 'GW', fields: { name: 'Guinea-Bissau', capital: 'Bissau' }, points: [{ name: 'Bissau', lonLat: [-15.5833, 11.86] }] }, // Q1007
    { id: 'GY', fields: { name: 'Guyana', capital: 'Georgetown' }, points: [{ name: 'Georgetown', lonLat: [-58.1508, 6.8058] }] }, // Q734
    { id: 'HT', fields: { name: 'Haiti', capital: 'Port-au-Prince' }, points: [{ name: 'Port-au-Prince', lonLat: [-72.3403, 18.5469] }] }, // Q790
    { id: 'HN', fields: { name: 'Honduras', capital: 'Tegucigalpa' }, points: [{ name: 'Tegucigalpa', lonLat: [-87.2047, 14.1058] }] }, // Q783
    { id: 'IN', fields: { name: 'Indien', capital: 'Neu-Delhi' }, points: [{ name: 'Neu-Delhi', lonLat: [77.2089, 28.6139] }] }, // Q668
    { id: 'ID', fields: { name: 'Indonesien', capital: 'Jakarta' }, points: [{ name: 'Jakarta', lonLat: [106.8269, -6.1753] }] }, // Q252
    { id: 'IQ', fields: { name: 'Irak', capital: 'Bagdad' }, points: [{ name: 'Bagdad', lonLat: [44.3661, 33.3153] }] }, // Q796
    { id: 'IR', fields: { name: 'Iran', capital: 'Teheran' }, points: [{ name: 'Teheran', lonLat: [51.3897, 35.6889] }] }, // Q794
    { id: 'IE', fields: { name: 'Irland', capital: 'Dublin' }, points: [{ name: 'Dublin', lonLat: [-6.2603, 53.3497] }] }, // Q27
    { id: 'IS', fields: { name: 'Island', capital: 'Reykjavík' }, points: [{ name: 'Reykjavík', lonLat: [-21.935, 64.1475] }] }, // Q189
    { id: 'IL', fields: { name: 'Israel', capital: 'Jerusalem' }, points: [{ name: 'Jerusalem', lonLat: [35.2342, 31.7767] }] }, // Q801
    { id: 'IT', fields: { name: 'Italien', capital: 'Rom' }, points: [{ name: 'Rom', lonLat: [12.4828, 41.8931] }] }, // Q38
    { id: 'JM', fields: { name: 'Jamaika', capital: 'Kingston' }, points: [{ name: 'Kingston', lonLat: [-76.7931, 17.9714] }] }, // Q766
    { id: 'JP', fields: { name: 'Japan', capital: 'Tokio' }, points: [{ name: 'Tokio', lonLat: [139.6917, 35.6894] }] }, // Q17
    { id: 'YE', fields: { name: 'Jemen', capital: 'Aden / Sanaa' }, points: [{ name: 'Aden', lonLat: [45.0333, 12.8] }, { name: 'Sanaa', lonLat: [44.2, 15.35] }] }, // Q805
    { id: 'JO', fields: { name: 'Jordanien', capital: 'Amman' }, points: [{ name: 'Amman', lonLat: [35.9297, 31.9405] }] }, // Q810
    { id: 'KH', fields: { name: 'Kambodscha', capital: 'Phnom Penh' }, points: [{ name: 'Phnom Penh', lonLat: [104.921, 11.5696] }] }, // Q424
    { id: 'CM', fields: { name: 'Kamerun', capital: 'Yaoundé' }, points: [{ name: 'Yaoundé', lonLat: [11.5181, 3.8578] }] }, // Q1009
    { id: 'CA', fields: { name: 'Kanada', capital: 'Ottawa' }, points: [{ name: 'Ottawa', lonLat: [-75.695, 45.4247] }] }, // Q16
    { id: 'CV', fields: { name: 'Kap Verde', capital: 'Praia' }, points: [{ name: 'Praia', lonLat: [-23.5092, 14.9177] }] }, // Q1011
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' }, points: [{ name: 'Astana', lonLat: [71.4333, 51.1333] }] }, // Q232
    { id: 'QA', fields: { name: 'Katar', capital: 'Doha' }, points: [{ name: 'Doha', lonLat: [51.5294, 25.2861] }] }, // Q846
    { id: 'KE', fields: { name: 'Kenia', capital: 'Nairobi' }, points: [{ name: 'Nairobi', lonLat: [36.8172, -1.2864] }] }, // Q114
    { id: 'KG', fields: { name: 'Kirgisistan', capital: 'Bischkek' }, points: [{ name: 'Bischkek', lonLat: [74.5667, 42.8667] }] }, // Q813
    { id: 'KI', fields: { name: 'Kiribati', capital: 'South Tarawa' }, points: [{ name: 'South Tarawa', lonLat: [172.9667, 1.3333] }] }, // Q710
    { id: 'CO', fields: { name: 'Kolumbien', capital: 'Bogotá' }, points: [{ name: 'Bogotá', lonLat: [-74.0817, 4.6097] }] }, // Q739
    { id: 'KM', fields: { name: 'Komoren', capital: 'Moroni' }, points: [{ name: 'Moroni', lonLat: [43.2536, -11.7036] }] }, // Q970
    { id: 'XK', fields: { name: 'Kosovo', capital: 'Pristina' }, points: [{ name: 'Pristina', lonLat: [21.1667, 42.6667] }] }, // Q1246
    { id: 'HR', fields: { name: 'Kroatien', capital: 'Zagreb' }, points: [{ name: 'Zagreb', lonLat: [15.9772, 45.8131] }] }, // Q224
    { id: 'CU', fields: { name: 'Kuba', capital: 'Havanna' }, points: [{ name: 'Havanna', lonLat: [-82.3589, 23.1367] }] }, // Q241
    { id: 'KW', fields: { name: 'Kuwait', capital: 'Kuweit-Stadt' }, points: [{ name: 'Kuweit-Stadt', lonLat: [47.98, 29.375] }] }, // Q817
    { id: 'LA', fields: { name: 'Laos', capital: 'Vientiane' }, points: [{ name: 'Vientiane', lonLat: [102.63, 17.98] }] }, // Q819
    { id: 'LS', fields: { name: 'Lesotho', capital: 'Maseru' }, points: [{ name: 'Maseru', lonLat: [27.48, -29.31] }] }, // Q1013
    { id: 'LV', fields: { name: 'Lettland', capital: 'Riga' }, points: [{ name: 'Riga', lonLat: [24.1069, 56.9475] }] }, // Q211
    { id: 'LB', fields: { name: 'Libanon', capital: 'Beirut' }, points: [{ name: 'Beirut', lonLat: [35.5131, 33.8869] }] }, // Q822
    { id: 'LR', fields: { name: 'Liberia', capital: 'Monrovia' }, points: [{ name: 'Monrovia', lonLat: [-10.8047, 6.3106] }] }, // Q1014
    { id: 'LY', fields: { name: 'Libyen', capital: 'Tripolis' }, points: [{ name: 'Tripolis', lonLat: [13.1875, 32.8875] }] }, // Q1016
    { id: 'LI', fields: { name: 'Liechtenstein', capital: 'Vaduz' }, points: [{ name: 'Vaduz', lonLat: [9.5222, 47.1406] }] }, // Q347
    { id: 'LT', fields: { name: 'Litauen', capital: 'Vilnius' }, points: [{ name: 'Vilnius', lonLat: [25.28, 54.6872] }] }, // Q37
    { id: 'LU', fields: { name: 'Luxemburg', capital: 'Luxemburg' }, points: [{ name: 'Luxemburg', lonLat: [6.13, 49.6114] }] }, // Q32
    { id: 'MG', fields: { name: 'Madagaskar', capital: 'Antananarivo' }, points: [{ name: 'Antananarivo', lonLat: [47.525, -18.91] }] }, // Q1019
    { id: 'MW', fields: { name: 'Malawi', capital: 'Lilongwe' }, points: [{ name: 'Lilongwe', lonLat: [33.7681, -13.9864] }] }, // Q1020
    { id: 'MY', fields: { name: 'Malaysia', capital: 'Kuala Lumpur' }, points: [{ name: 'Kuala Lumpur', lonLat: [101.6953, 3.1478] }] }, // Q833
    { id: 'MV', fields: { name: 'Malediven', capital: 'Malé' }, points: [{ name: 'Malé', lonLat: [73.5083, 4.175] }] }, // Q826
    { id: 'ML', fields: { name: 'Mali', capital: 'Bamako' }, points: [{ name: 'Bamako', lonLat: [-7.9922, 12.6458] }] }, // Q912
    { id: 'MT', fields: { name: 'Malta', capital: 'Valletta' }, points: [{ name: 'Valletta', lonLat: [14.5125, 35.8978] }] }, // Q233
    { id: 'MA', fields: { name: 'Marokko', capital: 'Rabat' }, points: [{ name: 'Rabat', lonLat: [-6.8414, 34.0211] }] }, // Q1028
    { id: 'MH', fields: { name: 'Marshallinseln', capital: 'Majuro' }, points: [{ name: 'Majuro', lonLat: [171.3802, 7.0918] }] }, // Q709
    { id: 'MR', fields: { name: 'Mauretanien', capital: 'Nouakchott' }, points: [{ name: 'Nouakchott', lonLat: [-15.9785, 18.0858] }] }, // Q1025
    { id: 'MU', fields: { name: 'Mauritius', capital: 'Port Louis' }, points: [{ name: 'Port Louis', lonLat: [57.4989, -20.1619] }] }, // Q1027
    { id: 'MX', fields: { name: 'Mexiko', capital: 'Mexiko-Stadt' }, points: [{ name: 'Mexiko-Stadt', lonLat: [-99.1359, 19.3538] }] }, // Q96
    { id: 'MD', fields: { name: 'Moldau', capital: 'Kischinau' }, points: [{ name: 'Kischinau', lonLat: [28.8353, 47.0228] }] }, // Q217
    { id: 'MC', fields: { name: 'Monaco', capital: 'Monaco' }, points: [{ name: 'Monaco', lonLat: [7.42, 43.7311] }] }, // Q235
    { id: 'MN', fields: { name: 'Mongolei', capital: 'Ulaanbaatar' }, points: [{ name: 'Ulaanbaatar', lonLat: [106.9055, 47.9214] }] }, // Q711
    { id: 'ME', fields: { name: 'Montenegro', capital: 'Podgorica' }, points: [{ name: 'Podgorica', lonLat: [19.2628, 42.4414] }] }, // Q236
    { id: 'MZ', fields: { name: 'Mosambik', capital: 'Maputo' }, points: [{ name: 'Maputo', lonLat: [32.5733, -25.9689] }] }, // Q1029
    { id: 'MM', fields: { name: 'Myanmar', capital: 'Naypyidaw' }, points: [{ name: 'Naypyidaw', lonLat: [96.115, 19.7475] }] }, // Q836
    { id: 'NA', fields: { name: 'Namibia', capital: 'Windhoek' }, points: [{ name: 'Windhoek', lonLat: [17.0836, -22.57] }] }, // Q1030
    { id: 'NR', fields: { name: 'Nauru', capital: 'Yaren' }, points: [{ name: 'Yaren', lonLat: [166.9209, -0.5477] }] }, // Q697
    { id: 'NP', fields: { name: 'Nepal', capital: 'Kathmandu' }, points: [{ name: 'Kathmandu', lonLat: [85.32, 27.71] }] }, // Q837
    { id: 'NZ', fields: { name: 'Neuseeland', capital: 'Wellington' }, points: [{ name: 'Wellington', lonLat: [174.7772, -41.2889] }] }, // Q664
    { id: 'NI', fields: { name: 'Nicaragua', capital: 'Managua' }, points: [{ name: 'Managua', lonLat: [-86.2737, 12.1547] }] }, // Q811
    { id: 'NL', fields: { name: 'Niederlande', capital: 'Amsterdam' }, points: [{ name: 'Amsterdam', lonLat: [4.8833, 52.3667] }] }, // Q55
    { id: 'NE', fields: { name: 'Niger', capital: 'Niamey' }, points: [{ name: 'Niamey', lonLat: [2.1175, 13.515] }] }, // Q1032
    { id: 'NG', fields: { name: 'Nigeria', capital: 'Abuja' }, points: [{ name: 'Abuja', lonLat: [7.4914, 9.0556] }] }, // Q1033
    { id: 'NU', fields: { name: 'Niue', capital: 'Alofi' }, points: [{ name: 'Alofi', lonLat: [-169.921, -19.056] }] }, // Q34020
    { id: 'KP', fields: { name: 'Nordkorea', capital: 'Pjöngjang' }, points: [{ name: 'Pjöngjang', lonLat: [125.7475, 39.0167] }] }, // Q423
    { id: 'MK', fields: { name: 'Nordmazedonien', capital: 'Skopje' }, points: [{ name: 'Skopje', lonLat: [21.4317, 41.9961] }] }, // Q221
    { id: 'NO', fields: { name: 'Norwegen', capital: 'Oslo' }, points: [{ name: 'Oslo', lonLat: [10.7389, 59.9133] }] }, // Q20
    { id: 'OM', fields: { name: 'Oman', capital: 'Maskat' }, points: [{ name: 'Maskat', lonLat: [58.5922, 23.6139] }] }, // Q842
    { id: 'AT', fields: { name: 'Österreich', capital: 'Wien' }, points: [{ name: 'Wien', lonLat: [16.3725, 48.2083] }] }, // Q40
    { id: 'TL', fields: { name: 'Osttimor', capital: 'Dili' }, points: [{ name: 'Dili', lonLat: [125.5783, -8.5536] }] }, // Q574
    { id: 'PK', fields: { name: 'Pakistan', capital: 'Islamabad' }, points: [{ name: 'Islamabad', lonLat: [73.0369, 33.6989] }] }, // Q843
    { id: 'PS', fields: { name: 'Palästina', capital: 'Ostjerusalem / Ramallah' }, points: [{ name: 'Ostjerusalem', lonLat: [35.2339, 31.7834] }, { name: 'Ramallah', lonLat: [35.2017, 31.8969] }] }, // Q219060
    { id: 'PW', fields: { name: 'Palau', capital: 'Ngerulmud' }, points: [{ name: 'Ngerulmud', lonLat: [134.6242, 7.5006] }] }, // Q695
    { id: 'PA', fields: { name: 'Panama', capital: 'Panama-Stadt' }, points: [{ name: 'Panama-Stadt', lonLat: [-79.5347, 8.9711] }] }, // Q804
    { id: 'PG', fields: { name: 'Papua-Neuguinea', capital: 'Port Moresby' }, points: [{ name: 'Port Moresby', lonLat: [147.1494, -9.4789] }] }, // Q691
    { id: 'PY', fields: { name: 'Paraguay', capital: 'Asunción' }, points: [{ name: 'Asunción', lonLat: [-57.6344, -25.28] }] }, // Q733
    { id: 'PE', fields: { name: 'Peru', capital: 'Lima' }, points: [{ name: 'Lima', lonLat: [-77.0375, -12.06] }] }, // Q419
    { id: 'PH', fields: { name: 'Philippinen', capital: 'Manila' }, points: [{ name: 'Manila', lonLat: [120.9772, 14.5958] }] }, // Q928
    { id: 'PL', fields: { name: 'Polen', capital: 'Warschau' }, points: [{ name: 'Warschau', lonLat: [21.0111, 52.23] }] }, // Q36
    { id: 'PT', fields: { name: 'Portugal', capital: 'Lissabon' }, points: [{ name: 'Lissabon', lonLat: [-9.139, 38.708] }] }, // Q45
    { id: 'CG', fields: { name: 'Republik Kongo', capital: 'Brazzaville' }, points: [{ name: 'Brazzaville', lonLat: [15.2711, -4.2694] }] }, // Q971
    { id: 'RW', fields: { name: 'Ruanda', capital: 'Kigali' }, points: [{ name: 'Kigali', lonLat: [30.115, -1.9525] }] }, // Q1037
    { id: 'RO', fields: { name: 'Rumänien', capital: 'Bukarest' }, points: [{ name: 'Bukarest', lonLat: [26.0978, 44.4134] }] }, // Q218
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' }, points: [{ name: 'Moskau', lonLat: [37.6175, 55.7506] }] }, // Q159
    { id: 'SB', fields: { name: 'Salomonen', capital: 'Honiara' }, points: [{ name: 'Honiara', lonLat: [159.95, -9.4333] }] }, // Q685
    { id: 'ZM', fields: { name: 'Sambia', capital: 'Lusaka' }, points: [{ name: 'Lusaka', lonLat: [28.2833, -15.4167] }] }, // Q953
    { id: 'WS', fields: { name: 'Samoa', capital: 'Apia' }, points: [{ name: 'Apia', lonLat: [-171.8333, -13.8333] }] }, // Q683
    { id: 'SM', fields: { name: 'San Marino', capital: 'San Marino' }, points: [{ name: 'San Marino', lonLat: [12.4485, 43.932] }] }, // Q238
    { id: 'ST', fields: { name: 'São Tomé und Príncipe', capital: 'São Tomé' }, points: [{ name: 'São Tomé', lonLat: [6.7283, 0.3375] }] }, // Q1039
    { id: 'SA', fields: { name: 'Saudi-Arabien', capital: 'Riad' }, points: [{ name: 'Riad', lonLat: [46.715, 24.6383] }] }, // Q851
    { id: 'SE', fields: { name: 'Schweden', capital: 'Stockholm' }, points: [{ name: 'Stockholm', lonLat: [18.0686, 59.3294] }] }, // Q34
    { id: 'CH', fields: { name: 'Schweiz', capital: 'Bern' }, points: [{ name: 'Bern', lonLat: [7.4474, 46.948] }] }, // Q39
    { id: 'SN', fields: { name: 'Senegal', capital: 'Dakar' }, points: [{ name: 'Dakar', lonLat: [-17.432, 14.6726] }] }, // Q1041
    { id: 'RS', fields: { name: 'Serbien', capital: 'Belgrad' }, points: [{ name: 'Belgrad', lonLat: [20.4569, 44.8178] }] }, // Q403
    { id: 'SC', fields: { name: 'Seychellen', capital: 'Victoria' }, points: [{ name: 'Victoria', lonLat: [55.4544, -4.6236] }] }, // Q1042
    { id: 'SL', fields: { name: 'Sierra Leone', capital: 'Freetown' }, points: [{ name: 'Freetown', lonLat: [-13.2356, 8.4872] }] }, // Q1044
    { id: 'ZW', fields: { name: 'Simbabwe', capital: 'Harare' }, points: [{ name: 'Harare', lonLat: [31.0522, -17.8292] }] }, // Q954
    { id: 'SG', fields: { name: 'Singapur', capital: 'Singapur' }, points: [{ name: 'Singapur', lonLat: [103.8, 1.3] }] }, // Q334
    { id: 'SX', fields: { name: 'Sint Maarten', capital: 'Philipsburg' }, points: [{ name: 'Philipsburg', lonLat: [-63.0433, 18.0242] }] }, // Q26273
    { id: 'SK', fields: { name: 'Slowakei', capital: 'Bratislava' }, points: [{ name: 'Bratislava', lonLat: [17.1093, 48.1517] }] }, // Q214
    { id: 'SI', fields: { name: 'Slowenien', capital: 'Ljubljana' }, points: [{ name: 'Ljubljana', lonLat: [14.5061, 46.0514] }] }, // Q215
    { id: 'SO', fields: { name: 'Somalia', capital: 'Mogadischu' }, points: [{ name: 'Mogadischu', lonLat: [45.3419, 2.0392] }] }, // Q1045
    { id: 'ES', fields: { name: 'Spanien', capital: 'Madrid' }, points: [{ name: 'Madrid', lonLat: [-3.7033, 40.4169] }] }, // Q29
    { id: 'LK', fields: { name: 'Sri Lanka', capital: 'Colombo / Sri Jayewardenepura Kotte' }, points: [{ name: 'Colombo', lonLat: [79.8606, 6.9267] }, { name: 'Sri Jayewardenepura Kotte', lonLat: [79.9164, 6.9] }] }, // Q854
    { id: 'KN', fields: { name: 'St. Kitts und Nevis', capital: 'Basseterre' }, points: [{ name: 'Basseterre', lonLat: [-62.7342, 17.2983] }] }, // Q763
    { id: 'LC', fields: { name: 'St. Lucia', capital: 'Castries' }, points: [{ name: 'Castries', lonLat: [-60.9894, 14.0108] }] }, // Q760
    { id: 'VC', fields: { name: 'St. Vincent und die Grenadinen', capital: 'Kingstown' }, points: [{ name: 'Kingstown', lonLat: [-61.2274, 13.1553] }] }, // Q757
    { id: 'ZA', fields: { name: 'Südafrika', capital: 'Bloemfontein / Kapstadt / Pretoria' }, points: [{ name: 'Bloemfontein', lonLat: [26.2167, -29.1] }, { name: 'Kapstadt', lonLat: [18.4239, -33.9253] }, { name: 'Pretoria', lonLat: [28.1881, -25.7464] }] }, // Q258
    { id: 'SD', fields: { name: 'Sudan', capital: 'Chartum' }, points: [{ name: 'Chartum', lonLat: [32.5265, 15.6031] }] }, // Q1049
    { id: 'KR', fields: { name: 'Südkorea', capital: 'Seoul' }, points: [{ name: 'Seoul', lonLat: [126.99, 37.56] }] }, // Q884
    { id: 'SS', fields: { name: 'Südsudan', capital: 'Juba' }, points: [{ name: 'Juba', lonLat: [31.5825, 4.8539] }] }, // Q958
    { id: 'SR', fields: { name: 'Suriname', capital: 'Paramaribo' }, points: [{ name: 'Paramaribo', lonLat: [-55.1667, 5.8667] }] }, // Q730
    { id: 'SY', fields: { name: 'Syrien', capital: 'Damaskus' }, points: [{ name: 'Damaskus', lonLat: [36.292, 33.513] }] }, // Q858
    { id: 'TJ', fields: { name: 'Tadschikistan', capital: 'Duschanbe' }, points: [{ name: 'Duschanbe', lonLat: [68.7864, 38.5731] }] }, // Q863
    { id: 'TW', fields: { name: 'Taiwan', capital: 'Taipeh' }, points: [{ name: 'Taipeh', lonLat: [121.5625, 25.0375] }] }, // Q865
    { id: 'TZ', fields: { name: 'Tansania', capital: 'Dodoma' }, points: [{ name: 'Dodoma', lonLat: [35.746, -6.1835] }] }, // Q924
    { id: 'TH', fields: { name: 'Thailand', capital: 'Bangkok' }, points: [{ name: 'Bangkok', lonLat: [100.5167, 13.75] }] }, // Q869
    { id: 'TG', fields: { name: 'Togo', capital: 'Lomé' }, points: [{ name: 'Lomé', lonLat: [1.2158, 6.13] }] }, // Q945
    { id: 'TO', fields: { name: 'Tonga', capital: 'Nukuʻalofa' }, points: [{ name: 'Nukuʻalofa', lonLat: [-175.2018, -21.1343] }] }, // Q678
    { id: 'TT', fields: { name: 'Trinidad und Tobago', capital: 'Port of Spain' }, points: [{ name: 'Port of Spain', lonLat: [-61.5167, 10.6667] }] }, // Q754
    { id: 'TD', fields: { name: 'Tschad', capital: 'N’Djamena' }, points: [{ name: 'N’Djamena', lonLat: [15.05, 12.11] }] }, // Q657
    { id: 'CZ', fields: { name: 'Tschechien', capital: 'Prag' }, points: [{ name: 'Prag', lonLat: [14.4214, 50.0875] }] }, // Q213
    { id: 'TN', fields: { name: 'Tunesien', capital: 'Tunis' }, points: [{ name: 'Tunis', lonLat: [10.18, 36.8008] }] }, // Q948
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' }, points: [{ name: 'Ankara', lonLat: [32.8387, 39.9358] }] }, // Q43
    { id: 'TM', fields: { name: 'Turkmenistan', capital: 'Aşgabat' }, points: [{ name: 'Aşgabat', lonLat: [58.3833, 37.95] }] }, // Q874
    { id: 'TV', fields: { name: 'Tuvalu', capital: 'Funafuti' }, points: [{ name: 'Funafuti', lonLat: [179.1174, -8.5048] }] }, // Q672
    { id: 'UG', fields: { name: 'Uganda', capital: 'Kampala' }, points: [{ name: 'Kampala', lonLat: [32.5811, 0.3136] }] }, // Q1036
    { id: 'UA', fields: { name: 'Ukraine', capital: 'Kiew' }, points: [{ name: 'Kiew', lonLat: [30.5236, 50.45] }] }, // Q212
    { id: 'HU', fields: { name: 'Ungarn', capital: 'Budapest' }, points: [{ name: 'Budapest', lonLat: [19.0408, 47.4983] }] }, // Q28
    { id: 'UY', fields: { name: 'Uruguay', capital: 'Montevideo' }, points: [{ name: 'Montevideo', lonLat: [-56.1913, -34.9059] }] }, // Q77
    { id: 'UZ', fields: { name: 'Usbekistan', capital: 'Taschkent' }, points: [{ name: 'Taschkent', lonLat: [69.2797, 41.3111] }] }, // Q265
    { id: 'VU', fields: { name: 'Vanuatu', capital: 'Port Vila' }, points: [{ name: 'Port Vila', lonLat: [168.3167, -17.7333] }] }, // Q686
    { id: 'VA', fields: { name: 'Vatikanstadt', capital: 'Vatikanstadt' }, points: [{ name: 'Vatikanstadt', lonLat: [12.453, 41.904] }] }, // Q237
    { id: 'VE', fields: { name: 'Venezuela', capital: 'Caracas' }, points: [{ name: 'Caracas', lonLat: [-66.9144, 10.5061] }] }, // Q717
    { id: 'AE', fields: { name: 'Vereinigte Arabische Emirate', capital: 'Abu Dhabi' }, points: [{ name: 'Abu Dhabi', lonLat: [54.3969, 24.4511] }] }, // Q878
    { id: 'US', fields: { name: 'Vereinigte Staaten', capital: 'Washington, D.C.' }, points: [{ name: 'Washington, D.C.', lonLat: [-77.0367, 38.895] }] }, // Q30
    { id: 'GB', fields: { name: 'Vereinigtes Königreich', capital: 'London' }, points: [{ name: 'London', lonLat: [-0.1275, 51.5072] }] }, // Q145
    { id: 'VN', fields: { name: 'Vietnam', capital: 'Hanoi' }, points: [{ name: 'Hanoi', lonLat: [105.8412, 21.0245] }] }, // Q881
    { id: 'CN', fields: { name: 'Volksrepublik China', capital: 'Peking' }, points: [{ name: 'Peking', lonLat: [116.4075, 39.904] }] }, // Q148
    { id: 'CF', fields: { name: 'Zentralafrikanische Republik', capital: 'Bangui' }, points: [{ name: 'Bangui', lonLat: [18.5628, 4.3733] }] }, // Q929
    { id: 'CY', fields: { name: 'Zypern', capital: 'Nikosia' }, points: [{ name: 'Nikosia', lonLat: [33.365, 35.1725] }] }, // Q229
  ],
}

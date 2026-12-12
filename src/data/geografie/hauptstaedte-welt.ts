// Automatisch erzeugt von scripts/import-hauptstaedte.ts am 2026-12-12.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:hauptstaedte` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteWelt: Collection = {
  id: 'hauptstaedte-welt',
  sector: 'geografie',
  title: 'Hauptstädte der Welt',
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
    id: 'welt',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
    { id: 'AF', fields: { name: 'Afghanistan', capital: 'Kabul' } }, // Q889
    { id: 'EG', fields: { name: 'Ägypten', capital: 'Kairo' } }, // Q79
    { id: 'AL', fields: { name: 'Albanien', capital: 'Tirana' } }, // Q222
    { id: 'DZ', fields: { name: 'Algerien', capital: 'Algier' } }, // Q262
    { id: 'AD', fields: { name: 'Andorra', capital: 'Andorra la Vella' } }, // Q228
    { id: 'AO', fields: { name: 'Angola', capital: 'Luanda' } }, // Q916
    { id: 'AG', fields: { name: 'Antigua und Barbuda', capital: 'St. John\'s' } }, // Q781
    { id: 'GQ', fields: { name: 'Äquatorialguinea', capital: 'Ciudad de la Paz' } }, // Q983
    { id: 'AR', fields: { name: 'Argentinien', capital: 'Buenos Aires' } }, // Q414
    { id: 'AM', fields: { name: 'Armenien', capital: 'Jerewan' } }, // Q399
    { id: 'AW', fields: { name: 'Aruba', capital: 'Oranjestad' } }, // Q21203
    { id: 'AZ', fields: { name: 'Aserbaidschan', capital: 'Baku' } }, // Q227
    { id: 'ET', fields: { name: 'Äthiopien', capital: 'Addis Abeba' } }, // Q115
    { id: 'AU', fields: { name: 'Australien', capital: 'Canberra' } }, // Q408
    { id: 'BS', fields: { name: 'Bahamas', capital: 'Nassau' } }, // Q778
    { id: 'BH', fields: { name: 'Bahrain', capital: 'Manama' } }, // Q398
    { id: 'BD', fields: { name: 'Bangladesch', capital: 'Dhaka' } }, // Q902
    { id: 'BB', fields: { name: 'Barbados', capital: 'Bridgetown' } }, // Q244
    { id: 'BY', fields: { name: 'Belarus', capital: 'Minsk' } }, // Q184
    { id: 'BE', fields: { name: 'Belgien', capital: 'Brüssel' } }, // Q31
    { id: 'BZ', fields: { name: 'Belize', capital: 'Belmopan' } }, // Q242
    { id: 'BJ', fields: { name: 'Benin', capital: 'Porto-Novo' } }, // Q962
    { id: 'BT', fields: { name: 'Bhutan', capital: 'Thimphu' } }, // Q917
    { id: 'BO', fields: { name: 'Bolivien', capital: 'La Paz / Sucre' } }, // Q750
    { id: 'BA', fields: { name: 'Bosnien und Herzegowina', capital: 'Sarajevo' } }, // Q225
    { id: 'BW', fields: { name: 'Botswana', capital: 'Gaborone' } }, // Q963
    { id: 'BR', fields: { name: 'Brasilien', capital: 'Brasília' } }, // Q155
    { id: 'BN', fields: { name: 'Brunei', capital: 'Bandar Seri Begawan' } }, // Q921
    { id: 'BG', fields: { name: 'Bulgarien', capital: 'Sofia' } }, // Q219
    { id: 'BF', fields: { name: 'Burkina Faso', capital: 'Ouagadougou' } }, // Q965
    { id: 'BI', fields: { name: 'Burundi', capital: 'Gitega' } }, // Q967
    { id: 'CL', fields: { name: 'Chile', capital: 'Santiago de Chile' } }, // Q298
    { id: 'CK', fields: { name: 'Cookinseln', capital: 'Avarua' } }, // Q26988
    { id: 'CR', fields: { name: 'Costa Rica', capital: 'San José' } }, // Q800
    { id: 'CW', fields: { name: 'Curaçao', capital: 'Willemstad' } }, // Q25279
    { id: 'DK', fields: { name: 'Dänemark', capital: 'Kopenhagen' } }, // Q35
    { id: 'CD', fields: { name: 'Demokratische Republik Kongo', capital: 'Kinshasa' } }, // Q974
    { id: 'DE', fields: { name: 'Deutschland', capital: 'Berlin' } }, // Q183
    { id: 'DM', fields: { name: 'Dominica', capital: 'Roseau' } }, // Q784
    { id: 'DO', fields: { name: 'Dominikanische Republik', capital: 'Santo Domingo' } }, // Q786
    { id: 'DJ', fields: { name: 'Dschibuti', capital: 'Dschibuti' } }, // Q977
    { id: 'EC', fields: { name: 'Ecuador', capital: 'Quito' } }, // Q736
    { id: 'SV', fields: { name: 'El Salvador', capital: 'San Salvador' } }, // Q792
    { id: 'CI', fields: { name: 'Elfenbeinküste', capital: 'Yamoussoukro' } }, // Q1008
    { id: 'ER', fields: { name: 'Eritrea', capital: 'Asmara' } }, // Q986
    { id: 'EE', fields: { name: 'Estland', capital: 'Tallinn' } }, // Q191
    { id: 'SZ', fields: { name: 'Eswatini', capital: 'Lobamba / Mbabane' } }, // Q1050
    { id: 'FJ', fields: { name: 'Fidschi', capital: 'Suva' } }, // Q712
    { id: 'FI', fields: { name: 'Finnland', capital: 'Helsinki' } }, // Q33
    { id: 'FM', fields: { name: 'Föderierte Staaten von Mikronesien', capital: 'Palikir' } }, // Q702
    { id: 'FR', fields: { name: 'Frankreich', capital: 'Paris' } }, // Q142
    { id: 'GA', fields: { name: 'Gabun', capital: 'Libreville' } }, // Q1000
    { id: 'GM', fields: { name: 'Gambia', capital: 'Banjul' } }, // Q1005
    { id: 'GE', fields: { name: 'Georgien', capital: 'Tiflis' } }, // Q230
    { id: 'GH', fields: { name: 'Ghana', capital: 'Accra' } }, // Q117
    { id: 'GD', fields: { name: 'Grenada', capital: 'St. George’s' } }, // Q769
    { id: 'GR', fields: { name: 'Griechenland', capital: 'Athen' } }, // Q41
    { id: 'GT', fields: { name: 'Guatemala', capital: 'Guatemala-Stadt' } }, // Q774
    { id: 'GN', fields: { name: 'Guinea', capital: 'Conakry' } }, // Q1006
    { id: 'GW', fields: { name: 'Guinea-Bissau', capital: 'Bissau' } }, // Q1007
    { id: 'GY', fields: { name: 'Guyana', capital: 'Georgetown' } }, // Q734
    { id: 'HT', fields: { name: 'Haiti', capital: 'Port-au-Prince' } }, // Q790
    { id: 'HN', fields: { name: 'Honduras', capital: 'Tegucigalpa' } }, // Q783
    { id: 'IN', fields: { name: 'Indien', capital: 'Neu-Delhi' } }, // Q668
    { id: 'ID', fields: { name: 'Indonesien', capital: 'Jakarta' } }, // Q252
    { id: 'IQ', fields: { name: 'Irak', capital: 'Bagdad' } }, // Q796
    { id: 'IR', fields: { name: 'Iran', capital: 'Teheran' } }, // Q794
    { id: 'IE', fields: { name: 'Irland', capital: 'Dublin' } }, // Q27
    { id: 'IS', fields: { name: 'Island', capital: 'Reykjavík' } }, // Q189
    { id: 'IL', fields: { name: 'Israel', capital: 'Jerusalem' } }, // Q801
    { id: 'IT', fields: { name: 'Italien', capital: 'Rom' } }, // Q38
    { id: 'JM', fields: { name: 'Jamaika', capital: 'Kingston' } }, // Q766
    { id: 'JP', fields: { name: 'Japan', capital: 'Tokio' } }, // Q17
    { id: 'YE', fields: { name: 'Jemen', capital: 'Aden / Sanaa' } }, // Q805
    { id: 'JO', fields: { name: 'Jordanien', capital: 'Amman' } }, // Q810
    { id: 'KH', fields: { name: 'Kambodscha', capital: 'Phnom Penh' } }, // Q424
    { id: 'CM', fields: { name: 'Kamerun', capital: 'Yaoundé' } }, // Q1009
    { id: 'CA', fields: { name: 'Kanada', capital: 'Ottawa' } }, // Q16
    { id: 'CV', fields: { name: 'Kap Verde', capital: 'Praia' } }, // Q1011
    { id: 'KZ', fields: { name: 'Kasachstan', capital: 'Astana' } }, // Q232
    { id: 'QA', fields: { name: 'Katar', capital: 'Doha' } }, // Q846
    { id: 'KE', fields: { name: 'Kenia', capital: 'Nairobi' } }, // Q114
    { id: 'KG', fields: { name: 'Kirgisistan', capital: 'Bischkek' } }, // Q813
    { id: 'KI', fields: { name: 'Kiribati', capital: 'South Tarawa' } }, // Q710
    { id: 'CO', fields: { name: 'Kolumbien', capital: 'Bogotá' } }, // Q739
    { id: 'KM', fields: { name: 'Komoren', capital: 'Moroni' } }, // Q970
    { id: 'XK', fields: { name: 'Kosovo', capital: 'Pristina' } }, // Q1246
    { id: 'HR', fields: { name: 'Kroatien', capital: 'Zagreb' } }, // Q224
    { id: 'CU', fields: { name: 'Kuba', capital: 'Havanna' } }, // Q241
    { id: 'KW', fields: { name: 'Kuwait', capital: 'Kuweit-Stadt' } }, // Q817
    { id: 'LA', fields: { name: 'Laos', capital: 'Vientiane' } }, // Q819
    { id: 'LS', fields: { name: 'Lesotho', capital: 'Maseru' } }, // Q1013
    { id: 'LV', fields: { name: 'Lettland', capital: 'Riga' } }, // Q211
    { id: 'LB', fields: { name: 'Libanon', capital: 'Beirut' } }, // Q822
    { id: 'LR', fields: { name: 'Liberia', capital: 'Monrovia' } }, // Q1014
    { id: 'LY', fields: { name: 'Libyen', capital: 'Tripolis' } }, // Q1016
    { id: 'LI', fields: { name: 'Liechtenstein', capital: 'Vaduz' } }, // Q347
    { id: 'LT', fields: { name: 'Litauen', capital: 'Vilnius' } }, // Q37
    { id: 'LU', fields: { name: 'Luxemburg', capital: 'Luxemburg' } }, // Q32
    { id: 'MG', fields: { name: 'Madagaskar', capital: 'Antananarivo' } }, // Q1019
    { id: 'MW', fields: { name: 'Malawi', capital: 'Lilongwe' } }, // Q1020
    { id: 'MY', fields: { name: 'Malaysia', capital: 'Kuala Lumpur' } }, // Q833
    { id: 'MV', fields: { name: 'Malediven', capital: 'Malé' } }, // Q826
    { id: 'ML', fields: { name: 'Mali', capital: 'Bamako' } }, // Q912
    { id: 'MT', fields: { name: 'Malta', capital: 'Valletta' } }, // Q233
    { id: 'MA', fields: { name: 'Marokko', capital: 'Rabat' } }, // Q1028
    { id: 'MH', fields: { name: 'Marshallinseln', capital: 'Majuro' } }, // Q709
    { id: 'MR', fields: { name: 'Mauretanien', capital: 'Nouakchott' } }, // Q1025
    { id: 'MU', fields: { name: 'Mauritius', capital: 'Port Louis' } }, // Q1027
    { id: 'MX', fields: { name: 'Mexiko', capital: 'Mexiko-Stadt' } }, // Q96
    { id: 'MD', fields: { name: 'Moldau', capital: 'Kischinau' } }, // Q217
    { id: 'MC', fields: { name: 'Monaco', capital: 'Monaco' } }, // Q235
    { id: 'MN', fields: { name: 'Mongolei', capital: 'Ulaanbaatar' } }, // Q711
    { id: 'ME', fields: { name: 'Montenegro', capital: 'Podgorica' } }, // Q236
    { id: 'MZ', fields: { name: 'Mosambik', capital: 'Maputo' } }, // Q1029
    { id: 'MM', fields: { name: 'Myanmar', capital: 'Naypyidaw' } }, // Q836
    { id: 'NA', fields: { name: 'Namibia', capital: 'Windhoek' } }, // Q1030
    { id: 'NR', fields: { name: 'Nauru', capital: 'Yaren' } }, // Q697
    { id: 'NP', fields: { name: 'Nepal', capital: 'Kathmandu' } }, // Q837
    { id: 'NZ', fields: { name: 'Neuseeland', capital: 'Wellington' } }, // Q664
    { id: 'NI', fields: { name: 'Nicaragua', capital: 'Managua' } }, // Q811
    { id: 'NL', fields: { name: 'Niederlande', capital: 'Amsterdam' } }, // Q55
    { id: 'NE', fields: { name: 'Niger', capital: 'Niamey' } }, // Q1032
    { id: 'NG', fields: { name: 'Nigeria', capital: 'Abuja' } }, // Q1033
    { id: 'NU', fields: { name: 'Niue', capital: 'Alofi' } }, // Q34020
    { id: 'KP', fields: { name: 'Nordkorea', capital: 'Pjöngjang' } }, // Q423
    { id: 'MK', fields: { name: 'Nordmazedonien', capital: 'Skopje' } }, // Q221
    { id: 'NO', fields: { name: 'Norwegen', capital: 'Oslo' } }, // Q20
    { id: 'OM', fields: { name: 'Oman', capital: 'Maskat' } }, // Q842
    { id: 'AT', fields: { name: 'Österreich', capital: 'Wien' } }, // Q40
    { id: 'TL', fields: { name: 'Osttimor', capital: 'Dili' } }, // Q574
    { id: 'PK', fields: { name: 'Pakistan', capital: 'Islamabad' } }, // Q843
    { id: 'PS', fields: { name: 'Palästina', capital: 'Ostjerusalem / Ramallah' } }, // Q219060
    { id: 'PW', fields: { name: 'Palau', capital: 'Ngerulmud' } }, // Q695
    { id: 'PA', fields: { name: 'Panama', capital: 'Panama-Stadt' } }, // Q804
    { id: 'PG', fields: { name: 'Papua-Neuguinea', capital: 'Port Moresby' } }, // Q691
    { id: 'PY', fields: { name: 'Paraguay', capital: 'Asunción' } }, // Q733
    { id: 'PE', fields: { name: 'Peru', capital: 'Lima' } }, // Q419
    { id: 'PH', fields: { name: 'Philippinen', capital: 'Manila' } }, // Q928
    { id: 'PL', fields: { name: 'Polen', capital: 'Warschau' } }, // Q36
    { id: 'PT', fields: { name: 'Portugal', capital: 'Lissabon' } }, // Q45
    { id: 'CG', fields: { name: 'Republik Kongo', capital: 'Brazzaville' } }, // Q971
    { id: 'RW', fields: { name: 'Ruanda', capital: 'Kigali' } }, // Q1037
    { id: 'RO', fields: { name: 'Rumänien', capital: 'Bukarest' } }, // Q218
    { id: 'RU', fields: { name: 'Russland', capital: 'Moskau' } }, // Q159
    { id: 'SB', fields: { name: 'Salomonen', capital: 'Honiara' } }, // Q685
    { id: 'ZM', fields: { name: 'Sambia', capital: 'Lusaka' } }, // Q953
    { id: 'WS', fields: { name: 'Samoa', capital: 'Apia' } }, // Q683
    { id: 'SM', fields: { name: 'San Marino', capital: 'San Marino' } }, // Q238
    { id: 'ST', fields: { name: 'São Tomé und Príncipe', capital: 'São Tomé' } }, // Q1039
    { id: 'SA', fields: { name: 'Saudi-Arabien', capital: 'Riad' } }, // Q851
    { id: 'SE', fields: { name: 'Schweden', capital: 'Stockholm' } }, // Q34
    { id: 'CH', fields: { name: 'Schweiz', capital: 'Bern' } }, // Q39
    { id: 'SN', fields: { name: 'Senegal', capital: 'Dakar' } }, // Q1041
    { id: 'RS', fields: { name: 'Serbien', capital: 'Belgrad' } }, // Q403
    { id: 'SC', fields: { name: 'Seychellen', capital: 'Victoria' } }, // Q1042
    { id: 'SL', fields: { name: 'Sierra Leone', capital: 'Freetown' } }, // Q1044
    { id: 'ZW', fields: { name: 'Simbabwe', capital: 'Harare' } }, // Q954
    { id: 'SG', fields: { name: 'Singapur', capital: 'Singapur' } }, // Q334
    { id: 'SX', fields: { name: 'Sint Maarten', capital: 'Philipsburg' } }, // Q26273
    { id: 'SK', fields: { name: 'Slowakei', capital: 'Bratislava' } }, // Q214
    { id: 'SI', fields: { name: 'Slowenien', capital: 'Ljubljana' } }, // Q215
    { id: 'SO', fields: { name: 'Somalia', capital: 'Mogadischu' } }, // Q1045
    { id: 'ES', fields: { name: 'Spanien', capital: 'Madrid' } }, // Q29
    { id: 'LK', fields: { name: 'Sri Lanka', capital: 'Colombo / Sri Jayewardenepura Kotte' } }, // Q854
    { id: 'KN', fields: { name: 'St. Kitts und Nevis', capital: 'Basseterre' } }, // Q763
    { id: 'LC', fields: { name: 'St. Lucia', capital: 'Castries' } }, // Q760
    { id: 'VC', fields: { name: 'St. Vincent und die Grenadinen', capital: 'Kingstown' } }, // Q757
    { id: 'ZA', fields: { name: 'Südafrika', capital: 'Bloemfontein / Kapstadt / Pretoria' } }, // Q258
    { id: 'SD', fields: { name: 'Sudan', capital: 'Chartum' } }, // Q1049
    { id: 'KR', fields: { name: 'Südkorea', capital: 'Seoul' } }, // Q884
    { id: 'SS', fields: { name: 'Südsudan', capital: 'Juba' } }, // Q958
    { id: 'SR', fields: { name: 'Suriname', capital: 'Paramaribo' } }, // Q730
    { id: 'SY', fields: { name: 'Syrien', capital: 'Damaskus' } }, // Q858
    { id: 'TJ', fields: { name: 'Tadschikistan', capital: 'Duschanbe' } }, // Q863
    { id: 'TW', fields: { name: 'Taiwan', capital: 'Taipeh' } }, // Q865
    { id: 'TZ', fields: { name: 'Tansania', capital: 'Dodoma' } }, // Q924
    { id: 'TH', fields: { name: 'Thailand', capital: 'Bangkok' } }, // Q869
    { id: 'TG', fields: { name: 'Togo', capital: 'Lomé' } }, // Q945
    { id: 'TO', fields: { name: 'Tonga', capital: 'Nukuʻalofa' } }, // Q678
    { id: 'TT', fields: { name: 'Trinidad und Tobago', capital: 'Port of Spain' } }, // Q754
    { id: 'TD', fields: { name: 'Tschad', capital: 'N’Djamena' } }, // Q657
    { id: 'CZ', fields: { name: 'Tschechien', capital: 'Prag' } }, // Q213
    { id: 'TN', fields: { name: 'Tunesien', capital: 'Tunis' } }, // Q948
    { id: 'TR', fields: { name: 'Türkei', capital: 'Ankara' } }, // Q43
    { id: 'TM', fields: { name: 'Turkmenistan', capital: 'Aşgabat' } }, // Q874
    { id: 'TV', fields: { name: 'Tuvalu', capital: 'Funafuti' } }, // Q672
    { id: 'UG', fields: { name: 'Uganda', capital: 'Kampala' } }, // Q1036
    { id: 'UA', fields: { name: 'Ukraine', capital: 'Kiew' } }, // Q212
    { id: 'HU', fields: { name: 'Ungarn', capital: 'Budapest' } }, // Q28
    { id: 'UY', fields: { name: 'Uruguay', capital: 'Montevideo' } }, // Q77
    { id: 'UZ', fields: { name: 'Usbekistan', capital: 'Taschkent' } }, // Q265
    { id: 'VU', fields: { name: 'Vanuatu', capital: 'Port Vila' } }, // Q686
    { id: 'VA', fields: { name: 'Vatikanstadt', capital: 'Vatikanstadt' } }, // Q237
    { id: 'VE', fields: { name: 'Venezuela', capital: 'Caracas' } }, // Q717
    { id: 'AE', fields: { name: 'Vereinigte Arabische Emirate', capital: 'Abu Dhabi' } }, // Q878
    { id: 'US', fields: { name: 'Vereinigte Staaten', capital: 'Washington, D.C.' } }, // Q30
    { id: 'GB', fields: { name: 'Vereinigtes Königreich', capital: 'London' } }, // Q145
    { id: 'VN', fields: { name: 'Vietnam', capital: 'Hanoi' } }, // Q881
    { id: 'CN', fields: { name: 'Volksrepublik China', capital: 'Peking' } }, // Q148
    { id: 'CF', fields: { name: 'Zentralafrikanische Republik', capital: 'Bangui' } }, // Q929
    { id: 'CY', fields: { name: 'Zypern', capital: 'Nikosia' } }, // Q229
  ],
}

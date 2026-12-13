// Automatisch erzeugt von scripts/import-elemente.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:elemente` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in `source` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const elemente: Collection = {
  id: 'elemente',
  sector: 'chemie',
  title: 'Chemische Elemente',
  source:
    'https://query.wikidata.org/#%23%20Wissens-App%3A%20chemische%20Elemente%20mit%20Periode%2C%20Gruppe%20und%20Elementgruppe%0ASELECT%20%3Felement%20%3Fnumber%20%3Fsymbol%20%3Fname%20%3Fperiod%20%3Fgroup%20%3Fcategory%20%3FcategoryName%20WHERE%20%7B%0A%20%20%3Felement%20wdt%3AP31%20wd%3AQ11344%3B%20wdt%3AP1086%20%3Fnumber.%0A%20%20FILTER%20NOT%20EXISTS%20%7B%20%3Felement%20wdt%3AP31%20wd%3AQ1299291.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Felement%20wdt%3AP246%20%3Fsymbol.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Felement%20rdfs%3Alabel%20%3Fname.%20FILTER(LANG(%3Fname)%20%3D%20%22de%22)%20%7D%0A%20%20OPTIONAL%20%7B%20%3Felement%20wdt%3AP361%20%3FperiodItem.%20%3FperiodItem%20p%3AP31%20%5Bps%3AP31%20wd%3AQ101843%3B%20pq%3AP1545%20%3Fperiod%5D.%20%7D%0A%20%20OPTIONAL%20%7B%20%3Felement%20wdt%3AP361%20%3FgroupItem.%20%3FgroupItem%20p%3AP31%20%5Bps%3AP31%20wd%3AQ83306%3B%20pq%3AP1545%20%3Fgroup%5D.%20%7D%0A%20%20OPTIONAL%20%7B%0A%20%20%20%20VALUES%20%3Fcategory%20%7B%20wd%3AQ19557%20wd%3AQ19563%20wd%3AQ189294%20wd%3AQ106693%20wd%3AQ106675%20wd%3AQ104567%20wd%3AQ19605%20wd%3AQ19609%20wd%3AQ19588%20wd%3AQ19569%20wd%3AQ19577%20wd%3AQ19600%20%7D%0A%20%20%20%20%3Felement%20wdt%3AP361%20%3Fcategory.%0A%20%20%20%20OPTIONAL%20%7B%20%3Fcategory%20rdfs%3Alabel%20%3FcategoryName.%20FILTER(LANG(%3FcategoryName)%20%3D%20%22de%22)%20%7D%0A%20%20%7D%0A%7D%0AORDER%20BY%20%3Fnumber',
  fieldLabels: { name: 'Element', symbol: 'Symbol', number: 'Ordnungszahl', category: 'Elementgruppe' },
  questions: [
    { id: 'symbol-name', label: 'Welches Element hat dieses Symbol?', promptField: 'symbol', answerField: 'name' },
    { id: 'name-symbol', label: 'Wie lautet das Symbol?', promptField: 'name', answerField: 'symbol' },
    { id: 'number-name', label: 'Welches Element hat diese Ordnungszahl?', promptField: 'number', answerField: 'name' },
    { id: 'name-number', label: 'Welche Ordnungszahl hat dieses Element?', promptField: 'name', answerField: 'number' },
    { id: 'name-category', label: 'Zu welcher Gruppe gehört dieses Element?', promptField: 'name', answerField: 'category' },
    {
      id: 'symbol-category',
      label: 'Zu welcher Gruppe gehört das Element mit diesem Symbol?',
      promptField: 'symbol',
      answerField: 'category',
    },
  ],
  map: {
    id: 'periodensystem',
    title: 'Periodensystem',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo steht dieses Element?', promptField: 'name' },
      { id: 'map-symbol', label: 'Wo steht das Element mit diesem Symbol?', promptField: 'symbol' },
      { id: 'map-number', label: 'Wo steht das Element mit dieser Ordnungszahl?', promptField: 'number' },
    ],
  },
  items: [
    { id: 'H', fields: { name: 'Wasserstoff', symbol: 'H', number: '1', category: 'Nichtmetalle' } }, // Q556
    { id: 'He', fields: { name: 'Helium', symbol: 'He', number: '2', category: 'Edelgase' } }, // Q560
    { id: 'Li', fields: { name: 'Lithium', symbol: 'Li', number: '3', category: 'Alkalimetalle' } }, // Q568
    { id: 'Be', fields: { name: 'Beryllium', symbol: 'Be', number: '4', category: 'Erdalkalimetalle' } }, // Q569
    { id: 'B', fields: { name: 'Bor', symbol: 'B', number: '5', category: 'Borgruppe' } }, // Q618
    { id: 'C', fields: { name: 'Kohlenstoff', symbol: 'C', number: '6', category: 'Kohlenstoffgruppe' } }, // Q623
    { id: 'N', fields: { name: 'Stickstoff', symbol: 'N', number: '7', category: 'Stickstoffgruppe' } }, // Q627
    { id: 'O', fields: { name: 'Sauerstoff', symbol: 'O', number: '8', category: 'Chalkogene' } }, // Q629
    { id: 'F', fields: { name: 'Fluor', symbol: 'F', number: '9', category: 'Halogene' } }, // Q650
    { id: 'Ne', fields: { name: 'Neon', symbol: 'Ne', number: '10', category: 'Edelgase' } }, // Q654
    { id: 'Na', fields: { name: 'Natrium', symbol: 'Na', number: '11', category: 'Alkalimetalle' } }, // Q658
    { id: 'Mg', fields: { name: 'Magnesium', symbol: 'Mg', number: '12', category: 'Erdalkalimetalle' } }, // Q660
    { id: 'Al', fields: { name: 'Aluminium', symbol: 'Al', number: '13', category: 'Borgruppe' } }, // Q663
    { id: 'Si', fields: { name: 'Silicium', symbol: 'Si', number: '14', category: 'Kohlenstoffgruppe' } }, // Q670
    { id: 'P', fields: { name: 'Phosphor', symbol: 'P', number: '15', category: 'Stickstoffgruppe' } }, // Q674
    { id: 'S', fields: { name: 'Schwefel', symbol: 'S', number: '16', category: 'Chalkogene' } }, // Q682
    { id: 'Cl', fields: { name: 'Chlor', symbol: 'Cl', number: '17', category: 'Halogene' } }, // Q688
    { id: 'Ar', fields: { name: 'Argon', symbol: 'Ar', number: '18', category: 'Edelgase' } }, // Q696
    { id: 'K', fields: { name: 'Kalium', symbol: 'K', number: '19', category: 'Alkalimetalle' } }, // Q703
    { id: 'Ca', fields: { name: 'Calcium', symbol: 'Ca', number: '20', category: 'Erdalkalimetalle' } }, // Q706
    { id: 'Sc', fields: { name: 'Scandium', symbol: 'Sc', number: '21', category: 'Übergangsmetalle' } }, // Q713
    { id: 'Ti', fields: { name: 'Titan', symbol: 'Ti', number: '22', category: 'Übergangsmetalle' } }, // Q716
    { id: 'V', fields: { name: 'Vanadium', symbol: 'V', number: '23', category: 'Übergangsmetalle' } }, // Q722
    { id: 'Cr', fields: { name: 'Chrom', symbol: 'Cr', number: '24', category: 'Übergangsmetalle' } }, // Q725
    { id: 'Mn', fields: { name: 'Mangan', symbol: 'Mn', number: '25', category: 'Übergangsmetalle' } }, // Q731
    { id: 'Fe', fields: { name: 'Eisen', symbol: 'Fe', number: '26', category: 'Übergangsmetalle' } }, // Q677
    { id: 'Co', fields: { name: 'Cobalt', symbol: 'Co', number: '27', category: 'Übergangsmetalle' } }, // Q740
    { id: 'Ni', fields: { name: 'Nickel', symbol: 'Ni', number: '28', category: 'Übergangsmetalle' } }, // Q744
    { id: 'Cu', fields: { name: 'Kupfer', symbol: 'Cu', number: '29', category: 'Übergangsmetalle' } }, // Q753
    { id: 'Zn', fields: { name: 'Zink', symbol: 'Zn', number: '30', category: 'Übergangsmetalle' } }, // Q758
    { id: 'Ga', fields: { name: 'Gallium', symbol: 'Ga', number: '31', category: 'Borgruppe' } }, // Q861
    { id: 'Ge', fields: { name: 'Germanium', symbol: 'Ge', number: '32', category: 'Kohlenstoffgruppe' } }, // Q867
    { id: 'As', fields: { name: 'Arsen', symbol: 'As', number: '33', category: 'Stickstoffgruppe' } }, // Q871
    { id: 'Se', fields: { name: 'Selen', symbol: 'Se', number: '34', category: 'Chalkogene' } }, // Q876
    { id: 'Br', fields: { name: 'Brom', symbol: 'Br', number: '35', category: 'Halogene' } }, // Q879
    { id: 'Kr', fields: { name: 'Krypton', symbol: 'Kr', number: '36', category: 'Edelgase' } }, // Q888
    { id: 'Rb', fields: { name: 'Rubidium', symbol: 'Rb', number: '37', category: 'Alkalimetalle' } }, // Q895
    { id: 'Sr', fields: { name: 'Strontium', symbol: 'Sr', number: '38', category: 'Erdalkalimetalle' } }, // Q938
    { id: 'Y', fields: { name: 'Yttrium', symbol: 'Y', number: '39', category: 'Übergangsmetalle' } }, // Q941
    { id: 'Zr', fields: { name: 'Zirconium', symbol: 'Zr', number: '40', category: 'Übergangsmetalle' } }, // Q1038
    { id: 'Nb', fields: { name: 'Niob', symbol: 'Nb', number: '41', category: 'Übergangsmetalle' } }, // Q1046
    { id: 'Mo', fields: { name: 'Molybdän', symbol: 'Mo', number: '42', category: 'Übergangsmetalle' } }, // Q1053
    { id: 'Tc', fields: { name: 'Technetium', symbol: 'Tc', number: '43', category: 'Übergangsmetalle' } }, // Q1054
    { id: 'Ru', fields: { name: 'Ruthenium', symbol: 'Ru', number: '44', category: 'Übergangsmetalle' } }, // Q1086
    { id: 'Rh', fields: { name: 'Rhodium', symbol: 'Rh', number: '45', category: 'Übergangsmetalle' } }, // Q1087
    { id: 'Pd', fields: { name: 'Palladium', symbol: 'Pd', number: '46', category: 'Übergangsmetalle' } }, // Q1089
    { id: 'Ag', fields: { name: 'Silber', symbol: 'Ag', number: '47', category: 'Übergangsmetalle' } }, // Q1090
    { id: 'Cd', fields: { name: 'Cadmium', symbol: 'Cd', number: '48', category: 'Übergangsmetalle' } }, // Q1091
    { id: 'In', fields: { name: 'Indium', symbol: 'In', number: '49', category: 'Borgruppe' } }, // Q1094
    { id: 'Sn', fields: { name: 'Zinn', symbol: 'Sn', number: '50', category: 'Kohlenstoffgruppe' } }, // Q1096
    { id: 'Sb', fields: { name: 'Antimon', symbol: 'Sb', number: '51', category: 'Stickstoffgruppe' } }, // Q1099
    { id: 'Te', fields: { name: 'Tellur', symbol: 'Te', number: '52', category: 'Chalkogene' } }, // Q1100
    { id: 'I', fields: { name: 'Iod', symbol: 'I', number: '53', category: 'Halogene' } }, // Q1103
    { id: 'Xe', fields: { name: 'Xenon', symbol: 'Xe', number: '54', category: 'Edelgase' } }, // Q1106
    { id: 'Cs', fields: { name: 'Caesium', symbol: 'Cs', number: '55', category: 'Alkalimetalle' } }, // Q1108
    { id: 'Ba', fields: { name: 'Barium', symbol: 'Ba', number: '56', category: 'Erdalkalimetalle' } }, // Q1112
    { id: 'La', fields: { name: 'Lanthan', symbol: 'La', number: '57', category: 'Lanthanoide' } }, // Q1801
    { id: 'Ce', fields: { name: 'Cer', symbol: 'Ce', number: '58', category: 'Lanthanoide' } }, // Q1385
    { id: 'Pr', fields: { name: 'Praseodym', symbol: 'Pr', number: '59', category: 'Lanthanoide' } }, // Q1386
    { id: 'Nd', fields: { name: 'Neodym', symbol: 'Nd', number: '60', category: 'Lanthanoide' } }, // Q1388
    { id: 'Pm', fields: { name: 'Promethium', symbol: 'Pm', number: '61', category: 'Lanthanoide' } }, // Q1809
    { id: 'Sm', fields: { name: 'Samarium', symbol: 'Sm', number: '62', category: 'Lanthanoide' } }, // Q1819
    { id: 'Eu', fields: { name: 'Europium', symbol: 'Eu', number: '63', category: 'Lanthanoide' } }, // Q1396
    { id: 'Gd', fields: { name: 'Gadolinium', symbol: 'Gd', number: '64', category: 'Lanthanoide' } }, // Q1832
    { id: 'Tb', fields: { name: 'Terbium', symbol: 'Tb', number: '65', category: 'Lanthanoide' } }, // Q1838
    { id: 'Dy', fields: { name: 'Dysprosium', symbol: 'Dy', number: '66', category: 'Lanthanoide' } }, // Q1843
    { id: 'Ho', fields: { name: 'Holmium', symbol: 'Ho', number: '67', category: 'Lanthanoide' } }, // Q1846
    { id: 'Er', fields: { name: 'Erbium', symbol: 'Er', number: '68', category: 'Lanthanoide' } }, // Q1849
    { id: 'Tm', fields: { name: 'Thulium', symbol: 'Tm', number: '69', category: 'Lanthanoide' } }, // Q1853
    { id: 'Yb', fields: { name: 'Ytterbium', symbol: 'Yb', number: '70', category: 'Lanthanoide' } }, // Q1855
    { id: 'Lu', fields: { name: 'Lutetium', symbol: 'Lu', number: '71', category: 'Lanthanoide' } }, // Q1857
    { id: 'Hf', fields: { name: 'Hafnium', symbol: 'Hf', number: '72', category: 'Übergangsmetalle' } }, // Q1119
    { id: 'Ta', fields: { name: 'Tantal', symbol: 'Ta', number: '73', category: 'Übergangsmetalle' } }, // Q1123
    { id: 'W', fields: { name: 'Wolfram', symbol: 'W', number: '74', category: 'Übergangsmetalle' } }, // Q743
    { id: 'Re', fields: { name: 'Rhenium', symbol: 'Re', number: '75', category: 'Übergangsmetalle' } }, // Q737
    { id: 'Os', fields: { name: 'Osmium', symbol: 'Os', number: '76', category: 'Übergangsmetalle' } }, // Q751
    { id: 'Ir', fields: { name: 'Iridium', symbol: 'Ir', number: '77', category: 'Übergangsmetalle' } }, // Q877
    { id: 'Pt', fields: { name: 'Platin', symbol: 'Pt', number: '78', category: 'Übergangsmetalle' } }, // Q880
    { id: 'Au', fields: { name: 'Gold', symbol: 'Au', number: '79', category: 'Übergangsmetalle' } }, // Q897
    { id: 'Hg', fields: { name: 'Quecksilber', symbol: 'Hg', number: '80', category: 'Übergangsmetalle' } }, // Q925
    { id: 'Tl', fields: { name: 'Thallium', symbol: 'Tl', number: '81', category: 'Borgruppe' } }, // Q932
    { id: 'Pb', fields: { name: 'Blei', symbol: 'Pb', number: '82', category: 'Kohlenstoffgruppe' } }, // Q708
    { id: 'Bi', fields: { name: 'Bismut', symbol: 'Bi', number: '83', category: 'Stickstoffgruppe' } }, // Q942
    { id: 'Po', fields: { name: 'Polonium', symbol: 'Po', number: '84', category: 'Chalkogene' } }, // Q979
    { id: 'At', fields: { name: 'Astat', symbol: 'At', number: '85', category: 'Halogene' } }, // Q999
    { id: 'Rn', fields: { name: 'Radon', symbol: 'Rn', number: '86', category: 'Edelgase' } }, // Q1133
    { id: 'Fr', fields: { name: 'Francium', symbol: 'Fr', number: '87', category: 'Alkalimetalle' } }, // Q671
    { id: 'Ra', fields: { name: 'Radium', symbol: 'Ra', number: '88', category: 'Erdalkalimetalle' } }, // Q1128
    { id: 'Ac', fields: { name: 'Actinium', symbol: 'Ac', number: '89', category: 'Actinoide' } }, // Q1121
    { id: 'Th', fields: { name: 'Thorium', symbol: 'Th', number: '90', category: 'Actinoide' } }, // Q1115
    { id: 'Pa', fields: { name: 'Protactinium', symbol: 'Pa', number: '91', category: 'Actinoide' } }, // Q1109
    { id: 'U', fields: { name: 'Uran', symbol: 'U', number: '92', category: 'Actinoide' } }, // Q1098
    { id: 'Np', fields: { name: 'Neptunium', symbol: 'Np', number: '93', category: 'Actinoide' } }, // Q1105
    { id: 'Pu', fields: { name: 'Plutonium', symbol: 'Pu', number: '94', category: 'Actinoide' } }, // Q1102
    { id: 'Am', fields: { name: 'Americium', symbol: 'Am', number: '95', category: 'Actinoide' } }, // Q1872
    { id: 'Cm', fields: { name: 'Curium', symbol: 'Cm', number: '96', category: 'Actinoide' } }, // Q1876
    { id: 'Bk', fields: { name: 'Berkelium', symbol: 'Bk', number: '97', category: 'Actinoide' } }, // Q1882
    { id: 'Cf', fields: { name: 'Californium', symbol: 'Cf', number: '98', category: 'Actinoide' } }, // Q1888
    { id: 'Es', fields: { name: 'Einsteinium', symbol: 'Es', number: '99', category: 'Actinoide' } }, // Q1892
    { id: 'Fm', fields: { name: 'Fermium', symbol: 'Fm', number: '100', category: 'Actinoide' } }, // Q1896
    { id: 'Md', fields: { name: 'Mendelevium', symbol: 'Md', number: '101', category: 'Actinoide' } }, // Q1898
    { id: 'No', fields: { name: 'Nobelium', symbol: 'No', number: '102', category: 'Actinoide' } }, // Q1901
    { id: 'Lr', fields: { name: 'Lawrencium', symbol: 'Lr', number: '103', category: 'Actinoide' } }, // Q1905
    { id: 'Rf', fields: { name: 'Rutherfordium', symbol: 'Rf', number: '104', category: 'Übergangsmetalle' } }, // Q1226
    { id: 'Db', fields: { name: 'Dubnium', symbol: 'Db', number: '105', category: 'Übergangsmetalle' } }, // Q1232
    { id: 'Sg', fields: { name: 'Seaborgium', symbol: 'Sg', number: '106', category: 'Übergangsmetalle' } }, // Q1234
    { id: 'Bh', fields: { name: 'Bohrium', symbol: 'Bh', number: '107', category: 'Übergangsmetalle' } }, // Q1249
    { id: 'Hs', fields: { name: 'Hassium', symbol: 'Hs', number: '108', category: 'Übergangsmetalle' } }, // Q1252
    { id: 'Mt', fields: { name: 'Meitnerium', symbol: 'Mt', number: '109', category: 'Übergangsmetalle' } }, // Q1258
    { id: 'Ds', fields: { name: 'Darmstadtium', symbol: 'Ds', number: '110', category: 'Übergangsmetalle' } }, // Q1266
    { id: 'Rg', fields: { name: 'Roentgenium', symbol: 'Rg', number: '111', category: 'Übergangsmetalle' } }, // Q1272
    { id: 'Cn', fields: { name: 'Copernicium', symbol: 'Cn', number: '112', category: 'Übergangsmetalle' } }, // Q1278
    { id: 'Nh', fields: { name: 'Nihonium', symbol: 'Nh', number: '113', category: 'Borgruppe' } }, // Q1301
    { id: 'Fl', fields: { name: 'Flerovium', symbol: 'Fl', number: '114', category: 'Kohlenstoffgruppe' } }, // Q1302
    { id: 'Mc', fields: { name: 'Moscovium', symbol: 'Mc', number: '115', category: 'Stickstoffgruppe' } }, // Q1303
    { id: 'Lv', fields: { name: 'Livermorium', symbol: 'Lv', number: '116', category: 'Chalkogene' } }, // Q1304
    { id: 'Ts', fields: { name: 'Tenness', symbol: 'Ts', number: '117', category: 'Halogene' } }, // Q1306
    { id: 'Og', fields: { name: 'Oganesson', symbol: 'Og', number: '118', category: 'Edelgase' } }, // Q1307
  ],
}

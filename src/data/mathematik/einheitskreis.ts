// Automatisch erzeugt von scripts/import-einheitskreis.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:einheitskreis` neu erzeugen.
// Berechnet: sin und cos aus Math.sin / Math.cos, exakte Werte zurückgerechnet (Abweichung < 1e-12).

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const einheitskreis: Collection = {
  id: 'einheitskreis',
  sector: 'mathematik',
  title: 'Einheitskreis: Sinus und Kosinus',
  source: 'https://github.com/dueckm/wissens-app/blob/main/scripts/import-einheitskreis.ts',
  // Kein Eintippen: √ ist auf dem Handy mühsam (Wahl des Benutzers).
  modes: ['map', 'choice'],
  fieldLabels: { degrees: 'Grad', radians: 'Bogenmass', sin: 'Sinus', cos: 'Kosinus', coords: 'Koordinaten' },
  questions: [
    { id: 'degrees-sin', label: 'Wie gross ist der Sinus dieses Winkels?', promptField: 'degrees', answerField: 'sin' },
    { id: 'degrees-cos', label: 'Wie gross ist der Kosinus dieses Winkels?', promptField: 'degrees', answerField: 'cos' },
    { id: 'radians-sin', label: 'Wie gross ist der Sinus dieses Winkels?', promptField: 'radians', answerField: 'sin' },
    { id: 'radians-cos', label: 'Wie gross ist der Kosinus dieses Winkels?', promptField: 'radians', answerField: 'cos' },
    { id: 'degrees-radians', label: 'Wie heisst dieser Winkel im Bogenmass?', promptField: 'degrees', answerField: 'radians' },
    { id: 'radians-degrees', label: 'Wie heisst dieser Winkel in Grad?', promptField: 'radians', answerField: 'degrees' },
    {
      id: 'coords-degrees',
      label: 'Zu welchem Winkel gehört dieser Punkt (cos, sin)?',
      promptField: 'coords',
      answerField: 'degrees',
    },
    {
      id: 'coords-radians',
      label: 'Zu welchem Winkel gehört dieser Punkt (cos, sin)?',
      promptField: 'coords',
      answerField: 'radians',
    },
  ],
  map: {
    id: 'einheitskreis',
    title: 'Einheitskreis',
    labelField: 'degrees',
    questions: [
      { id: 'map-degrees', label: 'Wo liegt dieser Winkel?', promptField: 'degrees', target: 'point' },
      { id: 'map-radians', label: 'Wo liegt dieser Winkel?', promptField: 'radians', target: 'point' },
      { id: 'map-coords', label: 'Wo liegt dieser Punkt (cos, sin)?', promptField: 'coords', target: 'point' },
    ],
  },
  items: [
    {
      id: '-90',
      fields: {
        degrees: '−90°',
        radians: '−π/2',
        sin: '−1',
        cos: '0',
        coords: '(0, −1)',
      },
    },
    {
      id: '-60',
      fields: {
        degrees: '−60°',
        radians: '−π/3',
        sin: '−√3/2',
        cos: '1/2',
        coords: '(1/2, −√3/2)',
      },
    },
    {
      id: '-45',
      fields: {
        degrees: '−45°',
        radians: '−π/4',
        sin: '−√2/2',
        cos: '√2/2',
        coords: '(√2/2, −√2/2)',
      },
    },
    {
      id: '-30',
      fields: {
        degrees: '−30°',
        radians: '−π/6',
        sin: '−1/2',
        cos: '√3/2',
        coords: '(√3/2, −1/2)',
      },
    },
    {
      id: '0',
      fields: {
        degrees: '0°',
        radians: '0',
        sin: '0',
        cos: '1',
        coords: '(1, 0)',
      },
    },
    {
      id: '30',
      fields: {
        degrees: '30°',
        radians: 'π/6',
        sin: '1/2',
        cos: '√3/2',
        coords: '(√3/2, 1/2)',
      },
    },
    {
      id: '45',
      fields: {
        degrees: '45°',
        radians: 'π/4',
        sin: '√2/2',
        cos: '√2/2',
        coords: '(√2/2, √2/2)',
      },
    },
    {
      id: '60',
      fields: {
        degrees: '60°',
        radians: 'π/3',
        sin: '√3/2',
        cos: '1/2',
        coords: '(1/2, √3/2)',
      },
    },
    {
      id: '90',
      fields: {
        degrees: '90°',
        radians: 'π/2',
        sin: '1',
        cos: '0',
        coords: '(0, 1)',
      },
    },
    {
      id: '180',
      fields: {
        degrees: '180°',
        radians: 'π',
        sin: '0',
        cos: '−1',
        coords: '(−1, 0)',
      },
    },
  ],
}

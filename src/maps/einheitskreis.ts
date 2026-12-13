// Automatisch erzeugt von scripts/import-einheitskreis.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:einheitskreis` neu erzeugen.

import type { MapData } from './types'

export const einheitskreisMap: MapData = {
  id: 'einheitskreis',
  width: 400,
  height: 400,
  plain: true,
  source: 'Berechnet (Math.sin, Math.cos); Grafik: eigene Darstellung',
  shapes: [
    { id: 'kreis', d: 'M350 200A150 150 0 1 0 50 200A150 150 0 1 0 350 200Z', line: true },
    { id: 'achse-cos', d: 'M15 200H385M377 196L385 200L377 204', line: true },
    { id: 'achse-sin', d: 'M200 385V15M196 23L200 15L204 23', line: true },
  ],
  labels: [
    { text: 'cos', at: [385, 222], anchor: 'end' },
    { text: 'sin', at: [212, 21] },
  ],
  points: [
    { id: '-90', name: '−90° = −π/2', at: [200, 350] },
    { id: '-60', name: '−60° = −π/3', at: [275, 329.9] },
    { id: '-45', name: '−45° = −π/4', at: [306.07, 306.07] },
    { id: '-30', name: '−30° = −π/6', at: [329.9, 275] },
    { id: '0', name: '0°', at: [350, 200] },
    { id: '30', name: '30° = π/6', at: [329.9, 125] },
    { id: '45', name: '45° = π/4', at: [306.07, 93.93] },
    { id: '60', name: '60° = π/3', at: [275, 70.1] },
    { id: '90', name: '90° = π/2', at: [200, 50] },
    { id: '180', name: '180° = π', at: [50, 200] },
  ],
}

// Zoomen und Verschieben einer Karte: reine Rechenfunktionen ohne React.
// Gezoomt wird, indem man den sichtbaren Ausschnitt (die viewBox des SVG) verkleinert.

/** Sichtbarer Ausschnitt in Kartenpixeln. */
export interface ViewBox {
  x: number
  y: number
  w: number
  h: number
}

export interface Size {
  width: number
  height: number
  /** Stärkster Zoom dieser Karte (ohne Angabe: DEFAULT_MAX_ZOOM). */
  maxZoom?: number
}

/** Stärkster Zoom, wenn die Karte nichts anderes sagt: ein Achtel der Kartenbreite. */
export const DEFAULT_MAX_ZOOM = 8

export function fullView(map: Size): ViewBox {
  return { x: 0, y: 0, w: map.width, h: map.height }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** Breite eines Ausschnitts auf erlaubte Werte begrenzen (ganze Karte bis zum stärksten Zoom). */
export function clampWidth(width: number, map: Size): number {
  return clamp(width, map.width / (map.maxZoom ?? DEFAULT_MAX_ZOOM), map.width)
}

/** Ausschnitt innerhalb der Karte halten, Seitenverhältnis der Karte beibehalten. */
export function clampView(view: ViewBox, map: Size): ViewBox {
  const w = clampWidth(view.w, map)
  const h = (w * map.height) / map.width
  return { x: clamp(view.x, 0, map.width - w), y: clamp(view.y, 0, map.height - h), w, h }
}

/** Zoomt um `factor` (grösser als 1 = näher heran); der Kartenpunkt (cx, cy) bleibt an seiner Stelle. */
export function zoomAround(view: ViewBox, factor: number, cx: number, cy: number, map: Size): ViewBox {
  const w = clampWidth(view.w / factor, map)
  const actual = view.w / w
  return clampView({ x: cx - (cx - view.x) / actual, y: cy - (cy - view.y) / actual, w, h: view.h / actual }, map)
}

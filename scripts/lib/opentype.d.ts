// Mindest-Typen für opentype.js (die Bibliothek bringt keine mit). Nur, was scripts/import-noten.ts braucht.

declare module 'opentype.js' {
  interface BoundingBox {
    x1: number
    y1: number
    x2: number
    y2: number
  }
  interface Path {
    getBoundingBox(): BoundingBox
    toPathData(decimalPlaces?: number): string
  }
  interface Glyph {
    /** 0 = Ersatzzeichen (.notdef), d.h. das Zeichen fehlt in der Schrift. */
    index: number
    /** Umriss mit Grundlinie bei (x, y), y nach unten; `fontSize` = Grösse von 1 em. */
    getPath(x: number, y: number, fontSize: number): Path
  }
  interface Font {
    charToGlyph(char: string): Glyph | undefined
  }
  const opentype: { parse(buffer: ArrayBuffer): Font }
  export default opentype
}

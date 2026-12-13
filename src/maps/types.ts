// Datentypen für anklickbare Karten. Die Karten selbst erzeugt scripts/import-karten.ts.

/** Eine anklickbare Fläche, z.B. ein Land. */
export interface MapShape {
  /** Stabile ID, gleich wie die Item-ID in den Sammlungen (z.B. ISO-Code «CH»). */
  id: string
  /** SVG-Pfad der Fläche in Pixeln der Karte. */
  d: string
  /** Mittelpunkt eines zusätzlichen Klick-Kreises, nur bei sehr kleinen Flächen (z.B. Monaco). */
  marker?: [number, number]
  /** See: wird blau gezeichnet, ist nicht anklickbar und lässt Klicks zur Fläche darunter durch. */
  water?: boolean
}

/** Ein anklickbarer Punkt, z.B. eine Hauptstadt, schon in Kartenpixel umgerechnet. */
export interface MapPoint {
  /** ID des Eintrags, zu dem der Punkt gehört (z.B. «CH» für Bern). */
  id: string
  name: string
  at: [number, number]
}

export interface MapData {
  id: string
  width: number
  height: number
  /** Stärkster Zoom, z.B. für eine Weltkarte mit winzigen Inselstaaten (ohne Angabe: 8-fach). */
  maxZoom?: number
  /** Keine Landkarte (z.B. Periodensystem): neutraler Hintergrund statt Meer. */
  plain?: boolean
  /** Herkunft und Lizenz der Kartendaten. */
  source: string
  shapes: MapShape[]
  /** Punkte für Punktfragen (siehe `MapQuestion.target`), z.B. die Hauptstädte der Sammlung. */
  points?: MapPoint[]
}

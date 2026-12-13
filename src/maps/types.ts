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
  /** Nur Linie ohne Füllung (z.B. Achse oder Kreis einer Grafik): nicht anklickbar, lässt Klicks durch. */
  line?: boolean
}

/** Eine Beschriftung der Grafik, z.B. «sin» an der Achse. */
export interface MapLabel {
  text: string
  /** Lage der Grundlinie in Kartenpixeln. */
  at: [number, number]
  /** Wo der Text an `at` hängt (ohne Angabe: 'start', Text beginnt dort). */
  anchor?: 'start' | 'middle' | 'end'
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
  /** Beschriftungen, z.B. der Achsen einer Grafik. */
  labels?: MapLabel[]
  /** Punkte für Punktfragen (siehe `MapQuestion.target`), z.B. die Hauptstädte der Sammlung. */
  points?: MapPoint[]
}

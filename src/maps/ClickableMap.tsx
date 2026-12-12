import type { MouseEvent } from 'react'
import type { MapData } from './types'

/** Zustand einer Fläche, bestimmt ihre Farbe (siehe App.css). */
export type ShapeState = 'first' | 'retry' | 'missed' | 'wrong' | 'reveal'

interface Props {
  map: MapData
  /** IDs der Flächen, die man anklicken kann. Alle anderen sind graue Umgebung. */
  clickable: ReadonlySet<string>
  states?: ReadonlyMap<string, ShapeState>
  /** Stecknadel an dieser Stelle (in Kartenpixeln). */
  pin?: [number, number] | null
  /** Ohne onSelect ist die Karte nur zum Anschauen. */
  onSelect?: (id: string, point: [number, number]) => void
  label: string
}

const MARKER_RADIUS = 7

/** SVG-Karte, auf der jede Fläche (z.B. jedes Land) einzeln anklickbar ist. */
export function ClickableMap({ map, clickable, states, pin, onSelect, label }: Props) {
  function handleClick(event: MouseEvent<SVGSVGElement>) {
    if (!onSelect) return
    const id = (event.target as Element).closest('[data-id]')?.getAttribute('data-id')
    const matrix = event.currentTarget.getScreenCTM()
    if (!id || !matrix) return
    // Bildschirmkoordinaten des Klicks in Kartenpixel umrechnen (für die Stecknadel).
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    onSelect(id, [point.x, point.y])
  }

  function className(base: string, id: string) {
    const state = states?.get(id)
    // has-state: Zustandsfarbe hat Vorrang vor der Hover-Farbe.
    return [base, clickable.has(id) && 'is-clickable', state && `has-state is-${state}`].filter(Boolean).join(' ')
  }

  return (
    <svg
      className={onSelect ? 'clickable-map is-interactive' : 'clickable-map'}
      viewBox={`0 0 ${map.width} ${map.height}`}
      role="img"
      aria-label={label}
      onClick={handleClick}
    >
      {map.shapes.map((shape) => (
        <path
          key={shape.id}
          d={shape.d}
          className={className('map-shape', shape.id)}
          data-id={clickable.has(shape.id) ? shape.id : undefined}
        />
      ))}
      {map.shapes
        .filter((shape) => shape.marker && clickable.has(shape.id))
        .map((shape) => (
          <circle
            key={shape.id}
            cx={shape.marker![0]}
            cy={shape.marker![1]}
            r={MARKER_RADIUS}
            className={className('map-marker', shape.id)}
            data-id={shape.id}
          />
        ))}
      {pin && (
        <g className="map-pin" transform={`translate(${pin[0]} ${pin[1]})`}>
          <path d="M0 0C-1.5-5-7-8.5-7-14a7 7 0 0 1 14 0C7-8.5 1.5-5 0 0Z" />
          <circle cy={-14} r={2.6} />
        </g>
      )}
    </svg>
  )
}

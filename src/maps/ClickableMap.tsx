import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import type { MapData } from './types'
import { useZoomPan } from './useZoomPan'
import type { ViewBox } from './zoom'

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
  /** Sichtbarer Ausschnitt (null = ganze Karte). Mit onViewChange lässt sich die Karte zoomen. */
  view?: ViewBox | null
  onViewChange?: (view: ViewBox | null) => void
  /** Text unter der Karte, links neben den Zoom-Knöpfen (z.B. Hinweis und Quelle). */
  footer?: ReactNode
}

/** Grösster Radius der Klick-Kreise für Kleinstaaten, in Kartenpixeln. */
const MARKER_RADIUS = 7
/** Radius der Klick-Kreise auf dem Bildschirm, wenn hineingezoomt ist (in Bildschirmpixeln). */
const MARKER_SCREEN_RADIUS = 8
const ZOOM_STEP = 1.6

/** SVG-Karte, auf der jede Fläche (z.B. jedes Land) einzeln anklickbar ist; zoom- und verschiebbar. */
export function ClickableMap({
  map,
  clickable,
  states,
  pin,
  onSelect,
  label,
  view = null,
  onViewChange,
  footer,
}: Props) {
  const zoom = useZoomPan({ map, view, onViewChange })
  // Kreise und Stecknadel behalten auf dem Bildschirm ungefähr ihre Grösse, egal wie stark gezoomt ist.
  const markerRadius = Math.min(MARKER_RADIUS, MARKER_SCREEN_RADIUS / zoom.scale)
  const pinScale = 1 / zoom.scale

  function handleClick(event: MouseEvent<SVGSVGElement>) {
    if (zoom.consumeDrag() || !onSelect) return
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

  const svgClass = ['clickable-map', map.plain && 'is-plain', onSelect && 'is-interactive', zoom.enabled && 'is-zoomable']
    .filter(Boolean)
    .join(' ')
  const zoomedIn = zoom.zoom > 1.01

  return (
    // Seitenverhältnis an CSS geben: So wird der Rahmen bei wenig Höhe schmaler statt seitlich aufgefüllt.
    <div className="map-frame" style={{ '--map-ratio': map.width / map.height } as CSSProperties}>
      <svg
        ref={zoom.svgRef}
        className={svgClass}
        viewBox={zoom.viewBox}
        role="img"
        aria-label={label}
        onClick={handleClick}
        {...zoom.handlers}
      >
        {map.shapes.map((shape) =>
          shape.water ? (
            <path key={shape.id} d={shape.d} className="map-water" />
          ) : (
            <path
              key={shape.id}
              d={shape.d}
              className={className('map-shape', shape.id)}
              data-id={clickable.has(shape.id) ? shape.id : undefined}
            />
          ),
        )}
        {map.shapes
          .filter((shape) => shape.marker && clickable.has(shape.id))
          .map((shape) => (
            <circle
              key={shape.id}
              cx={shape.marker![0]}
              cy={shape.marker![1]}
              r={markerRadius}
              className={className('map-marker', shape.id)}
              data-id={shape.id}
            />
          ))}
        {pin && (
          <g className="map-pin" transform={`translate(${pin[0]} ${pin[1]}) scale(${pinScale})`}>
            <path d="M0 0C-1.5-5-7-8.5-7-14a7 7 0 0 1 14 0C7-8.5 1.5-5 0 0Z" />
            <circle cy={-14} r={2.6} />
          </g>
        )}
      </svg>
      {/* Die Zoom-Knöpfe liegen unter der Karte, nicht darauf: So verdecken sie auf keiner Karte ein Land. */}
      {(zoom.enabled || footer) && (
        <div className="map-footer">
          <div className="map-footer-text">{footer}</div>
          {zoom.enabled && (
            <ZoomButtons
              zoomIn={() => zoom.zoomBy(ZOOM_STEP)}
              zoomOut={() => zoom.zoomBy(1 / ZOOM_STEP)}
              reset={zoom.reset}
              zoomedIn={zoomedIn}
            />
          )}
        </div>
      )}
    </div>
  )
}

interface ZoomButtonsProps {
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
  zoomedIn: boolean
}

function ZoomButtons({ zoomIn, zoomOut, reset, zoomedIn }: ZoomButtonsProps) {
  return (
    <div className="map-zoom">
      <button type="button" aria-label="Hineinzoomen" title="Hineinzoomen" onClick={zoomIn}>
        +
      </button>
      <button type="button" aria-label="Herauszoomen" title="Herauszoomen" onClick={zoomOut} disabled={!zoomedIn}>
        −
      </button>
      <button
        type="button"
        aria-label="Ganze Karte zeigen"
        title="Ganze Karte zeigen"
        onClick={reset}
        disabled={!zoomedIn}
      >
        ↺
      </button>
    </div>
  )
}

import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import type { MapData, MapPoint } from './types'
import { useZoomPan } from './useZoomPan'
import type { ViewBox } from './zoom'

/** Zustand einer Fläche, bestimmt ihre Farbe (siehe App.css). */
export type ShapeState = 'first' | 'retry' | 'missed' | 'wrong' | 'reveal'

/** Was ein Klick getroffen hat: eine Fläche oder ein Punkt (mit dessen Namen, z.B. «Bern»). */
export interface MapHit {
  id: string
  name?: string
}

interface Props {
  map: MapData
  /** IDs der Flächen, die man anklicken kann. Alle anderen sind graue Umgebung. */
  clickable: ReadonlySet<string>
  states?: ReadonlyMap<string, ShapeState>
  /** Stecknadel an dieser Stelle (in Kartenpixeln). */
  pin?: [number, number] | null
  /**
   * Punkte statt Flächen anklicken (z.B. Hauptstädte). Die Flächen sind dann nur Hintergrund; `clickable` hebt
   * sie hell hervor, `states` färbt die Punkte.
   */
  points?: readonly MapPoint[]
  /**
   * Ohne onSelect ist die Karte nur zum Anschauen. Bei Flächen genau ein Treffer; bei Punkten alle, die sich an
   * der Klickstelle überdecken, der nächste zuerst.
   */
  onSelect?: (hits: MapHit[], point: [number, number]) => void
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
/** Radius der Punkte auf dem Bildschirm (bleibt beim Zoomen gleich). */
const POINT_SCREEN_RADIUS = 4
/** Ein Punkt gilt als getroffen, wenn der Klick so nah ist (Bildschirmpixel, grosszügig für Finger). */
const POINT_HIT_RADIUS = 12
/**
 * Punkte, die höchstens so viel weiter weg sind als der nächste, gelten auch als getroffen: Sie überdecken sich
 * auf dem Bildschirm (z.B. Rom und Vatikanstadt) und lassen sich erst stark gezoomt auseinanderhalten.
 */
const POINT_OVERLAP = 4

/** Getroffene Punkte, der nächste zuerst. Radius und Überdeckung in Kartenpixeln. */
function hitPoints(
  points: readonly MapPoint[],
  [x, y]: [number, number],
  radius: number,
  overlap: number,
): MapHit[] {
  const near = points
    .map((point) => ({ point, distance: Math.hypot(point.at[0] - x, point.at[1] - y) }))
    .filter(({ distance }) => distance <= radius)
    .sort((a, b) => a.distance - b.distance)
  if (near.length === 0) return []
  return near
    .filter(({ distance }) => distance <= near[0].distance + overlap)
    .map(({ point }) => ({ id: point.id, name: point.name }))
}

/** SVG-Karte, auf der jede Fläche (z.B. jedes Land) einzeln anklickbar ist; zoom- und verschiebbar. */
export function ClickableMap({
  map,
  clickable,
  states,
  pin,
  points,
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
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return
    // Bildschirmkoordinaten des Klicks in Kartenpixel umrechnen (für die Stecknadel und die Punkte).
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    if (points) {
      // Punkte nach Abstand statt nach dem Element unter der Maus: So zählen sich überdeckende Punkte alle.
      const hits = hitPoints(points, [x, y], POINT_HIT_RADIUS / zoom.scale, POINT_OVERLAP / zoom.scale)
      if (hits.length > 0) onSelect(hits, [x, y])
      return
    }
    const id = (event.target as Element).closest('[data-id]')?.getAttribute('data-id')
    if (id) onSelect([{ id }], [x, y])
  }

  function className(base: string, id: string) {
    const state = states?.get(id)
    // has-state: Zustandsfarbe hat Vorrang vor der Hover-Farbe.
    return [base, clickable.has(id) && 'is-clickable', state && `has-state is-${state}`].filter(Boolean).join(' ')
  }

  const svgClass = [
    'clickable-map',
    map.plain && 'is-plain',
    points && 'has-points',
    onSelect && 'is-interactive',
    zoom.enabled && 'is-zoomable',
  ]
    .filter(Boolean)
    .join(' ')
  const pointRadius = POINT_SCREEN_RADIUS / zoom.scale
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
          shape.water || shape.line ? (
            <path key={shape.id} d={shape.d} className={shape.water ? 'map-water' : 'map-line'} />
          ) : (
            <path
              key={shape.id}
              d={shape.d}
              // Im Punktmodus sind die Flächen nur Hintergrund: hell hervorgehoben, aber ohne Zustandsfarbe.
              className={
                points
                  ? ['map-shape', clickable.has(shape.id) && 'is-clickable'].filter(Boolean).join(' ')
                  : className('map-shape', shape.id)
              }
              data-id={!points && clickable.has(shape.id) ? shape.id : undefined}
            />
          ),
        )}
        {map.labels?.map((label) => (
          <text key={label.text} x={label.at[0]} y={label.at[1]} textAnchor={label.anchor} className="map-label">
            {label.text}
          </text>
        ))}
        {map.shapes
          .filter((shape) => !points && shape.marker && clickable.has(shape.id))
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
        {points?.map((point, index) => (
          <circle
            key={index}
            cx={point.at[0]}
            cy={point.at[1]}
            r={pointRadius}
            className={className('map-point', point.id)}
          >
            {/* Nur zum Anschauen (Auswertung): Name beim Darüberfahren zeigen. Im Quiz würde er die Lösung verraten. */}
            {!onSelect && <title>{point.name}</title>}
          </circle>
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

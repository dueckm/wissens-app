import { useMemo } from 'react'
import { curvePath, gridStep, gridValues } from '../core/plot'
import type { RealFunction, View } from '../core/plot'

/** Breite des Bildes in Pixeln; die Höhe folgt aus dem Ausschnitt (gleicher Massstab auf beiden Achsen). */
const WIDTH = 400
const ARROW = 8
/** Mindestabstand einer Zahl vom Bildrand in Pixeln (waagrecht: halbe Breite von «−0.5»). */
const LABEL_MARGIN_X = 16
const LABEL_MARGIN_Y = 10
const NUMBER = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 3 })

/** Zahl an der Achse, mit echtem Minuszeichen. */
function formatNumber(value: number): string {
  return NUMBER.format(value).replace('-', '−')
}

interface Props {
  f: RealFunction
  view: View
  /** Beschreibung für Screenreader; darf die Lösung nicht verraten. */
  label: string
  className?: string
}

/** Graph einer Funktion mit Raster, Achsen und Zahlen an den Achsen. */
export function FunctionGraph({ f, view, label, className }: Props) {
  const xSpan = view.xMax - view.xMin
  const ySpan = view.yMax - view.yMin
  const height = Math.round((WIDTH * ySpan) / xSpan)
  const curve = useMemo(() => curvePath(f, view, { width: WIDTH, height }), [f, view, height])

  const toX = (x: number) => ((x - view.xMin) / xSpan) * WIDTH
  const toY = (y: number) => ((view.yMax - y) / ySpan) * height
  const step = gridStep(view)
  const xs = gridValues(view.xMin, view.xMax, step)
  const ys = gridValues(view.yMin, view.yMax, step)
  // Achsen durch den Ursprung; liegt er ausserhalb, am Rand.
  const originX = Math.min(WIDTH, Math.max(0, toX(0)))
  const originY = Math.min(height, Math.max(0, toY(0)))
  // Keine Zahl direkt am Rand (in Pixeln): Sie würde abgeschnitten.
  const labeledXs = xs.filter((x) => x !== 0 && toX(x) > LABEL_MARGIN_X && toX(x) < WIDTH - LABEL_MARGIN_X)
  const labeledYs = ys.filter((y) => y !== 0 && toY(y) > LABEL_MARGIN_Y && toY(y) < height - LABEL_MARGIN_Y)

  return (
    <svg
      className={className ? `function-graph ${className}` : 'function-graph'}
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={label}
    >
      <g className="graph-grid">
        {xs.map((x) => (
          <line key={`x${x}`} x1={toX(x)} x2={toX(x)} y1={0} y2={height} />
        ))}
        {ys.map((y) => (
          <line key={`y${y}`} x1={0} x2={WIDTH} y1={toY(y)} y2={toY(y)} />
        ))}
      </g>
      <g className="graph-axes">
        <path
          d={`M0 ${originY}H${WIDTH}M${WIDTH - ARROW} ${originY - ARROW / 2}L${WIDTH} ${originY}L${WIDTH - ARROW} ${originY + ARROW / 2}`}
        />
        <path
          d={`M${originX} ${height}V0M${originX - ARROW / 2} ${ARROW}L${originX} 0L${originX + ARROW / 2} ${ARROW}`}
        />
      </g>
      <g className="graph-labels">
        {labeledXs.map((x) => (
          <text key={`x${x}`} x={toX(x)} y={originY + 16} textAnchor="middle">
            {formatNumber(x)}
          </text>
        ))}
        {labeledYs.map((y) => (
          <text key={`y${y}`} x={originX - 6} y={toY(y) + 4.5} textAnchor="end">
            {formatNumber(y)}
          </text>
        ))}
        <text className="graph-axis-name" x={WIDTH - 4} y={originY - 9} textAnchor="end">
          x
        </text>
        <text className="graph-axis-name" x={originX + 9} y={13}>
          y
        </text>
      </g>
      <path className="graph-curve" d={curve} />
    </svg>
  )
}

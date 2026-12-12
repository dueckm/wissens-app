// Gesten für Zoomen und Verschieben: Mausrad/Trackpad, Ziehen mit Maus oder Finger, zwei Finger (Pinch).

import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { clampView, clampWidth, fullView, zoomAround } from './zoom'
import type { ViewBox } from './zoom'

interface Size {
  width: number
  height: number
}

interface Options {
  map: Size
  /** Aktueller Ausschnitt; null = ganze Karte. */
  view: ViewBox | null
  /** Ohne onViewChange lässt sich die Karte nicht zoomen. */
  onViewChange?: (view: ViewBox | null) => void
}

interface Point {
  x: number
  y: number
}

/** Zustand zu Beginn einer Geste; alle Bewegungen werden davon aus berechnet. */
interface Gesture {
  startView: ViewBox
  /** Lage des SVG auf dem Bildschirm (ändert sich während der Geste nicht) */
  rect: DOMRect
  /** Abstand der zwei Finger zu Beginn (0 bei einem Finger oder der Maus) */
  startDistance: number
  /** Kartenpunkt unter dem Mittelpunkt der Finger: bleibt während der Geste unter den Fingern. */
  anchor: Point
}

/** Ab so vielen Pixeln Bewegung ist es Verschieben statt Klicken. */
const DRAG_THRESHOLD = 5

function center(points: Point[]): Point {
  return {
    x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
    y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
  }
}

function distance(points: Point[]): number {
  return points.length < 2 ? 0 : Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)
}

/** Wo der Ausschnitt auf dem Bildschirm liegt: Das SVG zentriert die Karte, wenn rundherum Platz bleibt. */
function placement(view: ViewBox, rect: DOMRect) {
  const scale = Math.min(rect.width / view.w, rect.height / view.h)
  return {
    scale,
    left: rect.left + (rect.width - view.w * scale) / 2,
    top: rect.top + (rect.height - view.h * scale) / 2,
  }
}

/** Bildschirmpunkt in Kartenpixel umrechnen. */
function toMap(view: ViewBox, rect: DOMRect, point: Point): Point {
  const { scale, left, top } = placement(view, rect)
  return { x: view.x + (point.x - left) / scale, y: view.y + (point.y - top) / scale }
}

/** Zeiger an die Karte binden, damit Bewegungen auch ausserhalb ankommen. */
function capture(element: Element, pointerId: number) {
  try {
    element.setPointerCapture(pointerId)
  } catch {
    // Zeiger ist schon nicht mehr aktiv (z.B. Finger bereits weg): nichts zu tun.
  }
}

export function useZoomPan({ map, view, onViewChange }: Options) {
  const svgRef = useRef<SVGSVGElement>(null)
  const current = view ?? fullView(map)
  const enabled = onViewChange !== undefined

  const pointers = useRef(new Map<number, Point>())
  const downAt = useRef<Point | null>(null)
  const gesture = useRef<Gesture | null>(null)
  const dragged = useRef(false)

  // Neuester Stand für die Ereignis-Handler. view wird beim Zoomen sofort nachgeführt, weil React erst nach
  // dem Ereignis neu zeichnet; sonst würde ein schnell folgendes Ereignis mit dem alten Ausschnitt rechnen.
  const latest = useRef({ view: current, map, onViewChange })
  useEffect(() => {
    latest.current = { view: current, map, onViewChange }
  })

  function setView(next: ViewBox) {
    const { map, onViewChange } = latest.current
    latest.current.view = next
    // Ganz herausgezoomt heisst wieder «ganze Karte».
    onViewChange?.(next.w >= map.width - 0.01 ? null : next)
  }

  // Grösse des SVG auf dem Bildschirm, damit Kreise und Stecknadel immer gleich gross erscheinen.
  const [size, setSize] = useState<Size | null>(null)
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])
  const scale = size ? Math.min(size.width / current.w, size.height / current.h) : 1

  // Das Mausrad braucht einen eigenen Listener: React meldet Rad-Ereignisse «passiv» an, dann liesse sich
  // das Scrollen der Seite nicht verhindern.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || !enabled) return
    function onWheel(event: WheelEvent) {
      if (!svg) return
      event.preventDefault()
      const { view, map } = latest.current
      const point = toMap(view, svg.getBoundingClientRect(), { x: event.clientX, y: event.clientY })
      // deltaMode 1 = Zeilen (manche Mäuse), sonst Pixel (Trackpad).
      const factor = Math.exp(-event.deltaY * (event.deltaMode === 1 ? 0.05 : 0.002))
      setView(zoomAround(view, factor, point.x, point.y, map))
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [enabled])

  function startGesture() {
    const points = [...pointers.current.values()]
    const rect = svgRef.current?.getBoundingClientRect()
    if (points.length === 0 || !rect) return
    const startView = latest.current.view
    gesture.current = { startView, rect, startDistance: distance(points), anchor: toMap(startView, rect, center(points)) }
  }

  function moveGesture() {
    const g = gesture.current
    if (!g) return
    const points = [...pointers.current.values()]
    const factor = g.startDistance > 0 && points.length > 1 ? distance(points) / g.startDistance : 1
    const w = clampWidth(g.startView.w / factor, map)
    const h = (w * map.height) / map.width
    // Ausschnitt so legen, dass der Ankerpunkt unter dem Mittelpunkt der Finger liegt.
    const { scale, left, top } = placement({ x: 0, y: 0, w, h }, g.rect)
    const middle = center(points)
    setView(clampView({ x: g.anchor.x - (middle.x - left) / scale, y: g.anchor.y - (middle.y - top) / scale, w, h }, map))
  }

  function onPointerDown(event: PointerEvent<SVGSVGElement>) {
    if (!enabled) return
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.current.size === 1) {
      dragged.current = false
      downAt.current = { x: event.clientX, y: event.clientY }
      gesture.current = null
    } else {
      // Zweiter Finger: ab jetzt Pinch-Geste, kein Klick.
      dragged.current = true
      capture(event.currentTarget, event.pointerId)
      startGesture()
    }
  }

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    if (!pointers.current.has(event.pointerId)) return
    // Maustaste ausserhalb der Karte losgelassen: Das «Loslassen» kam nie an, also hier beenden.
    if (event.pointerType === 'mouse' && event.buttons === 0) {
      onPointerEnd(event)
      return
    }
    if (!gesture.current) {
      const start = downAt.current
      if (!start || Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD) return
      // Erst ab einer gewissen Bewegung verschieben, sonst wäre jeder Klick ein kleines Ziehen.
      // Die Geste beginnt dort, wo gedrückt wurde, damit die Karte der ganzen Bewegung folgt.
      dragged.current = true
      capture(event.currentTarget, event.pointerId)
      startGesture()
    }
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    moveGesture()
  }

  function onPointerEnd(event: PointerEvent<SVGSVGElement>) {
    if (!pointers.current.has(event.pointerId)) return
    // Die Stelle des Loslassens zählt noch zur Bewegung (nicht immer kam vorher eine letzte Bewegung an).
    if (event.type === 'pointerup' && gesture.current) {
      pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
      moveGesture()
    }
    pointers.current.delete(event.pointerId)
    // Von zwei Fingern auf einen: mit dem verbleibenden Finger weiter verschieben.
    if (pointers.current.size > 0) startGesture()
    else gesture.current = null
  }

  /** true, wenn der letzte Klick eigentlich das Ende eines Ziehens war (dann nicht als Antwort werten). */
  function consumeDrag(): boolean {
    const wasDrag = dragged.current
    dragged.current = false
    return wasDrag
  }

  function zoomBy(factor: number) {
    const { view, map } = latest.current
    setView(zoomAround(view, factor, view.x + view.w / 2, view.y + view.h / 2, map))
  }

  return {
    svgRef,
    viewBox: `${current.x} ${current.y} ${current.w} ${current.h}`,
    zoom: map.width / current.w,
    /** Bildschirmpixel pro Kartenpixel */
    scale,
    enabled,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    },
    consumeDrag,
    zoomBy,
    reset: () => setView(fullView(map)),
  }
}

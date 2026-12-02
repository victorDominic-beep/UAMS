import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"

const TILE_COLUMNS = 12
const TILE_ROWS = 9

export function InteractiveTileField({ className = "" }) {
  const fieldRef = useRef(null)
  const tilesRef = useRef([])
  const frameRef = useRef(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  const settle = () => {
    tilesRef.current.forEach((tile) => {
      if (!tile) return
      tile.style.setProperty("--tile-response", "0")
      tile.style.setProperty("--tile-x", "0px")
      tile.style.setProperty("--tile-y", "0px")
      tile.style.setProperty("--tile-z", "0px")
      tile.style.setProperty("--tile-rotate", "0deg")
    })
  }

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return
    const rect = fieldRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      tilesRef.current.forEach((tile, index) => {
        if (!tile) return
        const col = index % TILE_COLUMNS
        const row = Math.floor(index / TILE_COLUMNS)
        const centerX = ((col + 0.5) / TILE_COLUMNS) * rect.width
        const centerY = ((row + 0.5) / TILE_ROWS) * rect.height
        const dx = centerX - x
        const dy = centerY - y
        const distance = Math.hypot(dx, dy)
        const influence = Math.max(0, 1 - distance / 150)
        const lift = influence * 14
        const rotate = influence * (dx === 0 ? 0 : Math.sign(dx) * 7)
        tile.style.setProperty(
          "--tile-x",
          `${dx === 0 ? 0 : (-dx / distance) * lift}px`,
        )
        tile.style.setProperty("--tile-y", `${-lift}px`)
        tile.style.setProperty("--tile-z", `${influence * 18}px`)
        tile.style.setProperty("--tile-rotate", `${rotate}deg`)
        tile.style.setProperty("--tile-response", `${influence}`)
      })
    })
  }

  return (
    <div
      ref={fieldRef}
      className={`uams-tile-field ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={settle}
      aria-hidden="true"
    >
      {Array.from({ length: TILE_COLUMNS * TILE_ROWS }, (_, index) => (
        <span
          className="uams-tile"
          key={index}
          ref={(node) => {
            tilesRef.current[index] = node
          }}
          style={{ "--tile-index": index }}
        />
      ))}
    </div>
  )
}

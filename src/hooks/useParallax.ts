import { useRef, useEffect, useState, useCallback } from 'react'

/** 鼠标视差 lerp：返回 {x,y} 偏移量供地图层 transform 使用 */
export function useParallax(strength = 14) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const offsetRef = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const rafRef = useRef(0)
  const running = useRef(false)

  const EPSILON = 0.01

  const startLoop = useCallback(() => {
    if (running.current) return
    running.current = true
    const loop = () => {
      const dx = target.current.x - current.current.x
      const dy = target.current.y - current.current.y
      if (Math.abs(dx) < EPSILON && Math.abs(dy) < EPSILON) {
        current.current.x = target.current.x
        current.current.y = target.current.y
        if (Math.abs(target.current.x - offsetRef.current.x) > EPSILON || Math.abs(target.current.y - offsetRef.current.y) > EPSILON) {
          const pos = { x: current.current.x, y: current.current.y }
          offsetRef.current = pos
          setOffset(pos)
        }
        running.current = false
        return
      }
      const nx = current.current.x + dx * 0.06
      const ny = current.current.y + dy * 0.06
      current.current.x = nx
      current.current.y = ny
      if (Math.abs(nx - offsetRef.current.x) > EPSILON || Math.abs(ny - offsetRef.current.y) > EPSILON) {
        const pos = { x: nx, y: ny }
        offsetRef.current = pos
        setOffset(pos)
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * -strength
      target.current.y = (e.clientY / window.innerHeight - 0.5) * -strength * 0.7
      startLoop()
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
      running.current = false
    }
  }, [strength, startLoop])

  return offset
}

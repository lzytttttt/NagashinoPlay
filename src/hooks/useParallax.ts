import { useRef, useEffect, useState } from 'react'

/** 鼠标视差 lerp：返回 {x,y} 偏移量供地图层 transform 使用 */
export function useParallax(strength = 14) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * -strength
      target.current.y = (e.clientY / window.innerHeight - 0.5) * -strength * 0.7
    }
    window.addEventListener('mousemove', onMove)
    let raf = 0
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.06
      current.current.y += (target.current.y - current.current.y) * 0.06
      setOffset({ x: current.current.x, y: current.current.y })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [strength])

  return offset
}

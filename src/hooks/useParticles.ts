import { useRef, useEffect } from 'react'

interface Particle {
  x: number; y: number; vx: number; vy: number
  life: number; max: number; size: number
  hue: number; sat: number; lit: number
  active: boolean
}

/** canvas 粒子系统：特写场景启用（夜袭火星/齐射硝烟/溃退尘烟） */
export function useParticles(sceneType: string | null) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const poolRef = useRef<Particle[]>([])
  const pIdxRef = useRef(0)
  const rafRef = useRef(0)
  const sceneRef = useRef(sceneType)
  sceneRef.current = sceneType

  // Init pool once (200 particles)
  useEffect(() => {
    const pool: Particle[] = []
    for (let i = 0; i < 200; i++)
      pool.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 2, hue: 30, sat: 85, lit: 60, active: false })
    poolRef.current = pool
  }, [])

  useEffect(() => {
    if (!sceneType) {
      // clear canvas when inactive
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext('2d')
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
      return
    }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()

    const spawn = () => {
      const s = sceneRef.current
      const pool = poolRef.current
      const p = pool[pIdxRef.current]; pIdxRef.current = (pIdxRef.current + 1) % pool.length

      if (s === 'teppo' || s === 'volley') {
        p.x = -10 + Math.random() * canvas.width * 0.15
        p.y = canvas.height * 0.25 + Math.random() * canvas.height * 0.4
        p.vx = Math.random() * 1.5 + 0.5
        p.vy = (Math.random() - 0.5) * 0.2
        p.life = 0; p.max = 80 + Math.random() * 60
        p.size = 3 + Math.random() * 2
        p.hue = 180 + Math.random() * 40; p.sat = 8 + Math.random() * 12; p.lit = 75 + Math.random() * 15
      } else if (s === 'rout') {
        p.x = Math.random() * canvas.width
        p.y = canvas.height * 0.8 + Math.random() * canvas.height * 0.15
        p.vx = (Math.random() - 0.5) * 1.2
        p.vy = -(Math.random() * 0.8 + 0.2)
        p.life = 0; p.max = 30 + Math.random() * 30
        p.size = 2 + Math.random() * 2
        p.hue = 35 + Math.random() * 15; p.sat = 40 + Math.random() * 20; p.lit = 50 + Math.random() * 15
      } else if (s === 'fallen') {
        p.x = canvas.width * 0.15 + Math.random() * canvas.width * 0.7
        p.y = canvas.height * 0.05 + Math.random() * canvas.height * 0.15
        p.vx = (Math.random() - 0.5) * 0.3
        p.vy = Math.random() * 0.6 + 0.2
        p.life = 0; p.max = 80 + Math.random() * 60
        p.size = 1 + Math.random() * 2
        p.hue = 0; p.sat = 0; p.lit = 20 + Math.random() * 20
      } else {
        // night / torii — orange embers (original behavior)
        p.x = Math.random() * canvas.width
        p.y = canvas.height * 0.55 + Math.random() * canvas.height * 0.3
        p.vx = (Math.random() - 0.5) * 0.6
        p.vy = -(Math.random() * 1.4 + 0.4)
        p.life = 0; p.max = 60 + Math.random() * 60
        p.size = 1.5 + Math.random() * 2.5
        p.hue = Math.random() < 0.5 ? 18 : 38; p.sat = 85; p.lit = 60
      }
      p.active = true
    }

    let last = 0
    const draw = (ts: number) => {
      if (!last) last = ts
      const dt = Math.min((ts - last) / 16.67, 3) // normalize to 60fps, cap at 3x
      last = ts
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // scene-specific spawn frequency
      const s = sceneRef.current
      if (s === 'teppo' || s === 'volley') {
        if (Math.random() < 0.5) spawn()
        if (Math.random() < 0.2) spawn()
      } else if (s === 'fallen') {
        if (Math.random() < 0.3) spawn()
      } else {
        if (Math.random() < 0.4) spawn()
      }

      ctx.globalCompositeOperation = 'lighter'
      for (const p of poolRef.current) {
        if (!p.active) continue
        p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt
        if (s !== 'teppo' && s !== 'volley') p.vy *= Math.pow(0.99, dt)
        if (p.life > p.max) { p.active = false; continue }
        const fade = s === 'rout'
          ? Math.pow(1 - p.life / p.max, 2)
          : s === 'fallen'
            ? Math.pow(1 - p.life / p.max, 0.5)
            : 1 - p.life / p.max
        const a = fade * (s === 'teppo' || s === 'volley' ? 0.35 : 0.9)
        const r = p.size * (s === 'teppo' || s === 'volley' ? 6 : 3)
        ctx.globalAlpha = a
        ctx.fillStyle = `hsla(${p.hue},${p.sat}%,${Math.min(p.lit + 5, 100)}%,1)`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill()
        // Soft glow: larger semi-transparent circle (no shadowBlur, no gradient alloc)
        if (r > 1) {
          ctx.globalAlpha = a * 0.35
          ctx.fillStyle = `hsla(${p.hue},${p.sat}%,${p.lit}%,1)`
          ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.283); ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', resize) }
  }, [sceneType])

  return canvasRef
}

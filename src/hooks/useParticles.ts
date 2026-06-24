import { useRef, useEffect } from 'react'

interface Particle { x:number; y:number; vx:number; vy:number; life:number; max:number; size:number; hue:number; active:boolean }

/** canvas 粒子系统：特写场景启用（夜袭火星/齐射硝烟/溃退尘烟） */
export function useParticles(active: boolean) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const poolRef = useRef<Particle[]>([])
  const pIdxRef = useRef(0)
  const rafRef = useRef(0)

  useEffect(() => {
    const pool: Particle[] = []
    for (let i = 0; i < 80; i++) pool.push({ x:0,y:0,vx:0,vy:0,life:0,max:1,size:2,hue:30,active:false })
    poolRef.current = pool
  }, [])

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()

    const spawn = () => {
      const pool = poolRef.current
      const p = pool[pIdxRef.current]; pIdxRef.current = (pIdxRef.current + 1) % pool.length
      p.x = Math.random() * canvas.width
      p.y = canvas.height * 0.55 + Math.random() * canvas.height * 0.3
      p.vx = (Math.random() - 0.5) * 0.6
      p.vy = -Math.random() * 1.4 - 0.4
      p.life = 0; p.max = 60 + Math.random() * 60
      p.size = 1.5 + Math.random() * 2.5
      p.hue = Math.random() < 0.5 ? 18 : 38
      p.active = true
    }

    let last = 0
    const draw = (ts: number) => {
      if (!last) last = ts
      const dt = ts - last; last = ts
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (Math.random() < 0.5) spawn()
      ctx.globalCompositeOperation = 'lighter'
      for (const p of poolRef.current) {
        if (!p.active) continue
        p.life += 1; p.x += p.vx; p.y += p.vy; p.vy *= 0.99
        if (p.life > p.max) { p.active = false; continue }
        const a = 1 - p.life / p.max
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        g.addColorStop(0, `hsla(${p.hue},85%,60%,${a * 0.9})`)
        g.addColorStop(1, `hsla(${p.hue},85%,40%,0)`)
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 3, 0, 7); ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', resize) }
  }, [active])

  return canvasRef
}

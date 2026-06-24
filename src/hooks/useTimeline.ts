import { useRef, useState, useEffect, useCallback } from 'react'
import { NODES } from '../data/nodes'

export interface TimelineState {
  idx: number
  t: number       // 当前节点内进度 0..1
  playing: boolean
}

/** 时间轴状态机：rAF 主循环驱动节点推进，支持暂停/跳转/拖拽 */
export function useTimeline() {
  const [state, setState] = useState<TimelineState>({ idx: 0, t: 0, playing: true })
  const stateRef = useRef(state)
  stateRef.current = state
  const lastRef = useRef(0)

  // rAF 主循环
  useEffect(() => {
    let raf = 0
    const loop = (ts: number) => {
      if (!lastRef.current) lastRef.current = ts
      const dt = ts - lastRef.current
      lastRef.current = ts
      const s = stateRef.current
      if (s.playing && !document.hidden) {
        let nt = s.t + dt / (NODES[s.idx].dur * 1000)
        let nidx = s.idx
        if (nt >= 1) {
          nt = 0
          nidx = (s.idx + 1) % NODES.length
        }
        if (nidx !== s.idx || Math.abs(nt - s.t) > 0.002) {
          setState(prev => ({ ...prev, idx: nidx, t: nt }))
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const playPause = useCallback(() => {
    setState(s => ({ ...s, playing: !s.playing }))
  }, [])

  const gotoNode = useCallback((i: number) => {
    setState(s => ({ ...s, idx: i, t: 0 }))
  }, [])

  const seek = useCallback((progress: number) => {
    // progress: 0..1 全局进度
    const total = NODES.length
    const p = Math.max(0, Math.min(1, progress))
    const idx = Math.min(total - 1, Math.floor(p * total))
    const t = p * total - idx
    setState(s => ({ ...s, idx, t, playing: false }))
  }, [])

  const prev = useCallback(() => {
    setState(s => ({ ...s, idx: (s.idx - 1 + NODES.length) % NODES.length, t: 0 }))
  }, [])

  const next = useCallback(() => {
    setState(s => ({ ...s, idx: (s.idx + 1) % NODES.length, t: 0 }))
  }, [])

  // 键盘
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); playPause() }
      else if (e.code === 'ArrowLeft') { prev() }
      else if (e.code === 'ArrowRight') { next() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [playPause, prev, next])

  return { state, playPause, gotoNode, seek, prev, next }
}

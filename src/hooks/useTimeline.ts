import { useRef, useState, useEffect, useCallback } from 'react'
import { NODES } from '../data/nodes'

export interface TimelineState {
  idx: number
  t: number       // 当前节点内进度 0..1
  playing: boolean
}

const STORAGE_KEY = 'nagashino-progress'

function loadProgress(): { idx: number; playing: boolean } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (typeof data.idx === 'number' && data.idx >= 0 && data.idx < NODES.length) {
      return { idx: data.idx, playing: !!data.playing }
    }
  } catch { /* ignore */ }
  return null
}

function saveProgress(idx: number, playing: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ idx, playing }))
  } catch { /* quota exceeded, ignore */ }
}

/** 时间轴状态机：rAF 主循环驱动节点推进，支持暂停/跳转/拖拽 + localStorage 恢复 */
export function useTimeline() {
  const saved = loadProgress()
  const [idx, setIdx] = useState(saved?.idx ?? 0)
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(saved?.playing ?? true)
  const idxRef = useRef(0)
  const tRef = useRef(0)
  const playingRef = useRef(true)
  const lastRef = useRef(0)
  const lastSetTRef = useRef(0)

  // Keep refs in sync (idxRef and playingRef sync on render; tRef is owned by rAF)
  idxRef.current = idx
  playingRef.current = playing

  // Save progress on node change or play/pause
  useEffect(() => {
    saveProgress(idx, playing)
  }, [idx, playing])

  // rAF 主循环 — only runs while playing & visible; restarts on play/visibility
  useEffect(() => {
    let raf = 0
    const SET_T_INTERVAL = 33 // ~30fps for React state updates
    const loop = (ts: number) => {
      if (!lastRef.current) lastRef.current = ts
      const dt = ts - lastRef.current
      lastRef.current = ts
      if (!playingRef.current || document.hidden) {
        lastRef.current = 0
        return
      }
      const nodeDur = NODES[idxRef.current].dur * 1000
      let nt = tRef.current + dt / nodeDur
      let nidx = idxRef.current
      if (nt >= 1) {
        nt = 0
        nidx = (idxRef.current + 1) % NODES.length
      }
      tRef.current = nt
      if (nidx !== idxRef.current) {
        setIdx(nidx)
        setT(nt)
        lastSetTRef.current = ts
      } else if (ts - lastSetTRef.current >= SET_T_INTERVAL) {
        setT(nt)
        lastSetTRef.current = ts
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onVis = () => { if (!document.hidden && playingRef.current && !raf) { lastRef.current = 0; raf = requestAnimationFrame(loop) } }
    document.addEventListener('visibilitychange', onVis)
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis) }
  }, [playing])

  const playPause = useCallback(() => {
    setPlaying(p => !p)
  }, [])

  const gotoNode = useCallback((i: number) => {
    setIdx(i); setT(0); tRef.current = 0
  }, [])

  const seek = useCallback((progress: number) => {
    const total = NODES.length
    const p = Math.max(0, Math.min(1, progress))
    const i = Math.min(total - 1, Math.floor(p * total))
    const newT = p * total - i
    setIdx(i); setT(newT); tRef.current = newT; setPlaying(false)
  }, [])

  const prev = useCallback(() => {
    setIdx(i => (i - 1 + NODES.length) % NODES.length); setT(0); tRef.current = 0
  }, [])

  const next = useCallback(() => {
    setIdx(i => (i + 1) % NODES.length); setT(0); tRef.current = 0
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

  const state: TimelineState = { idx, t, playing }
  return { state, playPause, gotoNode, seek, prev, next }
}

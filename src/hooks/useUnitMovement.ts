import { useMemo } from 'react'
import { FORMATIONS } from '../data/formations'
import type { Formation } from '../types'

/** Precomputed sorted state keys per formation — avoids per-frame sort */
const FORMATION_KEYS: number[][] = FORMATIONS.map(f =>
  Object.keys(f.states).map(Number).sort((a, b) => a - b)
)

/** Get current and next state for a formation at idx (single pass) */
function getStates(f: Formation, keys: number[], idx: number) {
  let curIdx = 0
  for (let i = 0; i < keys.length; i++) {
    if (keys[i] <= idx) curIdx = i
    else break
  }
  const cur = f.states[keys[curIdx]]
  const nextIdx = curIdx + 1
  const isLast = nextIdx >= keys.length
  const nxt = isLast ? cur : f.states[keys[nextIdx]]
  return { cur, nxt, isLast }
}

export interface InterpolatedFormation {
  formation: Formation
  x: number
  y: number
  casualty: number
  routed: boolean
  moving: boolean
}

/**
 * 部队移动插值：根据当前节点 idx 和节点内进度 t，
 * 在该部队 states[idx] → states[下一节点] 之间插值位置/伤亡。
 */
export function useUnitMovement(idx: number, t: number): InterpolatedFormation[] {
  return useMemo(() => {
    return FORMATIONS.map((f, fi) => {
      const { cur, nxt, isLast } = getStates(f, FORMATION_KEYS[fi], idx)
      const lerp = isLast ? 0 : t
      const x = cur.x + (nxt.x - cur.x) * lerp
      const y = cur.y + (nxt.y - cur.y) * lerp
      const casualty = cur.casualty + (nxt.casualty - cur.casualty) * lerp
      const routed = lerp > 0.5 ? nxt.routed : cur.routed
      return { formation: f, x, y, casualty, routed, moving: !isLast }
    })
  }, [idx, t])
}

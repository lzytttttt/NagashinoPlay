import { useMemo } from 'react'
import { FORMATIONS } from '../data/formations'
import type { Formation, FormationState } from '../types'

/** 获取某部队在指定节点索引下的状态（沿用最近的前一个有定义的节点） */
function getStateAt(f: Formation, idx: number): FormationState {
  const keys = Object.keys(f.states).map(Number).sort((a, b) => a - b)
  let result = f.states[keys[0]]
  for (const k of keys) {
    if (k <= idx) result = f.states[k]
    else break
  }
  return result
}

/** 获取某部队在指定节点索引的下一状态（用于插值目标） */
function getNextState(f: Formation, idx: number): { state: FormationState; isLast: boolean } {
  const keys = Object.keys(f.states).map(Number).sort((a, b) => a - b)
  let result = f.states[keys[0]]
  let found = false
  for (const k of keys) {
    if (k > idx) { result = f.states[k]; found = true; break }
  }
  return { state: result, isLast: !found }
}

export interface InterpolatedFormation {
  formation: Formation
  x: number
  y: number
  casualty: number
  routed: boolean
}

/**
 * 部队移动插值：根据当前节点 idx 和节点内进度 t，
 * 在该部队 states[idx] → states[下一节点] 之间插值位置/伤亡。
 * 这是 v2.0 替代 v1.0 箭头层的核心：部队本身在地图上移动。
 */
export function useUnitMovement(idx: number, t: number): InterpolatedFormation[] {
  return useMemo(() => {
    return FORMATIONS.map(f => {
      const cur = getStateAt(f, idx)
      const { state: nxt, isLast } = getNextState(f, idx)
      // 在当前节点内按 t 插值到下一状态；若已是最后状态则保持
      const lerp = isLast ? 0 : t
      const x = cur.x + (nxt.x - cur.x) * lerp
      const y = cur.y + (nxt.y - cur.y) * lerp
      const casualty = cur.casualty + (nxt.casualty - cur.casualty) * lerp
      // routed 用阈值切换：t>0.5 时切到下一状态
      const routed = lerp > 0.5 ? nxt.routed : cur.routed
      return { formation: f, x, y, casualty, routed }
    })
  }, [idx, t])
}

/** 兵种类型 */
export type UnitType = 'teppo' | 'yari' | 'yumi' | 'kiba' | 'hatamoto' | 'defeat'

/** 阵营 */
export type Faction = 'oda' | 'tokugawa' | 'takeda'

/** 单节点内某部队的状态 */
export interface FormationState {
  x: number
  y: number
  casualty: number      // 0~1 伤亡率
  routed: boolean       // 是否溃败/倒伏
}

/** 一支部队（一部） */
export interface Formation {
  id: string
  faction: Faction
  commander: string
  troops: number
  units: { type: UnitType; count: number }[]
  /** 每节点索引(0..11)对应的状态；未列出的节点沿用最近的前一个状态 */
  states: Record<number, FormationState>
}

/** 时间轴节点 */
export interface TimelineNode {
  title: string
  jp: string
  date: string
  dur: number           // 该节点时长（秒）
  closeup?: boolean     // 是否有特写场景
  body: string          // 史料解说（含〔出处〕）
}

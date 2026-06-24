import type { UnitType, Faction } from '../../types'

interface Props {
  type: UnitType
  faction: Faction
  count: number
  cx: number          // 集群中心 x
  cy: number          // 集群中心 y
  casualty: number    // 0~1
  routed: boolean
  scale?: number      // 缩放（地图态 0.5，特写态 1）
  moving?: boolean    // 行军中
  seed?: number       // 确定性散点种子
}

const UNIT_SYMBOL: Record<UnitType, string> = {
  teppo: '#u-teppo', yari: '#u-yari', yumi: '#u-yumi',
  kiba: '#u-kiba', hatamoto: '#u-hatamoto', defeat: '#u-defeat',
}
const FACTION_COLOR: Record<Faction, string> = { oda: 'var(--oda)', tokugawa: 'var(--tokugawa)', takeda: 'var(--takeda)' }
const UNIT_STYLE = { transition: 'opacity .8s ease, transform 1s ease, filter .8s ease' }
/** Deterministic per-index rotation for fallen units (avoids Math.random() in render) */
const fallRotation = (i: number) => -15 - ((i * 7 + 13) % 20)

/** 兵种集群：按配比铺 use 实例，伤亡灰化倒伏 */
export default function UnitCluster({ type, faction, count, cx, cy, casualty, routed, scale = 0.5, moving = false, seed = 0 }: Props) {
  const color = FACTION_COLOR[faction]
  const w = 60 * scale
  const h = 80 * scale
  const gap = w * 0.9

  const unitClass = moving ? 'marching unit-interactive' : 'unit-interactive'

  const instances = []
  for (let i = 0; i < count; i++) {
    // Sunflower spiral scatter (golden angle)
    const angle = (i * 2.399) + seed
    const r = Math.sqrt(i) * gap * 0.4
    const x = cx + r * Math.cos(angle) + Math.sin(i * 7.7) * gap * 0.15
    const y = cy + r * Math.sin(angle) + Math.sin(i * 7.7) * gap * 0.15
    const isCasualty = i / count < casualty
    const useType = routed && isCasualty ? '#u-defeat' : UNIT_SYMBOL[type]
    instances.push(
      <use
        key={i}
        href={useType}
        x={x}
        y={y}
        width={w}
        height={h}
        className={`${unitClass}${isCasualty ? ' casualty' : ''}`}
        style={{ color, ...UNIT_STYLE }}
        transform={routed && isCasualty ? `rotate(${fallRotation(i)} ${x + w / 2} ${y + h})` : undefined}
      />
    )
  }

  return <g>{instances}</g>
}

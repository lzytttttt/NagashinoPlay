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
}

const UNIT_SYMBOL: Record<UnitType, string> = {
  teppo: '#u-teppo', yari: '#u-yari', yumi: '#u-yumi',
  kiba: '#u-kiba', hatamoto: '#u-hatamoto', defeat: '#u-defeat',
}
const FACTION_COLOR: Record<Faction, string> = { oda: 'var(--oda)', tokugawa: 'var(--tokugawa)', takeda: 'var(--takeda)' }

/** 兵种集群：按配比铺 use 实例，伤亡灰化倒伏 */
export default function UnitCluster({ type, faction, count, cx, cy, casualty, routed, scale = 0.5 }: Props) {
  const color = FACTION_COLOR[faction]
  const w = 60 * scale
  const h = 80 * scale
  // 排成网格
  const cols = Math.ceil(Math.sqrt(count))
  const rows = Math.ceil(count / cols)
  const gap = w * 0.9
  const startX = cx - (cols - 1) * gap / 2 - w / 2
  const startY = cy - (rows - 1) * gap * 0.7 / 2 - h / 2

  const instances = []
  for (let i = 0; i < count; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    const x = startX + col * gap
    const y = startY + row * gap * 0.7
    // 按 casualty 比例决定该实例是否倒伏/灰化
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
        className={`unit${isCasualty ? ' casualty' : ''}`}
        style={{ color, transition: 'opacity .8s ease, transform 1s ease, filter .8s ease' }}
        transform={routed && isCasualty ? `rotate(${-15 - Math.random() * 20} ${x + w / 2} ${y + h})` : undefined}
      />
    )
  }

  return <g>{instances}</g>
}

import type { Faction } from '../../types'

interface Props {
  faction: Faction
  commander: string
  troops: number
  x: number
  y: number
  isHonjin?: boolean
  onHover?: (data: { x: number; y: number; name: string; faction: string; detail: string } | null) => void
}

const KAMON_ID: Record<Faction, string> = { oda: '#k-oda', tokugawa: '#k-tokugawa', takeda: '#k-takeda' }
const FACTION_COLOR: Record<Faction, string> = { oda: 'var(--oda)', tokugawa: 'var(--tokugawa)', takeda: 'var(--takeda)' }
const FACTION_HEX: Record<Faction, string> = { oda: '#2c4a6b', tokugawa: '#3a5f47', takeda: '#9e2b25' }

/** 武将旗指物：旗杆 + 旗面(阵营色) + 家纹 + 名 + 本阵马印 */
export default function Commander({ faction, commander, troops, x, y, isHonjin, onHover }: Props) {
  const color = FACTION_COLOR[faction]
  const r = isHonjin ? 24 : 18
  const flagW = isHonjin ? 16 : 14

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (onHover) {
      onHover({
        x: e.clientX,
        y: e.clientY,
        name: commander,
        faction,
        detail: `兵力 ${troops.toLocaleString()}`,
      })
    }
  }

  return (
    <g
      className="commander-interactive"
      style={{ color, transition: 'transform 1.2s cubic-bezier(.4,0,.2,1)' }}
      transform={`translate(${x},${y})`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => onHover?.(null)}
    >
      {/* 陣形云 */}
      <ellipse className="formation-cloud" cx="0" cy="0" rx={isHonjin ? 75 : 90} ry={isHonjin ? 48 : 50} fill={color} opacity=".18" />
      {/* 兵力徽 */}
      <circle cx="0" cy="0" r={r} fill="var(--paper-dark)" stroke={isHonjin ? 'var(--gold)' : color} strokeWidth={isHonjin ? 2.5 : 2} />
      <use href={KAMON_ID[faction]} x={-r * 0.8} y={-r * 0.95} width={r * 1.6} height={r * 1.9} />
      {/* 旗指物（带飘动动画） */}
      <g className="flag-wave" transform={`translate(${-flagW / 2 - 18},${-30})`}>
        <use href="#flag" width={flagW} height={isHonjin ? 54 : 50} />
      </g>
      <text x={-30} y={r + 16} fontSize={isHonjin ? 12 : 11} fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight={isHonjin ? 'bold' : 'normal'} textAnchor="middle">
        {commander}
      </text>
      {isHonjin && (
        <circle cx={r + 4} cy={-r - 2} r="6" fill="var(--gold)" stroke="var(--ink-deep)" strokeWidth="1" filter="url(#glow)" className="pulse" />
      )}
    </g>
  )
}

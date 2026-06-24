
import type { InterpolatedFormation } from '../../hooks/useUnitMovement'
import Commander from './Commander'
import UnitCluster from './UnitCluster'

interface TooltipData {
  x: number; y: number; name: string; faction: string; detail: string
}
interface Props {
  formations: InterpolatedFormation[]
  onCommanderHover?: (data: TooltipData | null) => void
}

/** 布阵层：按插值后位置渲染各部队（武将旗 + 兵种集群），驱动移动动画 */
export default function FormationLayer({ formations, onCommanderHover }: Props) {
  return (
    <g className="formation-layer">
      {formations.map(({ formation: f, x, y, casualty, routed, moving }) => {
        const isHonjin = f.id.endsWith('honjin')
        const seed = f.id.charCodeAt(0) + f.id.charCodeAt(f.id.length - 1)
        return (
          <g key={f.id} style={{ transition: 'opacity .8s ease' }}>
            <Commander
              faction={f.faction}
              commander={f.commander}
              troops={f.troops}
              x={x}
              y={y}
              isHonjin={isHonjin}
              onHover={onCommanderHover}
            />
            {/* 兵种集群围绕武将旗分布 */}
            {f.units.map((u, i) => {
              const offsetX = (i - (f.units.length - 1) / 2) * 50
              const offsetY = 35
              return (
                <UnitCluster
                  key={`${f.id}-${u.type}`}
                  type={routed ? 'defeat' : u.type}
                  faction={f.faction}
                  count={u.count}
                  cx={x + offsetX}
                  cy={y + offsetY}
                  casualty={casualty}
                  routed={routed}
                  scale={0.5}
                  moving={moving}
                  seed={seed}
                />
              )
            })}
            {/* Dust trail behind moving formations */}
            {moving && (
              <>
                <circle cx={x - 15} cy={y + 40} r="4" fill="var(--ink-mist)" className="dust-trail" opacity=".4" />
                <circle cx={x + 10} cy={y + 35} r="3" fill="var(--ink-mist)" className="dust-trail" opacity=".4" />
                <circle cx={x - 5} cy={y + 45} r="5" fill="var(--ink-mist)" className="dust-trail" opacity=".4" />
              </>
            )}
          </g>
        )
      })}
    </g>
  )
}

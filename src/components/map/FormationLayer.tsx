import type { InterpolatedFormation } from '../../hooks/useUnitMovement'
import Commander from './Commander'
import UnitCluster from './UnitCluster'

interface Props {
  formations: InterpolatedFormation[]
}

/** 布阵层：按插值后位置渲染各部队（武将旗 + 兵种集群），驱动移动动画 */
export default function FormationLayer({ formations }: Props) {
  return (
    <g className="formation-layer">
      {formations.map(({ formation: f, x, y, casualty, routed }) => {
        const isHonjin = f.id.endsWith('honjin')
        return (
          <g key={f.id} style={{ transition: 'opacity .8s ease' }}>
            <Commander
              faction={f.faction}
              commander={f.commander}
              troops={f.troops}
              x={x}
              y={y}
              isHonjin={isHonjin}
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
                />
              )
            })}
          </g>
        )
      })}
    </g>
  )
}

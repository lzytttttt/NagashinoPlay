import SvgDefs from '../../svg/SvgDefs'
import Terrain from './Terrain'
import FormationLayer from './FormationLayer'
import type { InterpolatedFormation } from '../../hooks/useUnitMovement'

interface Props {
  idx: number
  t: number
  formations: InterpolatedFormation[]
  parallax: { x: number; y: number }
}

/** 战场地图容器 viewBox 0 0 1600 1000 */
export default function BattlefieldMap({ idx, t, formations, parallax }: Props) {
  return (
    <svg className="map" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"
      style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}>
      <SvgDefs />
      <Terrain idx={idx} t={t} />
      <FormationLayer formations={formations} />
    </svg>
  )
}

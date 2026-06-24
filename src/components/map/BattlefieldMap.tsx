import SvgDefs from '../../svg/SvgDefs'

import Terrain from './Terrain'
import FormationLayer from './FormationLayer'
import type { InterpolatedFormation } from '../../hooks/useUnitMovement'

interface TooltipData {
  x: number; y: number; name: string; faction: string; detail: string
}
interface Props {
  idx: number
  formations: InterpolatedFormation[]
  parallax: { x: number; y: number }
  onCommanderHover?: (data: TooltipData | null) => void
}

/** 战场地图容器 viewBox 0 0 1600 1000 */
export default function BattlefieldMap({ idx, formations, parallax, onCommanderHover }: Props) {
  return (
    <svg className="map" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"
      style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}>
      <SvgDefs />
      <Terrain idx={idx} />
      <FormationLayer formations={formations} onCommanderHover={onCommanderHover} />
    </svg>
  )
}

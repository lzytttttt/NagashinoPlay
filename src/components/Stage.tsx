import { useUnitMovement } from '../hooks/useUnitMovement'
import { useParallax } from '../hooks/useParallax'
import { useParticles } from '../hooks/useParticles'
import { useMapTooltip } from './Tooltip'
import { NODES } from '../data/nodes'
import BattlefieldMap from './map/BattlefieldMap'
import CloseupLayer from './closeups/CloseupLayer'
import SvgDefs from '../svg/SvgDefs'
import SceneTorii from './closeups/SceneTorii'
import SceneTeppo from './closeups/SceneTeppo'
import SceneNight from './closeups/SceneNight'
import SceneVolley from './closeups/SceneVolley'
import SceneFallen from './closeups/SceneFallen'
import SceneRout from './closeups/SceneRout'

interface Props {
  idx: number
  t: number
}

/** 节点→粒子场景映射 */
const NODE_SCENE: Record<number, string> = {
  2: 'torii', 4: 'teppo', 5: 'night', 7: 'volley', 9: 'fallen', 10: 'rout',
}

/** 主舞台：战场地图 + 特写层 + 粒子 canvas + tooltip */
export default function Stage({ idx, t }: Props) {
  const formations = useUnitMovement(idx, t)
  const parallax = useParallax(14)
  const hasCloseup = !!NODES[idx].closeup
  const sceneType = NODE_SCENE[idx] ?? null
  const canvasRef = useParticles(hasCloseup ? sceneType : null)
  const { show, hide, move, Tooltip } = useMapTooltip()

  return (
    <main className={`stage${hasCloseup ? ' closeup-active' : ''}`} onMouseMove={move}>
      <BattlefieldMap idx={idx} formations={formations} parallax={parallax} onCommanderHover={show} />
      <CloseupLayer active={hasCloseup}>
        <SvgDefs />
        {idx === 2 && <SceneTorii />}
        {idx === 4 && <SceneTeppo />}
        {idx === 5 && <SceneNight />}
        {idx === 7 && <SceneVolley />}
        {idx === 9 && <SceneFallen />}
        {idx === 10 && <SceneRout />}
      </CloseupLayer>
      <canvas ref={canvasRef} className="particles" />
      <Tooltip />
    </main>
  )
}

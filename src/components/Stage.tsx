import { useUnitMovement } from '../hooks/useUnitMovement'
import { useParallax } from '../hooks/useParallax'
import { useParticles } from '../hooks/useParticles'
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

/** 主舞台：战场地图 + 特写层 + 粒子 canvas */
export default function Stage({ idx, t }: Props) {
  const formations = useUnitMovement(idx, t)
  const parallax = useParallax(14)
  const hasCloseup = !!NODES[idx].closeup
  const canvasRef = useParticles(hasCloseup)

  return (
    <main className="stage">
      <BattlefieldMap idx={idx} t={t} formations={formations} parallax={parallax} />
      <CloseupLayer active={hasCloseup} sceneIdx={hasCloseup ? idx : null}>
        <SvgDefs />
        {idx === 2 && <SceneTorii />}
        {idx === 4 && <SceneTeppo />}
        {idx === 5 && <SceneNight />}
        {idx === 7 && <SceneVolley />}
        {idx === 9 && <SceneFallen />}
        {idx === 10 && <SceneRout />}
      </CloseupLayer>
      <canvas ref={canvasRef} className="particles" />
    </main>
  )
}

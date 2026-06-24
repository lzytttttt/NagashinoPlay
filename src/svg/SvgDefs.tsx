import defsRaw from '../assets/svg/defs.svg?raw'
import odaKamon from '../assets/svg/kamon/oda.svg?raw'
import tokugawaKamon from '../assets/svg/kamon/tokugawa.svg?raw'
import takedaKamon from '../assets/svg/kamon/takeda.svg?raw'
import teppoUnit from '../assets/svg/units/teppo.svg?raw'
import yariUnit from '../assets/svg/units/yari.svg?raw'
import yumiUnit from '../assets/svg/units/yumi.svg?raw'
import kibaUnit from '../assets/svg/units/kiba.svg?raw'
import hatamotoUnit from '../assets/svg/units/hatamoto.svg?raw'
import defeatUnit from '../assets/svg/units/defeat.svg?raw'
import castleProp from '../assets/svg/props/castle.svg?raw'
import fortProp from '../assets/svg/props/fort.svg?raw'
import flagProp from '../assets/svg/props/flag.svg?raw'

/** 所有 SVG 拼接内容（去掉外层 <symbol> 标签只保留内部，或整体注入） */
const ALL_SVG = [
  defsRaw, odaKamon, tokugawaKamon, takedaKamon,
  teppoUnit, yariUnit, yumiUnit, kibaUnit, hatamotoUnit, defeatUnit,
  castleProp, fortProp, flagProp,
].join('\n')

/** 全局 <defs> 注入组件：挂在主 SVG 内，供全页 <use> 复用 */
export default function SvgDefs() {
  return <defs dangerouslySetInnerHTML={{ __html: ALL_SVG }} />
}

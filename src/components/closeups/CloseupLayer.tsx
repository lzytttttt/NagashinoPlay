import type { ReactNode } from 'react'

interface Props {
  active: boolean      // 是否有特写激活
  sceneIdx: number | null  // 当前特写对应节点
  children: ReactNode
}

/** 特写层容器：crossfade 切换。无特写时整体 opacity:0 */
export default function CloseupLayer({ active, sceneIdx, children }: Props) {
  return (
    <svg className={`closeup-layer${active ? ' active' : ''}`}
      viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  )
}

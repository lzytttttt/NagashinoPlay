import type { ReactNode } from 'react'

interface Props {
  active: boolean
  children: ReactNode
}

/** 特写层容器：crossfade 切换。无特写时整体 opacity:0 */
export default function CloseupLayer({ active, children }: Props) {
  return (
    <svg className={`closeup-layer${active ? ' active' : ''}`}
      viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  )
}

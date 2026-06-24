import { useEffect, useState } from 'react'
import { NODES } from '../data/nodes'

interface Props { idx: number }

/** 史料解说面板：随节点切换淡入更新，标题墨笔 wipe 揭示 */
export default function Commentary({ idx }: Props) {
  const [fading, setFading] = useState(false)
  const [display, setDisplay] = useState(idx)

  useEffect(() => {
    setFading(true)
    const timer = setTimeout(() => {
      setDisplay(idx)
      setFading(false)
    }, 350)
    return () => clearTimeout(timer)
  }, [idx])

  const n = NODES[display]

  return (
    <aside className={`commentary${fading ? ' fading' : ''}`}>
      <div className="commentary-head">
        <div className="c-jp">{n.jp}</div>
        <div className="c-title wipe-reveal" key={display}>{n.title}</div>
        <div className="c-date">{n.date}</div>
      </div>
      <div className="c-body" dangerouslySetInnerHTML={{ __html: n.body }} />
    </aside>
  )
}

import { useEffect, useState, useRef, useCallback } from 'react'
import { NODES } from '../data/nodes'

interface Props { idx: number }

/** 史料解说面板：悬浮 overlay 抽屉，节点切换时弹出，3 秒后自动收起 */
export default function Commentary({ idx }: Props) {
  const [display, setDisplay] = useState(idx)
  const [visible, setVisible] = useState(false)
  const [pinned, setPinned] = useState(false)
  const timerRef = useRef(0)

  const scheduleHide = useCallback(() => {
    clearTimeout(timerRef.current)
    if (!pinned) {
      timerRef.current = window.setTimeout(() => setVisible(false), 4000)
    }
  }, [pinned])

  useEffect(() => {
    setDisplay(idx)
    setVisible(true)
    scheduleHide()
    return () => clearTimeout(timerRef.current)
  }, [idx, scheduleHide])

  const togglePin = () => {
    setPinned(p => {
      const next = !p
      if (next) { clearTimeout(timerRef.current); setVisible(true) }
      else scheduleHide()
      return next
    })
  }

  const n = NODES[display]

  return (
    <aside
      className={`commentary${visible ? ' visible' : ''}${pinned ? ' pinned' : ''}`}
      onMouseEnter={() => { clearTimeout(timerRef.current); setVisible(true) }}
      onMouseLeave={() => { if (!pinned) scheduleHide() }}
    >
      <button className="c-pin" onClick={togglePin} title={pinned ? '取消固定' : '固定面板'}
        aria-label={pinned ? '取消固定' : '固定面板'} aria-pressed={pinned}>
        {pinned ? '📌' : '📎'}
      </button>
      <div className="commentary-head">
        <div className="c-jp">{n.jp}</div>
        <div className="c-title wipe-reveal" key={display}>{n.title}</div>
        <div className="c-date">{n.date}</div>
      </div>
      <div className="c-body">{n.body}</div>
    </aside>
  )
}

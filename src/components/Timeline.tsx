import { useRef } from 'react'
import { NODES, KAMON } from '../data/nodes'

interface Props {
  idx: number
  playing: boolean
  t: number
  onPlayPause: () => void
  onPrev: () => void
  onNext: () => void
  onGoto: (i: number) => void
  onSeek: (progress: number) => void
}

/** 时间轴控件：节点圆点 + 播放/暂停/前后 + 可拖拽游标 */
export default function Timeline({ idx, playing, t, onPlayPause, onPrev, onNext, onGoto, onSeek }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const trackTo = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect()
    onSeek((clientX - r.left) / r.width)
  }

  const total = NODES.length
  const progress = (idx + t) / total

  return (
    <nav className="timeline">
      <div className="tl-top">
        <button className="tl-btn" onClick={onPlayPause} title="播放/暂停 (Space)">
          {playing ? '❚❚' : '▶'}
        </button>
        <button className="tl-btn" onClick={onPrev} title="上一节点 (←)">◀</button>
        <button className="tl-btn" onClick={onNext} title="下一节点 (→)">▶</button>
        <div className="tl-now"><b>{idx + 1}</b> / {total} · {NODES[idx].title}</div>
      </div>
      <div
        className="tl-track"
        ref={trackRef}
        onPointerDown={(e) => { dragging.current = true; trackTo(e.clientX) }}
        onPointerMove={(e) => { if (dragging.current) trackTo(e.clientX) }}
        onPointerUp={() => { dragging.current = false }}
      >
        <div className="tl-rail" />
        <div className="tl-fill" style={{ width: `${progress * 100}%` }} />
        <div className="tl-nodes">
          {NODES.map((n, i) => (
            <div
              key={i}
              className={`tl-node${i === idx ? ' cur' : ''}`}
              title={`${i + 1}. ${n.title}`}
              onClick={() => onGoto(i)}
            >
              <span className="tl-kamon">{KAMON[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}

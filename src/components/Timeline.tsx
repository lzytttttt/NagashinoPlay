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
    <nav className="timeline" aria-label="時間軸コントロール">
      <div className="tl-top">
        <button className="tl-btn" onClick={onPlayPause} title="播放/暂停 (Space)"
          aria-label={playing ? '暂停' : '播放'} aria-pressed={playing}>
          <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
        </button>
        <button className="tl-btn" onClick={onPrev} title="上一节点 (←)"
          aria-label="上一节点">
          <span aria-hidden="true">◀</span>
        </button>
        <button className="tl-btn" onClick={onNext} title="下一节点 (→)"
          aria-label="下一节点">
          <span aria-hidden="true">▶</span>
        </button>
        <div className="tl-now" aria-live="polite"><b>{idx + 1}</b> / {total} · {NODES[idx].title}</div>
      </div>
      <div
        className="tl-track"
        ref={trackRef}
        role="slider"
        aria-label="时间轴进度"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-valuetext={`节点 ${idx + 1}/${total}，进度 ${Math.round(progress * 100)}%`}
        tabIndex={0}
        onPointerDown={(e) => { dragging.current = true; trackTo(e.clientX) }}
        onPointerMove={(e) => { if (dragging.current) trackTo(e.clientX) }}
        onPointerUp={() => { dragging.current = false }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') onSeek(Math.min(1, progress + 1 / total))
          else if (e.key === 'ArrowLeft') onSeek(Math.max(0, progress - 1 / total))
        }}
      >
        <div className="tl-rail" aria-hidden="true" />
        <div className="tl-fill" aria-hidden="true" style={{ width: `${progress * 100}%` }} />
        <div className="tl-nodes" role="group" aria-label="时间节点">
          {NODES.map((n, i) => (
            <div
              key={i}
              className={`tl-node${i === idx ? ' cur' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${i + 1}. ${n.title}`}
              aria-current={i === idx ? 'step' : undefined}
              onClick={() => onGoto(i)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onGoto(i) } }}
            >
              <span className="tl-kamon" aria-hidden="true">{KAMON[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}

import { useTimeline } from './hooks/useTimeline'
import Title from './components/Title'
import Stage from './components/Stage'
import Commentary from './components/Commentary'
import Timeline from './components/Timeline'
import Legend from './components/Legend'

export default function App() {
  const { state, playPause, gotoNode, seek, prev, next } = useTimeline()
  return (
    <div className="app">
      <div className="bg-paper" />
      <Title />
      <Stage idx={state.idx} t={state.t} />
      <Commentary idx={state.idx} />
      <Timeline
        idx={state.idx}
        playing={state.playing}
        t={state.t}
        onPlayPause={playPause}
        onPrev={prev}
        onNext={next}
        onGoto={gotoNode}
        onSeek={seek}
      />
      <Legend />
    </div>
  )
}

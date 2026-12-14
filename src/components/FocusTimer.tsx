import { useEffect, useState } from 'react'

export default function FocusTimer() {
  const [minutes, setMinutes] = useState(15)
  const [remaining, setRemaining] = useState(900)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (deadline === null) return
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(left)
      if (!left) setDeadline(null)
    }
    tick()
    const id = window.setInterval(tick, 250)
    return () => clearInterval(id)
  }, [deadline])
  return <div className="flex flex-wrap items-center gap-2">
    <button aria-expanded={visible} onClick={() => { setVisible(!visible); setDeadline(null) }}>{visible ? 'Hide timer' : 'Timer'}</button>
    {visible && <>
      <select aria-label="Timer duration" value={minutes} onChange={e => { const n = Number(e.target.value); setMinutes(n); setRemaining(n * 60); setDeadline(null) }} className="rounded bg-gray-100 p-1 dark:bg-gray-800">{[5, 15, 25, 45].map(n => <option key={n} value={n}>{n} min</option>)}</select>
      <span className="tabular-nums" aria-label="Time remaining">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</span>
      <button disabled={!remaining} onClick={() => setDeadline(deadline ? null : Date.now() + remaining * 1000)}>{deadline ? 'Pause' : 'Start'}</button>
      <button onClick={() => { setDeadline(null); setRemaining(minutes * 60) }}>Reset</button>
      {!remaining && <span role="status">Time’s up. Take a breath — continue when ready.</span>}
    </>}
  </div>
}

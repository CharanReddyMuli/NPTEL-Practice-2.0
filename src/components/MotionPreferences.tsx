import { createContext, useContext, useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'

const themes = [
  ['none', 'Clean', 'Just you and your next question', '○'],
  ['blossoms', 'Cherry blossoms', 'Soft petals, a fresh perspective', '✿'],
  ['snow', 'Snowfall', 'A little quiet in every flake', '❄'],
  ['fireflies', 'Fireflies', 'Little lights for bright ideas', '✧'],
  ['leaves', 'Autumn leaves', 'Warm colors, a gentle drift', '❧'],
  ['rain', 'Rain', 'A soft shower for a quiet session', '☂'],
  ['stars', 'Starfield', 'A sky full of possibilities', '✦'],
  ['bubbles', 'Bubbles', 'Keep things light and flowing', '◌'],
] as const
type Theme = typeof themes[number][0]
const MotionContext = createContext(true)
export const useMotion = () => useContext(MotionContext)
const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }

export default function MotionPreferences({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => read('nptel.motion') !== 'false')
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = read('nptel.ambience')
    return themes.find(([id]) => id === saved)?.[0] ?? 'blossoms'
  })
  const [speed, setSpeed] = useState(() => Math.min(2, Math.max(0.5, Number(read('nptel.speed')) || 1)))
  const [density, setDensity] = useState(() => Math.min(40, Math.max(8, Number(read('nptel.density')) || 22)))
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [open, setOpen] = useState(false)
  const moving = enabled && !reduced
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduced(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.motion = moving ? 'on' : 'off'
    try {
      localStorage.setItem('nptel.motion', String(enabled))
      localStorage.setItem('nptel.ambience', theme)
      localStorage.setItem('nptel.speed', String(speed))
      localStorage.setItem('nptel.density', String(density))
    } catch { /* Storage is optional. */ }
  }, [moving, enabled, theme, speed, density])
  return <MotionContext.Provider value={moving}>
    {moving && theme !== 'none' && <div className={`ambience ambience-${theme}`} aria-hidden="true">
      {Array.from({ length: density }, (_, i) => <i key={i} style={{
        '--y': `${(i * 31 + 11) % 100}%`, '--x': `${(i * 47 + 7) % 100}%`, '--drift': `${(i % 2 ? 1 : -1) * (35 + i * 3)}px`,
        '--duration': `${(14 + i % 9 * 2) / speed}s`, '--delay': `${-i * 2.7}s`, '--size': `${6 + i % 5 * 3}px`,
      } as CSSProperties} />)}
    </div>}
    {children}
    <div className="motion-controls" data-preferences onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') setOpen(false) }}>
      <button className="preferences-trigger" aria-expanded={open} aria-controls="motion-preferences" onClick={() => setOpen(!open)}><SlidersHorizontal size={16} /><span>Preferences</span></button>
      {open && <section id="motion-preferences" className="preferences-panel" aria-label="Animation preferences">
        <div className="flex items-center justify-between"><h2 className="font-semibold">Make it your space</h2><button aria-label="Close preferences" onClick={() => setOpen(false)}><X size={18} /></button></div>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">A little atmosphere. Your kind of focus.</p>
        <label className="my-5 flex items-center justify-between gap-4 font-medium">Enable animations<input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} className="h-5 w-5 accent-indigo-500" /></label>
        {reduced && <p className="mb-3 text-xs text-gray-500 dark:text-gray-400">Your device’s reduced-motion setting is active. All animations are paused.</p>}
        <fieldset><legend className="mb-2 text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Background atmosphere</legend>
          <div className="space-y-2">{themes.map(([id, name, description, symbol]) => <label key={id} className={`theme-choice ${theme === id ? 'is-selected' : ''}`}>
            <span className="theme-symbol" aria-hidden="true">{symbol}</span><span className="flex-1"><span className="block text-sm font-medium">{name}</span><span className="block text-xs text-gray-500 dark:text-gray-400">{description}</span></span>
            <input type="radio" name="ambience" value={id} checked={theme === id} onChange={() => setTheme(id)} className="accent-indigo-500" />
          </label>)}</div>
        </fieldset>
        <div className="mt-5 space-y-4">
          <label className="block text-sm">Animation speed <span className="float-right text-gray-500">{speed}×</span><input aria-label="Animation speed" type="range" min="0.5" max="2" step="0.25" value={speed} onChange={e => setSpeed(Number(e.target.value))} className="mt-2 w-full accent-indigo-500" /></label>
          <label className="block text-sm">Particle density <span className="float-right text-gray-500">{density <= 16 ? 'Light' : density <= 28 ? 'Balanced' : 'Full'}</span><input aria-label="Particle density" type="range" min="8" max="40" step="2" value={density} onChange={e => setDensity(Number(e.target.value))} className="mt-2 w-full accent-indigo-500" /></label>
        </div>
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">Saved automatically on this device. Switch animations off anytime for a still workspace.</p>
      </section>}
    </div>
  </MotionContext.Provider>
}

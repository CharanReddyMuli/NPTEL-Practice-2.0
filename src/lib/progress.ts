import type { QuizFile } from './library'
import type { QuizState } from '../types'
export const difficultyOf = (text: string) => text.match(/\[(easy|medium|hard)\]/i)?.[1].toLowerCase()
export function filterFile(file: QuizFile, level: string): QuizFile {
  if (level === 'all') return file
  return { ...file, id: `${file.id}::${level}`, name: `${file.name} · ${level}`, questions: file.questions.filter(q => difficultyOf(q.text) === level) }
}
export function readStored<T>(key: string): T | null {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') } catch { return null }
}
export function writeStored(key: string, value: unknown): boolean {
  try { localStorage.setItem(key, JSON.stringify(value)); return true } catch { return false }
}
export interface History { best: number; attempts: number; last: string; score: number }
export interface SavedQuiz { signature: string; state: QuizState; review: boolean }
const signature = (file: QuizFile) => JSON.stringify(file.questions)
export const historyFor = (id: string) => {
  const h = readStored<History>(`nptel.history.${id}`)
  return h && Number.isFinite(h.best) && Number.isFinite(h.attempts) && typeof h.last === 'string' && Number.isFinite(Date.parse(h.last)) && Number.isFinite(h.score) ? h : null
}
export function resumeFor(file: QuizFile): SavedQuiz | null {
  const saved = readStored<SavedQuiz>(`nptel.progress.${file.id}`)
  if (!saved || saved.signature !== signature(file)) return null
  const s = saved.state
  if (!s || s.finished || !Array.isArray(s.questions) || !s.questions.length || !Array.isArray(s.mistakes) || !Number.isInteger(s.index) || s.index < 0 || s.index >= s.questions.length) return null
  if (!s.questions.every(q => file.questions.some(original => JSON.stringify(original) === JSON.stringify(q)))) return null
  if (![s.correct, s.incorrect, s.streak, s.bestStreak].every(n => Number.isInteger(n) && n >= 0)) return null
  if (s.correct + s.incorrect !== s.index + (s.selected === null ? 0 : 1)) return null
  if (s.mistakes.length !== s.incorrect || !s.mistakes.every(q => s.questions.some(original => JSON.stringify(original) === JSON.stringify(q)))) return null
  if (s.selected !== null && !s.questions[s.index].options.some(o => o.label === s.selected)) return null
  return saved
}
export function saveProgress(file: QuizFile, state: QuizState, review: boolean) {
  return writeStored(`nptel.progress.${file.id}`, state.finished ? null : { signature: signature(file), state, review })
}
export function recordResult(id: string, state: QuizState) {
  const old = historyFor(id)
  const score = Math.round(state.correct / state.questions.length * 100)
  return writeStored(`nptel.history.${id}`, { best: Math.max(old?.best ?? 0, score), attempts: (old?.attempts ?? 0) + 1, last: new Date().toISOString(), score })
}

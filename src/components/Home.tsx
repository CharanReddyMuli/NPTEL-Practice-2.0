import {
  AlertCircle,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderOpen,
  Github,
  Linkedin,
  Globe,
} from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { filterFile, historyFor, resumeFor } from '../lib/progress'
import type { Folder, QuizFile } from '../lib/library'

interface Props {
  folders: Folder[]
  folder: string
  onFolderChange: (name: string) => void
  shuffle: boolean
  onShuffleChange: (v: boolean) => void
  showExplanations: boolean
  onShowExplanationsChange: (v: boolean) => void
  onStart: (file: QuizFile) => void
}

const delay = (i: number): CSSProperties => ({ animationDelay: `${i * 60}ms` })

function SocialLinks() {
  return (
    <nav
      aria-label="Social profiles"
      className="flex items-center gap-2"
    >
      <a
        href="https://github.com/charanreddymuli"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <Github size={19} />
      </a>

      <a
        href="https://www.linkedin.com/in/charanreddymuli/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <Linkedin size={19} />
      </a>

      <a
        href="https://leetcode.com/u/Charanreddy0007/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LeetCode"
        title="LeetCode"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <span className="text-xs font-bold">LC</span>
      </a>

      <a
        href="https://charanreddy.qzz.io/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Portfolio"
        title="Portfolio"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <Globe size={19} />
      </a>
    </nav>
  )
}

export default function Home(p: Props) {
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('all')
  const current = p.folders.find((f) => f.name === p.folder) ?? p.folders[0]
  const totalFiles = p.folders.reduce((n, f) => n + f.files.length, 0)
  const totalQuestions = p.folders.reduce((n, f) => n + f.files.reduce((m, x) => m + x.questions.length, 0), 0)

  const files = (current?.files ?? []).filter(f => f.name.toLowerCase().includes(search.toLowerCase().trim())).map(f => filterFile(f, level)).filter(f => level === 'all' || f.questions.length > 0)

  return (
    <main className="home-shell mx-auto max-w-6xl px-4 pb-16 pt-24">
      <header className="fade-up flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">A LITTLE PRACTICE. A LOT OF POSSIBILITY.</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            NPTEL Practice
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Find your focus. Build your confidence. One question at a time.
          </p>
        </div>

        <SocialLinks />
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.4fr]">
        {/* Study overview and quiz options */}
        <section className="order-1 space-y-6">
          <div className="fade-up grid grid-cols-3 gap-3" style={delay(1)}>
            {[
              ['Subjects', p.folders.length],
              ['Practice sets', totalFiles],
              ['Questions', totalQuestions],
            ].map(([k, v]) => (
              <div key={k} className="stat-card rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">{v}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{k}</div>
              </div>
            ))}
          </div>

          <div className="fade-up rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900" style={delay(2)}>
            <h2 className="font-medium">Quiz options</h2>
            <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={p.shuffle} onChange={(e) => p.onShuffleChange(e.target.checked)} className="accent-indigo-600" />
                Shuffle questions
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={p.showExplanations} onChange={(e) => p.onShowExplanationsChange(e.target.checked)} className="accent-indigo-600" />
                Show explanations
              </label>
            </div>
          </div>

          <div className="focus-card fade-up" style={delay(3)}>
            <span className="eyebrow">YOUR DAILY MOMENT OF FOCUS</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight">Small steps.<br /><span className="text-indigo-500 dark:text-indigo-300">Stronger understanding.</span></h2>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">Choose a subject and a practice set. Learn at your pace, explore the explanations, and let every question move you forward.</p>
            <div className="mt-7 flex flex-wrap gap-2"><span className="focus-pill">Your pace</span><span className="focus-pill">Instant feedback</span><span className="focus-pill">Fresh starts</span></div>
          </div>
        </section>

        {/* RIGHT: folder dropdown + files */}
        <aside className="order-2 self-start">
          <div className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900" style={delay(1)}>
            {!current ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No question files found. Add .txt files to <code>src/questions/&lt;folder&gt;/</code> and rebuild.
              </p>
            ) : (
              <>
                <label htmlFor="folder" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <FolderOpen size={16} /> Choose your subject
                </label>
                <div className="relative">
                  <select
                    id="folder"
                    value={current.name}
                    onChange={(e) => p.onFolderChange(e.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-3 pr-9 text-sm font-medium outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-950 dark:focus:ring-indigo-900"
                  >
                    {p.folders.map((f) => (
                      <option key={f.name} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>

                <div className="mt-4 space-y-3">
                  <label className="block text-xs font-medium">Search practice sets<input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search sessions or weeks…" className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-950" /></label>
                  <label className="block text-xs font-medium">Question difficulty<select value={level} onChange={e => setLevel(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-950"><option value="all">All questions</option><option value="easy">Easy — tagged questions</option><option value="medium">Medium — tagged questions</option><option value="hard">Hard — tagged questions</option></select></label>
                  {level !== 'all' && <p className="text-xs text-gray-500 dark:text-gray-400">Only [{level}] questions are included. Progress and scores are saved separately for this filter.</p>}
                </div>
                <h2 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Practice sets ({files.length})
                </h2>

                {/* key = folder name, so the list re-animates whenever the dropdown changes */}
                {!files.length && <p role="status" className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No practice sets match. Try another search or difficulty.</p>}
                <ul key={`${current.name}-${level}`} className="grid gap-3 sm:grid-cols-2">
                  {files.map((f, i) => {
                    const saved = resumeFor(f)
                    const history = historyFor(f.id)
                    const done = saved ? saved.state.correct + saved.state.incorrect : 0
                    const percent = saved ? Math.round(done / saved.state.questions.length * 100) : history ? 100 : 0
                    const broken = f.errors.length > 0
                    return (
                      <li key={f.id} className="opt-enter" style={delay(i)}>
                        <button
                          disabled={broken}
                          onClick={() => p.onStart(f)}
                          className="group flex h-full w-full items-center gap-3 rounded-xl border border-gray-200 px-3.5 py-3 text-left transition hover:translate-x-1 hover:border-indigo-400 hover:bg-indigo-50/50 disabled:cursor-not-allowed disabled:border-red-200 disabled:bg-red-50 disabled:hover:translate-x-0 dark:border-gray-800 dark:hover:bg-indigo-950/40 dark:disabled:border-red-900 dark:disabled:bg-red-950/40"
                        >
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${broken ? 'bg-red-100 text-red-600 dark:bg-red-900/50' : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300'}`}>
                            {broken ? <AlertCircle size={18} /> : <FileText size={18} />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium leading-5">{f.name}</span>
                            <span className="block text-xs text-gray-500 dark:text-gray-400">
                              {broken ? `${f.errors.length} format problem${f.errors.length === 1 ? '' : 's'}` : `${f.questions.length} question${f.questions.length === 1 ? '' : 's'}`}
                            </span>
                            {!broken && <span className="mt-3 block text-xs">
                              <span className="block font-medium text-indigo-600 dark:text-indigo-300">{saved ? `${saved.review ? 'Resume review' : 'Resume'} · ${done}/${saved.state.questions.length} answered` : history ? 'Completed · Practice again' : 'Start practice'}</span>
                              <span className="mt-2 block h-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"><span className="block h-full rounded-full bg-indigo-500" style={{ width: `${percent}%` }} /></span>
                              {history && <span className="mt-2 block leading-5 text-gray-500 dark:text-gray-400">Best {history.best}% · Last {history.score}%<br />{new Date(history.last).toLocaleDateString()} · {history.attempts} attempt{history.attempts === 1 ? '' : 's'}</span>}
                            </span>}
                          </span>
                          {!broken && (
                            <span className="flex items-center gap-1 text-xs font-medium text-indigo-600 opacity-60 transition group-hover:opacity-100 group-focus-visible:opacity-100 dark:text-indigo-300">
                              <ChevronRight size={16} aria-hidden="true" />
                            </span>
                          )}
                        </button>
                        {broken && (
                          <ul className="mt-1 space-y-0.5 px-2 text-xs text-red-700 dark:text-red-300">
                            {f.errors.slice(0, 3).map((e, j) => (
                              <li key={j}>{e.question ? `Question ${e.question}` : 'File'} (line {e.line}): {e.message}</li>
                            ))}
                            {f.errors.length > 3 && <li>+{f.errors.length - 3} more</li>}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>
      <footer className="contribution fade-up">
        <div><h2 className="font-semibold">Have questions to share?</h2><p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Help the next learner. Add your own questions by making a pull request on GitHub.</p></div>
        <a href="https://github.com/CharanReddyMuli/NPTEL-Practice-2.0" target="_blank" rel="noopener noreferrer" className="contribute-link"><Github size={18} /> Contribute questions <ChevronRight size={16} /></a>
      </footer>
    </main>
  )
}

import { useState, useEffect, useCallback } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import CounterDisplay from './components/CounterDisplay'
import CounterControls from './components/CounterControls'
import { loadCounterState, saveCounterState, makeHistoryEntry } from './utils/storage'
import type { CounterState, CounterHistoryEntry } from './types'

function useCounter() {
  const [state, setState] = useState<CounterState>(loadCounterState)

  useEffect(() => {
    saveCounterState(state)
  }, [state])

  const increment = useCallback(() => {
    setState((s) => {
      const next = s.count + 1
      return { count: next, history: [makeHistoryEntry('arttir', next), ...s.history].slice(0, 100) }
    })
  }, [])

  const decrement = useCallback(() => {
    setState((s) => {
      const next = s.count - 1
      return { count: next, history: [makeHistoryEntry('azalt', next), ...s.history].slice(0, 100) }
    })
  }, [])

  const reset = useCallback(() => {
    setState((s) => ({
      count: 0,
      history: [makeHistoryEntry('sifirla', 0), ...s.history].slice(0, 100),
    }))
  }, [])

  const clearHistory = useCallback(() => {
    setState((s) => ({ ...s, history: [] }))
  }, [])

  return { count: state.count, history: state.history, increment, decrement, reset, clearHistory }
}

function BottomNav() {
  const location = useLocation()
  const isCounter = location.pathname === '/'
  const isGecmis = location.pathname === '/gecmis'
  const isAyarlar = location.pathname === '/ayarlar'

  return (
    <nav
      className="md:hidden fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-slate-950/80 backdrop-blur-2xl rounded-t-2xl shadow-[0_-8px_32px_rgba(0,0,0,0.4)]"
      aria-label="Alt navigasyon"
    >
      <Link
        to="/"
        className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-colors active:scale-90 duration-150 w-full ${
          isCounter ? 'bg-rose-500/10 text-rose-500' : 'text-slate-500 hover:text-rose-400'
        }`}
      >
        <span
          className="material-symbols-outlined mb-1"
          style={{ fontVariationSettings: isCounter ? "'FILL' 1" : "'FILL' 0" }}
        >
          add_circle
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-widest">Sayaç</span>
      </Link>
      <Link
        to="/gecmis"
        className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-colors active:scale-90 duration-150 w-full ${
          isGecmis ? 'bg-rose-500/10 text-rose-500' : 'text-slate-500 hover:text-rose-400'
        }`}
      >
        <span className="material-symbols-outlined mb-1">history</span>
        <span className="text-[11px] font-semibold uppercase tracking-widest">Geçmiş</span>
      </Link>
      <Link
        to="/ayarlar"
        className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-colors active:scale-90 duration-150 w-full ${
          isAyarlar ? 'bg-rose-500/10 text-rose-500' : 'text-slate-500 hover:text-rose-400'
        }`}
      >
        <span className="material-symbols-outlined mb-1">settings</span>
        <span className="text-[11px] font-semibold uppercase tracking-widest">Ayarlar</span>
      </Link>
    </nav>
  )
}

function CounterPage() {
  const { count, increment, decrement, reset } = useCounter()

  return (
    <div className="min-h-screen flex flex-col font-body antialiased overflow-hidden bg-background text-on-background">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-slate-950/60 backdrop-blur-xl">
        <div className="text-2xl font-bold font-headline text-rose-500">Sayaç</div>
        <div className="flex items-center gap-4">
          <Link
            to="/ayarlar"
            className="text-slate-400 hover:bg-slate-900/50 hover:text-rose-400 transition-all active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
            aria-label="Ayarlar"
          >
            <span className="material-symbols-outlined">settings</span>
          </Link>
          <Link
            to="/gecmis"
            className="text-slate-400 hover:bg-slate-900/50 hover:text-rose-400 transition-all active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
            aria-label="Geçmiş"
          >
            <span className="material-symbols-outlined">history</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center relative z-10 px-6 pt-24 pb-24 md:pb-6">
        <CounterDisplay count={count} />
        <CounterControls
          count={count}
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
        <div className="absolute bottom-32 md:bottom-12 flex gap-4 text-on-surface-variant/40 font-body text-xs">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">database</span>
            localStorage
          </span>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

function actionLabel(action: CounterHistoryEntry['action']) {
  if (action === 'arttir') return 'Arttır'
  if (action === 'azalt') return 'Azalt'
  return 'Sıfırla'
}

function actionIcon(action: CounterHistoryEntry['action']) {
  if (action === 'arttir') return 'add'
  if (action === 'azalt') return 'remove'
  return 'refresh'
}

function GecmisPage() {
  const { history, clearHistory } = useCounter()

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-slate-950/60 backdrop-blur-xl">
        <div className="text-2xl font-bold font-headline text-rose-500">Geçmiş</div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-sm text-on-surface-variant hover:text-error transition-colors px-3 py-1.5 rounded-lg hover:bg-error-container/20 cursor-pointer"
            aria-label="Geçmişi temizle"
          >
            Temizle
          </button>
        )}
      </header>
      <main className="flex-grow flex flex-col pt-24 pb-24 px-6 gap-2 overflow-y-auto">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-grow gap-3">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/40">
              history
            </span>
            <p className="text-on-surface-variant font-body">Henüz geçmiş yok</p>
          </div>
        ) : (
          history.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between bg-surface-container rounded-xl px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-xl ${
                    entry.action === 'arttir'
                      ? 'text-secondary'
                      : entry.action === 'azalt'
                      ? 'text-error'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {actionIcon(entry.action)}
                </span>
                <span className="font-body text-on-surface text-sm">{actionLabel(entry.action)}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-headline font-bold text-on-background tabular-nums">
                  {entry.value}
                </span>
                <span className="text-xs text-on-surface-variant/60 font-body">
                  {entry.timestamp instanceof Date
                    ? entry.timestamp.toLocaleTimeString('tr-TR')
                    : ''}
                </span>
              </div>
            </div>
          ))
        )}
      </main>
      <BottomNav />
    </div>
  )
}

function AyarlarPage() {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-slate-950/60 backdrop-blur-xl">
        <div className="text-2xl font-bold font-headline text-rose-500">Ayarlar</div>
      </header>
      <main className="flex-grow flex flex-col pt-24 pb-24 px-6 gap-4">
        <div className="bg-surface-container rounded-xl p-4">
          <h2 className="font-headline text-on-surface font-bold mb-1">Tema</h2>
          <p className="text-on-surface-variant text-sm font-body">Koyu mod etkin</p>
        </div>
        <div className="bg-surface-container rounded-xl p-4">
          <h2 className="font-headline text-on-surface font-bold mb-1">Dil</h2>
          <p className="text-on-surface-variant text-sm font-body">Türkçe</p>
        </div>
        <div className="bg-surface-container rounded-xl p-4">
          <h2 className="font-headline text-on-surface font-bold mb-1">Depolama</h2>
          <p className="text-on-surface-variant text-sm font-body">localStorage (yerel depolama)</p>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CounterPage />} />
        <Route path="/gecmis" element={<GecmisPage />} />
        <Route path="/ayarlar" element={<AyarlarPage />} />
      </Routes>
    </BrowserRouter>
  )
}

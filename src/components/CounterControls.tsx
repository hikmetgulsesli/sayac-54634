import type { CounterControlsProps } from '../types'

export default function CounterControls({
  onIncrement,
  onDecrement,
  onReset,
}: CounterControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      <button
        onClick={onDecrement}
        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-surface-container-high text-on-surface px-6 py-4 rounded-xl hover:bg-surface-bright active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
        aria-label="Azalt"
      >
        <span className="material-symbols-outlined">remove</span>
        <span className="font-body font-semibold hidden sm:inline">Azalt</span>
      </button>

      <button
        onClick={onReset}
        className="flex-1 sm:flex-none flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface px-4 py-4 rounded-xl active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
        aria-label="Sıfırla"
      >
        <span className="material-symbols-outlined">refresh</span>
        <span className="text-xs font-body">Sıfırla</span>
      </button>

      <button
        onClick={onIncrement}
        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-5 rounded-xl font-headline text-lg font-bold shadow-[0_0_32px_rgba(252,83,109,0.2)] hover:shadow-[0_0_48px_rgba(252,83,109,0.4)] hover:brightness-110 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background cursor-pointer"
        aria-label="Arttır"
      >
        <span className="material-symbols-outlined">add</span>
        <span>Arttır</span>
      </button>
    </div>
  )
}

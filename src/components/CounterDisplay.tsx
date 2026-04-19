import type { CounterDisplayProps } from '../types'

export default function CounterDisplay({ count }: CounterDisplayProps) {
  const isZero = count === 0
  const isNegative = count < 0

  return (
    <div className="flex flex-col items-center justify-center gap-2 mb-8">
      <span
        className={`text-8xl md:text-9xl font-headline font-bold tabular-nums transition-all duration-200 ${
          isZero
            ? 'text-on-surface-variant/40'
            : isNegative
            ? 'text-error'
            : 'text-on-background'
        }`}
        aria-label={`Sayaç değeri: ${count}`}
        aria-live="polite"
      >
        {count}
      </span>
      <span className="text-sm font-body text-on-surface-variant/60 uppercase tracking-widest">
        {isZero ? 'Sıfır' : isNegative ? 'Negatif' : 'Toplam'}
      </span>
    </div>
  )
}

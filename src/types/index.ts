export interface CounterState {
  count: number
  history: CounterHistoryEntry[]
}

export interface CounterHistoryEntry {
  id: string
  action: 'arttir' | 'azalt' | 'sifirla'
  value: number
  timestamp: Date
}

export interface CounterDisplayProps {
  count: number
}

export interface CounterControlsProps {
  count: number
  onIncrement: () => void
  onDecrement: () => void
  onReset: () => void
}

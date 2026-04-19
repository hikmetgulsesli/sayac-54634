import type { CounterState, CounterHistoryEntry } from '../types'

export const STORAGE_KEY = 'sayac-state'

export function loadCounterState(): CounterState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { count: 0, history: [] }
    const parsed = JSON.parse(raw)
    return {
      count: typeof parsed.count === 'number' ? parsed.count : 0,
      history: Array.isArray(parsed.history)
        ? parsed.history.map((e: CounterHistoryEntry) => ({
            ...e,
            timestamp: new Date(e.timestamp),
          }))
        : [],
    }
  } catch {
    return { count: 0, history: [] }
  }
}

export function saveCounterState(state: CounterState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage unavailable
  }
}

export function makeHistoryEntry(
  action: CounterHistoryEntry['action'],
  value: number
): CounterHistoryEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    action,
    value,
    timestamp: new Date(),
  }
}

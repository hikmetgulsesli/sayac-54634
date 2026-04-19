import { render, type RenderOptions } from '@testing-library/react'
import { type ReactElement } from 'react'

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) =>
  render(ui, { ...options })

export * from '@testing-library/react'
export { customRender as render }

// Storage utility tests
import { describe, it, expect, beforeEach } from 'vitest'
import {
  loadCounterState,
  saveCounterState,
  makeHistoryEntry,
  STORAGE_KEY,
} from '../utils/storage'

describe('storage utils - loadCounterState', () => {
  beforeEach(() => { localStorage.clear() })

  it('başlangıç durumu döndürmeli', () => {
    const state = loadCounterState()
    expect(state.count).toBe(0)
    expect(state.history).toHaveLength(0)
  })

  it("localStorage'dan kayıtlı durumu yüklemeli", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ count: 7, history: [] }))
    const state = loadCounterState()
    expect(state.count).toBe(7)
  })

  it("timestamp'i Date nesnesine çevirmeli", () => {
    const entry = { id: '1', action: 'arttir', value: 1, timestamp: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ count: 1, history: [entry] }))
    const state = loadCounterState()
    expect(state.history[0].timestamp).toBeInstanceOf(Date)
  })

  it('bozuk JSON için varsayılan döndürmeli', () => {
    localStorage.setItem(STORAGE_KEY, 'BOZUK{{{')
    const state = loadCounterState()
    expect(state.count).toBe(0)
    expect(state.history).toHaveLength(0)
  })
})

describe('storage utils - saveCounterState', () => {
  beforeEach(() => { localStorage.clear() })

  it("durumu localStorage'a kaydetmeli", () => {
    saveCounterState({ count: 5, history: [] })
    const raw = localStorage.getItem(STORAGE_KEY)
    expect(JSON.parse(raw!).count).toBe(5)
  })
})

describe('storage utils - makeHistoryEntry', () => {
  it('doğru action ile entry oluşturmalı', () => {
    const entry = makeHistoryEntry('arttir', 3)
    expect(entry.action).toBe('arttir')
    expect(entry.value).toBe(3)
    expect(entry.id).toBeTruthy()
    expect(entry.timestamp).toBeInstanceOf(Date)
  })
})

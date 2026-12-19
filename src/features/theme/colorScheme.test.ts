import { afterEach, describe, expect, it, vi } from 'vitest'
import { DARK_QUERY, prefersDarkScheme, subscribeColorScheme } from './colorScheme'

function fakeQuery(matches = false) {
  const listeners = new Set<() => void>()
  return {
    matches,
    listeners,
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('color scheme', () => {
  it('listens to prefers-color-scheme changes until unsubscribed', () => {
    const query = fakeQuery()
    vi.stubGlobal('window', {
      matchMedia: (media: string) => {
        expect(media).toBe(DARK_QUERY)
        return query
      },
    })
    const onChange = vi.fn()

    const unsubscribe = subscribeColorScheme(onChange)
    expect(query.listeners.size).toBe(1)

    query.listeners.forEach((listener) => listener())
    expect(onChange).toHaveBeenCalledTimes(1)

    unsubscribe()
    expect(query.listeners.size).toBe(0)
  })

  it('reads the current dark mode preference', () => {
    vi.stubGlobal('window', { matchMedia: () => fakeQuery(true) })
    expect(prefersDarkScheme()).toBe(true)
  })
})

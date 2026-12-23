import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchLatestReleaseTag, parseReleaseTag } from './wanetraRelease'

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return { ok, status, json: async () => body } as unknown as Response
}

afterEach(() => {
  vi.useRealTimers()
})

describe('parseReleaseTag', () => {
  it('accepts a tag with a v prefix', () => {
    expect(parseReleaseTag({ tag_name: 'v1.2.3' })).toBe('v1.2.3')
  })

  it('accepts a tag without a v prefix', () => {
    expect(parseReleaseTag({ tag_name: '1.2.3' })).toBe('1.2.3')
  })

  it.each([
    ['a non-version string', { tag_name: 'latest' }],
    ['a partial version', { tag_name: 'v1.2' }],
    ['a non-string tag', { tag_name: 123 }],
    ['a missing tag', {}],
    ['a null payload', null],
    ['a primitive payload', 'v1.2.3'],
  ])('rejects %s', (_name, payload) => {
    expect(parseReleaseTag(payload)).toBeNull()
  })
})

describe('fetchLatestReleaseTag', () => {
  it('returns the tag of the latest release', async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ tag_name: 'v9.8.7' })) as unknown as typeof fetch

    await expect(fetchLatestReleaseTag(fetchImpl)).resolves.toBe('v9.8.7')
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://api.github.com/repos/mtsarac/Wanetra/releases/latest',
      expect.objectContaining({ headers: { Accept: 'application/vnd.github+json' } }),
    )
  })

  it('returns null when the API answers with an error', async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ message: 'server error' }, false, 500)) as unknown as typeof fetch

    await expect(fetchLatestReleaseTag(fetchImpl)).resolves.toBeNull()
  })

  it('returns null when the API rate limit is hit', async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ message: 'API rate limit exceeded' }, false, 403)) as unknown as typeof fetch

    await expect(fetchLatestReleaseTag(fetchImpl)).resolves.toBeNull()
  })

  it('returns null when the tag is malformed', async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ tag_name: 'not-a-version' })) as unknown as typeof fetch

    await expect(fetchLatestReleaseTag(fetchImpl)).resolves.toBeNull()
  })

  it('returns null when the network request fails', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError('Failed to fetch')
    }) as unknown as typeof fetch

    await expect(fetchLatestReleaseTag(fetchImpl)).resolves.toBeNull()
  })

  it('returns null when the request times out', async () => {
    vi.useFakeTimers()
    const fetchImpl = vi.fn(
      (_input: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
        }),
    ) as unknown as typeof fetch

    const pending = fetchLatestReleaseTag(fetchImpl, 5000)
    await vi.advanceTimersByTimeAsync(5000)

    await expect(pending).resolves.toBeNull()
  })
})

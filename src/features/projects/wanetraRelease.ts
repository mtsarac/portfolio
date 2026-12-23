const WANETRA_LATEST_RELEASE_URL = 'https://api.github.com/repos/mtsarac/Wanetra/releases/latest'
const RELEASE_TAG_PATTERN = /^v?\d+\.\d+\.\d+$/
const RELEASE_REQUEST_TIMEOUT_MS = 5000

export function parseReleaseTag(payload: unknown): string | null {
  if (typeof payload !== 'object' || payload === null || !('tag_name' in payload)) return null
  const tagName = payload.tag_name
  return typeof tagName === 'string' && RELEASE_TAG_PATTERN.test(tagName) ? tagName : null
}

export async function fetchLatestReleaseTag(
  fetchImpl: typeof fetch = fetch,
  timeoutMs = RELEASE_REQUEST_TIMEOUT_MS,
): Promise<string | null> {
  const abortController = new AbortController()
  const timeoutId = setTimeout(() => abortController.abort(), timeoutMs)

  try {
    const response = await fetchImpl(WANETRA_LATEST_RELEASE_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: abortController.signal,
    })
    if (!response.ok) return null
    return parseReleaseTag(await response.json())
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

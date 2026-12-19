export const DARK_QUERY = '(prefers-color-scheme: dark)'

export function subscribeColorScheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function prefersDarkScheme(): boolean {
  return window.matchMedia(DARK_QUERY).matches
}

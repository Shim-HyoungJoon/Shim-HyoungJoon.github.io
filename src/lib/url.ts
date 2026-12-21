/**
 * Shareable UI state lives in query params (?lang=, ?project=) so it never collides
 * with plain #section anchors used for in-page navigation.
 */
export function readParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key)
}

export function writeParam(key: string, value: string | null, mode: 'push' | 'replace') {
  const url = new URL(window.location.href)
  if (value === null) url.searchParams.delete(key)
  else url.searchParams.set(key, value)
  // Drawer state should not keep a stale section hash.
  if (key === 'project') url.hash = ''
  const next = url.pathname + url.search + url.hash
  const state = { ...(window.history.state ?? {}), [key]: value }
  if (mode === 'push') window.history.pushState(state, '', next)
  else window.history.replaceState(state, '', next)
}

/** Resolve a public/ asset against Vite's base so it works on "/", "/Portfolio/" or "./". */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

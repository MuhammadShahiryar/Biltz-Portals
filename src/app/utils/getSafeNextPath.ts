export const DEFAULT_PATH = "/dashboard"

/**
 * `next` comes from the URL, so only follow it when it stays on this site. Otherwise a crafted
 * link could run script (`javascript:`) or redirect elsewhere after login (GHSA-h2p9-cr4h-px24).
 */
export const getSafeNextPath = (next: string | null | undefined, origin: string) => {
  if (!next?.startsWith("/")) return DEFAULT_PATH
  try {
    const url = new URL(next, origin)
    if (url.origin !== origin) return DEFAULT_PATH
    const path = url.pathname + url.search + url.hash
    return path.startsWith("//") ? DEFAULT_PATH : path
  } catch {
    return DEFAULT_PATH
  }
}

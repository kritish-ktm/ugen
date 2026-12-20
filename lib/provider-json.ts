// Revalidated fetches can return an expired cached body while updating in the
// background. Retry once without that cache when the caller cannot use it.
export async function providerJson<T>(url: URL | string, revalidate: number, usable: (data:T)=>boolean, fetcher: typeof fetch = fetch): Promise<T> {
  async function read(fresh: boolean): Promise<T> {
    const response = await fetcher(url,{...(fresh?{cache:'no-store' as const}:{next:{revalidate}}),signal:AbortSignal.timeout(9000)})
    if (!response.ok) throw new Error('Provider unavailable')
    return response.json()
  }
  const cached = await read(false)
  if (usable(cached)) return cached
  const fresh = await read(true)
  if (!usable(fresh)) throw new Error('Provider data is outdated or invalid')
  return fresh
}

export function attribution(link) {
  const url = new URL(link)
  if (!['http:', 'https:'].includes(url.protocol)) throw new TypeError('Expected a web URL')
  const read = key => url.searchParams.get(key)?.trim() || null
  return { source: read('utm_source'), campaign: read('utm_campaign') }
}

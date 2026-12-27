/**
 * The value rate limits are counted against. One IPv6 connection usually owns a whole /64 block,
 * so IPv6 is grouped by its first four parts; otherwise a bot could switch address on every request.
 */
export function ipKey(ip) {
  const address = ip.trim().toLowerCase()
  const mappedV4 = address.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
  if (mappedV4) return mappedV4[1]
  if (!address.includes(':')) return address

  const [head, tail] = address.split('::')
  const left = head ? head.split(':') : []
  const right = tail ? tail.split(':') : []
  const zeros = tail === undefined ? [] : Array(Math.max(0, 8 - left.length - right.length)).fill('0')
  return [...left, ...zeros, ...right].slice(0, 4).map((part) => part.replace(/^0+(?=.)/, '')).join(':')
}

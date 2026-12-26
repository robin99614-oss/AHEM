/** Draws every index once, in random order, before any repeats. Never repeats across the refill. */
export function makeBag(size: number, random: () => number = Math.random) {
  let left: number[] = []
  let last = -1
  return () => {
    if (!left.length) left = Array.from({ length: size }, (_, i) => i)
    let at = Math.floor(random() * left.length)
    if (left[at] === last && left.length > 1) at = (at + 1) % left.length
    ;[last] = left.splice(at, 1)
    return last
  }
}

import { useSyncExternalStore } from 'react'

const PREFIX = 'two-months:'
const cache = new Map<string, unknown>()
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => (listeners.add(fn), () => void listeners.delete(fn))
const emit = () => listeners.forEach((fn) => fn())

function read<T>(key: string, initial: T): T {
  if (!cache.has(key)) {
    let value = initial
    try {
      const raw = localStorage.getItem(PREFIX + key)
      const parsed = raw === null ? initial : JSON.parse(raw)
      if (Array.isArray(parsed) === Array.isArray(initial) && typeof parsed === typeof initial) value = parsed
    } catch {
      /* private mode or corrupted value: start fresh */
    }
    cache.set(key, value)
  }
  return cache.get(key) as T
}

/** localStorage-backed state, shared by every component using the same key. */
export function useStored<T>(key: string, initial: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, initial))
  const set = (next: T | ((previous: T) => T)) => {
    const v = typeof next === 'function' ? (next as (p: T) => T)(read(key, initial)) : next
    cache.set(key, v)
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(v))
    } catch {
      /* storage full or blocked: keep it for this visit */
    }
    emit()
  }
  return [value, set] as const
}

export function restart() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k))
  } catch {
    /* nothing stored */
  }
  location.reload()
}

let toast = ''
let timer = 0
/** Show a short message (the single toast on the page). */
export function say(message: string) {
  toast = message
  clearTimeout(timer)
  timer = window.setTimeout(() => ((toast = ''), emit()), 4200)
  emit()
}
export const useToast = () => useSyncExternalStore(subscribe, () => toast)

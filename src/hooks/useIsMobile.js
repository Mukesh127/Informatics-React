import { useCallback, useSyncExternalStore } from 'react'

/** Reactively tracks whether the viewport is at/below `maxWidth` (default 768px). */
export function useIsMobile(maxWidth = 768) {
  const query = `(max-width: ${maxWidth}px)`

  const subscribe = useCallback(onChange => {
    const mq = window.matchMedia(query)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

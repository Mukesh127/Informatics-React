import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollAnimation() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated')
            observer.unobserve(entry.target)
          }
        })
      },
      // threshold 0 fires as soon as any part intersects. A non-zero
      // threshold (e.g. 0.1) can never be met by elements taller than ~10x
      // the viewport — those would stay stuck at opacity:0 (e.g. very long
      // articles), so the body content never appears.
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    )

    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.scroll-animate')
      elements.forEach(el => observer.observe(el))
    }, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [pathname, search])
}

/*
 * Which top-level navigation section the current address belongs to,
 * so the matching nav item can be highlighted (and marked aria-current).
 */
export function currentSection(pathname, search) {
  const cat = new URLSearchParams(search).get('cat')
  if (pathname === '/') return 'home'
  if (pathname === '/editorial') return 'editorial'
  if (pathname === '/news') return cat ? 'articles' : 'news'
  if (pathname.startsWith('/article/')) return 'articles'
  if (pathname === '/archive' || pathname.startsWith('/issue/')) return 'print'
  return null
}

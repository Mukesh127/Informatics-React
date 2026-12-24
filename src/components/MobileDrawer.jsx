import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { currentSection } from '../utils/currentSection'
import { useTranslation } from 'react-i18next'

/* Inline line-icons for the drawer nav (18px, currentColor). */
const svgProps = {
  className: 'drawer-link-icon',
  width: 19,
  height: 19,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}
const ICONS = {
  home: (
    <svg {...svgProps}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></svg>
  ),
  news: (
    <svg {...svgProps}><path d="M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><path d="M17 8h3v11a2 2 0 0 1-3 1.7" /><line x1="7.5" y1="9" x2="13.5" y2="9" /><line x1="7.5" y1="12.5" x2="13.5" y2="12.5" /><line x1="7.5" y1="16" x2="11" y2="16" /></svg>
  ),
  editorial: (
    <svg {...svgProps}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  issue: (
    <svg {...svgProps}><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" /></svg>
  ),
  articles: (
    <svg {...svgProps}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
  ),
  print: (
    <svg {...svgProps}><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
  ),
}

export default function MobileDrawer({ open, onClose }) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(null)
  const { pathname, search } = useLocation()
  const section = currentSection(pathname, search)
  const dCls = key => `drawer-home-link${section === key ? ' is-current' : ''}`
  const dCur = key => (section === key ? 'page' : undefined)

  const SECTIONS = [
    {
      label: t('drawer.articles'),
      icon: ICONS.articles,
      items: [
        { label: t('nav.states_uts'), href: '/news?cat=states' },
        { label: t('nav.district'), href: '/news?cat=district' },
        { label: t('nav.egov'), href: '/news?cat=egov' },
        { label: t('nav.tech_update'), href: '/news?cat=technology' },
        { label: t('nav.appscape'), href: '/news?cat=appscape' },
        { label: t('nav.infocus'), href: '/news?cat=infocus' },
        { label: t('nav.accolades'), href: '/news?cat=accolades' },
      ],
    },
    {
      label: t('nav.print'),
      icon: ICONS.print,
      items: [
        { label: 'January 2026', href: '/archive' },
        { label: 'October 2025', href: '/archive' },
        { label: 'July 2025', href: '/archive' },
        { label: 'April 2025', href: '/archive' },
        { label: 'January 2025', href: '/archive' },
      ],
    },
  ]

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer">
        <div className="drawer-header">
          <span className="drawer-brand">{t('drawer.brand')}</span>
          <button className="drawer-close" onClick={onClose} aria-label={t('drawer.close')}>×</button>
        </div>
        <nav className="drawer-nav">
          <Link to="/" className={dCls('home')} aria-current={dCur('home')} onClick={onClose}>{ICONS.home}<span>{t('drawer.home')}</span></Link>
          <Link to="/news" className={dCls('news')} aria-current={dCur('news')} onClick={onClose}>{ICONS.news}<span>{t('drawer.news')}</span></Link>
          <Link to="/editorial" className={dCls('editorial')} aria-current={dCur('editorial')} onClick={onClose}>{ICONS.editorial}<span>{t('nav.editorial', 'Editorial Team')}</span></Link>
          <Link to="/issue/april-2026" className="drawer-home-link drawer-issue-link" onClick={onClose}>{ICONS.issue}<span>{t('nav.current_issue', 'April 2026')} · {t('home.webpage', 'Webpage')}</span></Link>
          {SECTIONS.map(section => (
            <div key={section.label} className="drawer-section">
              <button
                className="drawer-section-btn"
                onClick={() => setExpanded(e => e === section.label ? null : section.label)}
              >
                <span className="drawer-section-label">{section.icon}<span>{section.label}</span></span>
                <span className={`drawer-chevron ${expanded === section.label ? 'open' : ''}`}>›</span>
              </button>
              {expanded === section.label && (
                <div className="drawer-section-items">
                  {section.items.map(item => (
                    <Link key={item.href + item.label} to={item.href} className="drawer-item" onClick={onClose}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="drawer-footer">
          <p>{t('drawer.footer_line1')}</p>
          <p>{t('drawer.footer_line2')}</p>
        </div>
      </aside>
    </>
  )
}

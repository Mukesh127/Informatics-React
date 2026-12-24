import { useState, useRef, useEffect, useMemo } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { currentSection } from '../utils/currentSection'
import { useTranslation } from 'react-i18next'
import { articlesDB } from '../data/articles'
import { issuesDB, issueSlugs } from '../data/issues'

// Print issues for the nav menus: newest first. Covers are served locally
// (the remote NIC copies don't load when hot-linked).
const NAV_ISSUES = [
  ...issueSlugs.map(slug => ({ ...issuesDB[slug], to: `/issue/${slug}` })),
  {
    slug: 'april-2025',
    dateLabel: { en: 'April 2025', hi: 'अप्रैल 2025' },
    cover: '/images/sites/default/files/styles/print_issues_slide/public/apr_cover.png',
    to: '/archive',
  },
]
const LATEST_ISSUE = NAV_ISSUES[0]

export default function Navbar({ theme, highContrast, onThemeToggle, onDrawerOpen, a11yOpen, onA11yToggle }) {
  const { t, i18n } = useTranslation()
  const L = obj => (obj && (obj[i18n.language === 'hi' ? 'hi' : 'en'] || obj.en)) || ''
  const [activeMenu, setActiveMenu] = useState(null) // 'articles', 'print', or null
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1) // highlighted suggestion
  const navigate = useNavigate()

  // Live suggestions from the article data
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (q.length < 2) return []
    const out = []
    for (const [id, a] of Object.entries(articlesDB)) {
      const title = (a.title || '').toLowerCase()
      const cat = (a.category || '').toLowerCase()
      const author = (a.author || '').toLowerCase()
      const tags = (a.tags || []).join(' ').toLowerCase()
      let score = 0
      if (title.includes(q)) score += title.startsWith(q) ? 4 : 2
      if (tags.includes(q)) score += 1
      if (author.includes(q)) score += 1
      if (cat.includes(q)) score += 1
      if (score > 0) out.push({ id, title: a.title, category: a.category })
      if (out.length >= 24) break
    }
    return out.slice(0, 6)
  }, [searchQuery])

  // Total navigable options = results + the "search for …" row
  const hasQuery = searchQuery.trim().length >= 1
  const optionCount = searchResults.length + (hasQuery ? 1 : 0)
  const seeAllIndex = searchResults.length

  // Refs for keyboard controls & focus trapping
  const articlesToggleRef = useRef(null)
  const printToggleRef = useRef(null)
  const articlesPanelRef = useRef(null)
  const printPanelRef = useRef(null)
  const searchInputRef = useRef(null)
  const searchCloseRef = useRef(null)
  const searchTriggerRef = useRef(null)

  // Toggle Search Open/Close and auto-focus
  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => {
        if (searchInputRef.current) searchInputRef.current.focus()
      }, 50)
      return () => clearTimeout(timer)
    } else {
      // Avoid shifting focus on initial render mount
      if (document.activeElement === searchCloseRef.current) {
        if (searchTriggerRef.current) searchTriggerRef.current.focus()
      }
    }
  }, [searchOpen])

  // Click outside to close dropdowns / search
  useEffect(() => {
    function close(e) {
      if (activeMenu) {
        const panel = activeMenu === 'articles' ? articlesPanelRef.current : printPanelRef.current
        const toggle = activeMenu === 'articles' ? articlesToggleRef.current : printToggleRef.current
        if (panel && !panel.contains(e.target) && toggle && !toggle.contains(e.target)) {
          setActiveMenu(null)
        }
      }
      if (searchOpen) {
        const panel = document.getElementById('search-drawer-panel')
        if (panel && !panel.contains(e.target) && searchTriggerRef.current && !searchTriggerRef.current.contains(e.target)) {
          setSearchOpen(false)
          setActiveIndex(-1)
        }
      }
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [activeMenu, searchOpen])

  function closeSearch() {
    setSearchOpen(false)
    setSearchQuery('')
    setActiveIndex(-1)
    searchTriggerRef.current?.focus()
  }

  // Go to the full results page for the current query
  function handleSearch(e) {
    if (e) e.preventDefault()
    const q = searchQuery.trim()
    if (!q) return
    navigate(`/news?q=${encodeURIComponent(q)}`)
    closeSearch()
  }

  // Navigate straight to a suggested article
  function goToResult(item) {
    navigate(`/article/${item.id}`)
    closeSearch()
  }

  // Autocomplete keyboard navigation (combobox pattern)
  function onSearchKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      closeSearch()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (optionCount > 0) setActiveIndex(i => (i + 1) % optionCount)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (optionCount > 0) setActiveIndex(i => (i <= 0 ? optionCount - 1 : i - 1))
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && activeIndex < searchResults.length) {
        e.preventDefault()
        goToResult(searchResults[activeIndex])
      }
      // otherwise the form submits → full results page
    }
  }

  // Keyboard opening toggles
  function handleToggleKeyDown(e, type) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveMenu(type)
      setTimeout(() => {
        const ref = type === 'articles' ? articlesPanelRef.current : printPanelRef.current
        const firstLink = ref?.querySelector('a')
        if (firstLink) firstLink.focus()
      }, 50)
    }
  }

  // Keyboard panel Escape closer
  function handlePanelKeyDown(e, type) {
    if (e.key === 'Escape') {
      e.preventDefault()
      setActiveMenu(null)
      const toggle = type === 'articles' ? articlesToggleRef.current : printToggleRef.current
      if (toggle) toggle.focus()
    }
  }

  // Search focus trap key handler
  function handleSearchKeyDown(e) {
    if (e.key === 'Escape') {
      closeSearch()
    }
    if (e.key === 'Tab') {
      const active = document.activeElement
      if (e.shiftKey) {
        if (active === searchInputRef.current) {
          e.preventDefault()
          if (searchCloseRef.current) searchCloseRef.current.focus()
        }
      } else {
        if (active === searchCloseRef.current) {
          e.preventDefault()
          if (searchInputRef.current) searchInputRef.current.focus()
        }
      }
    }
  }

  const { pathname, search } = useLocation()
  const section = currentSection(pathname, search)
  const navCls = key => `nic-nav-link${section === key ? ' is-current' : ''}`
  const cur = key => (section === key ? 'page' : undefined)

  return (
    <header className="nic-navbar">
      <div className="nic-navbar-inner">
        {/* Logo */}
        <Link to="/" className="nic-logo" aria-label={t('nav.aria_home')}>
          <img 
            src={highContrast || theme === 'dark' ? 'logo-white.png' : 'logo-black.png'} 
            alt="Informatics Online Logo" 
            className="nic-logo-img" 
          />
        </Link>

        {/* Main Nav */}
        <nav className="nic-mainnav" aria-label={t('nav.aria_main')}>
          <Link to="/news" className={navCls('news')} aria-current={cur('news')}>{t('nav.news')}</Link>
          <Link to="/editorial" className={navCls('editorial')} aria-current={cur('editorial')}>{t('nav.editorial', 'Editorial Team')}</Link>

          {/* ARTICLES DROPDOWN */}
          <div className="nic-dropdown-wrap">
            <button
              ref={articlesToggleRef}
              className={`${navCls('articles')} nic-dropdown-btn ${activeMenu === 'articles' ? 'active' : ''}`}
              onClick={() => setActiveMenu(m => m === 'articles' ? null : 'articles')}
              onKeyDown={e => handleToggleKeyDown(e, 'articles')}
              aria-haspopup="true"
              aria-expanded={activeMenu === 'articles'}
              aria-controls="articles-mega"
            >
              {t('nav.articles')}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`dropdown-caret ${activeMenu === 'articles' ? 'open' : ''}`} aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {activeMenu === 'articles' && (
              <div
                id="articles-mega"
                ref={articlesPanelRef}
                className="nic-mega-panel articles-mega-panel"
                onKeyDown={e => handlePanelKeyDown(e, 'articles')}
                role="menu"
              >
                <div className="nic-mega-grid">
                  <div className="nic-mega-col" role="none">
                    <span className="nic-mega-col-title">{t('nav.geo_focus')}</span>
                    <Link to="/news?cat=states" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.states_uts')}</Link>
                    <Link to="/news?cat=district" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.district')}</Link>
                  </div>
                  <div className="nic-mega-col" role="none">
                    <span className="nic-mega-col-title">{t('nav.tech_services')}</span>
                    <Link to="/news?cat=egov" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.egov')}</Link>
                    <Link to="/news?cat=technology" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.tech_update')}</Link>
                    <Link to="/news?cat=appscape" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.appscape')}</Link>
                  </div>
                  <div className="nic-mega-col" role="none">
                    <span className="nic-mega-col-title">{t('nav.features')}</span>
                    <Link to="/news?cat=infocus" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.infocus')}</Link>
                    <Link to="/news?cat=accolades" role="menuitem" className="nic-mega-link" onClick={() => setActiveMenu(null)}>{t('nav.accolades')}</Link>
                  </div>
                  <div className="nic-mega-featured-col" role="none">
                    <div className="nic-mega-featured-card">
                      <img src={LATEST_ISSUE.cover} alt={`${L(LATEST_ISSUE.dateLabel)} cover`} />
                      <div className="featured-card-body">
                        <span className="featured-card-tag">{t('nav.latest_issue')}</span>
                        <h4>{t('nav.jan_2026')}</h4>
                        <p>{t('nav.jan_2026_desc')}</p>
                        <Link to="/archive" className="featured-card-action" onClick={() => setActiveMenu(null)}>{t('nav.browse_archive')}</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PRINT DROPDOWN */}
          <div className="nic-dropdown-wrap">
            <button
              ref={printToggleRef}
              className={`${navCls('print')} nic-dropdown-btn ${activeMenu === 'print' ? 'active' : ''}`}
              onClick={() => setActiveMenu(m => m === 'print' ? null : 'print')}
              onKeyDown={e => handleToggleKeyDown(e, 'print')}
              aria-haspopup="true"
              aria-expanded={activeMenu === 'print'}
              aria-controls="print-mega"
            >
              {t('nav.print')}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`dropdown-caret ${activeMenu === 'print' ? 'open' : ''}`} aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {activeMenu === 'print' && (
              <div
                id="print-mega"
                ref={printPanelRef}
                className="nic-mega-panel print-mega-panel"
                onKeyDown={e => handlePanelKeyDown(e, 'print')}
                role="menu"
              >
                <div className="nic-print-mega-grid">
                  {/* Latest issue — the one most people came for */}
                  <div className="print-mega-latest">
                    <Link to={LATEST_ISSUE.to} className="print-mega-latest-cover" tabIndex={-1} aria-hidden="true" onClick={() => setActiveMenu(null)}>
                      <img src={LATEST_ISSUE.cover} alt="" />
                    </Link>
                    <div className="print-mega-latest-body">
                      <span className="print-mega-eyebrow">{t('nav.latest_issue_label', 'Latest issue')}</span>
                      <h3>{L(LATEST_ISSUE.dateLabel)}</h3>
                      {L(LATEST_ISSUE.theme) && <p>{L(LATEST_ISSUE.theme)}</p>}
                      <div className="print-mega-actions">
                        <Link to={LATEST_ISSUE.to} role="menuitem" className="print-mega-btn is-primary" onClick={() => setActiveMenu(null)}>
                          {t('nav.read_web_edition', 'Read web edition')}
                        </Link>
                        {LATEST_ISSUE.flipbook && (
                          <a href={LATEST_ISSUE.flipbook} target="_blank" rel="noreferrer" role="menuitem" className="print-mega-btn" onClick={() => setActiveMenu(null)}>
                            {t('home.flipbook')}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Earlier issues */}
                  <div className="print-mega-earlier">
                    <div className="print-mega-earlier-head">
                      <span className="print-mega-eyebrow">{t('nav.earlier_issues', 'Earlier issues')}</span>
                      <Link to="/archive" role="menuitem" className="nic-print-all-link" onClick={() => setActiveMenu(null)}>{t('nav.view_full_archive')}</Link>
                    </div>
                    <div className="nic-print-mega-row">
                      {NAV_ISSUES.slice(1).map(issue => (
                        <Link key={issue.slug} to={issue.to} role="menuitem" className="print-mega-card" onClick={() => setActiveMenu(null)}>
                          <img src={issue.cover} alt="" loading="lazy" />
                          <span>{L(issue.dateLabel)}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/issue/april-2026" className="nic-nav-issue-btn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            {t('nav.current_issue', 'April 2026')}
          </Link>
        </nav>

        {/* Actions */}
        <div className="nic-nav-actions">
          <button
            ref={searchTriggerRef}
            className="nic-icon-btn"
            onClick={() => setSearchOpen(s => !s)}
            aria-label={t('nav.aria_search')}
            aria-expanded={searchOpen}
            aria-controls="search-drawer-panel"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button
            className="nic-icon-btn a11y-trigger"
            onClick={onA11yToggle}
            aria-label={t('a11y.label')}
            aria-expanded={a11yOpen}
            aria-controls="a11y-panel"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none"/>
              <path d="M8 11h8"/>
              <path d="M12 11v4"/>
              <path d="M9.5 19l2.5-4 2.5 4"/>
            </svg>
          </button>
          <button className="nic-icon-btn" onClick={onThemeToggle} aria-label={t('nav.aria_theme')}>
            {theme === 'light' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            )}
          </button>
          <button className="nic-icon-btn nic-hamburger" onClick={onDrawerOpen} aria-label={t('nav.aria_menu')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Search drawer — accessible autocomplete (combobox + listbox) */}
      {searchOpen && (
        <div id="search-drawer-panel" className="nic-search-bar" onKeyDown={handleSearchKeyDown}>
          <form onSubmit={handleSearch} className="nic-search-form" role="search">
            <svg className="nic-search-lead-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              role="combobox"
              aria-expanded={hasQuery}
              aria-controls="nic-search-listbox"
              aria-autocomplete="list"
              aria-activedescendant={activeIndex >= 0 ? `nic-search-opt-${activeIndex}` : undefined}
              placeholder={t('nav.search_placeholder')}
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setActiveIndex(-1) }}
              onKeyDown={onSearchKeyDown}
              className="nic-search-input"
              aria-label={t('nav.aria_search')}
              autoComplete="off"
              spellCheck="false"
            />
            {searchQuery && (
              <button
                type="button"
                className="nic-search-clear"
                onClick={() => { setSearchQuery(''); setActiveIndex(-1); searchInputRef.current?.focus() }}
                aria-label="Clear search"
              >×</button>
            )}
            <button type="submit" className="nic-search-submit">{t('nav.search_btn')}</button>
            <button
              ref={searchCloseRef}
              type="button"
              onClick={closeSearch}
              className="nic-search-close"
              aria-label="Close search panel"
            >×</button>
          </form>

          {hasQuery && (
            <div className="nic-search-results-wrap">
              <ul id="nic-search-listbox" role="listbox" aria-label="Search suggestions" className="nic-search-results">
                {searchResults.length === 0 && (
                  <li className="nic-search-no-results" role="presentation">
                    {t('nav.no_matches', 'No matching articles — press Enter to search everything')}
                  </li>
                )}
                {searchResults.map((r, i) => (
                  <li
                    key={r.id}
                    id={`nic-search-opt-${i}`}
                    role="option"
                    aria-selected={activeIndex === i}
                    className={`nic-search-result ${activeIndex === i ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(i)}
                    onMouseDown={e => { e.preventDefault(); goToResult(r) }}
                  >
                    <svg className="nic-search-result-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                    </svg>
                    <span className="nic-search-result-title">{r.title}</span>
                    {r.category && <span className="nic-search-result-cat">{r.category}</span>}
                  </li>
                ))}
                <li
                  id={`nic-search-opt-${seeAllIndex}`}
                  role="option"
                  aria-selected={activeIndex === seeAllIndex}
                  className={`nic-search-result nic-search-see-all ${activeIndex === seeAllIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(seeAllIndex)}
                  onMouseDown={e => { e.preventDefault(); handleSearch(e) }}
                >
                  <svg className="nic-search-result-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  <span>{t('nav.search_for', 'Search for')} <strong>“{searchQuery.trim()}”</strong></span>
                </li>
              </ul>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import AccessibilityBar from './components/AccessibilityBar'
import Ticker from './components/Ticker'
import MobileDrawer from './components/MobileDrawer'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/ArticlePage'
import NewsPage from './pages/NewsPage'
import ArchivePage from './pages/ArchivePage'
import AuthorPage from './pages/AuthorPage'
import EditorialPage from './pages/EditorialPage'
import IssuePage from './pages/IssuePage'
import WriteForUsPage from './pages/WriteForUsPage'
import NotFoundPage from './pages/NotFoundPage'
import { PolicyPage, ContactPage, SitemapPage } from './pages/InfoPages'
import { POLICIES, POLICY_SLUGS } from './data/policies'
import { articlesDB } from './data/articles'
import { issuesDB } from './data/issues'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

const SITE_NAME = 'Informatics Online'
const HOME_TITLE = 'Informatics Online — Flagship e-Governance Technology Magazine'

// Browser-tab title for the current page (helps history, bookmarks and screen readers)
function PageTitle() {
  const { pathname, search } = useLocation()
  const { t } = useTranslation()
  useEffect(() => {
    const [, section, slug] = pathname.split('/')
    const q = new URLSearchParams(search).get('q')
    let name = ''
    if (section === 'news') name = q ? `“${q}” — ${t('news.search_title', 'Search results')}` : t('nav.news')
    else if (section === 'article') name = articlesDB[slug]?.title || t('notfound.title', 'Page not found')
    else if (section === 'issue') name = issuesDB[slug]?.title?.en || t('notfound.title', 'Page not found')
    else if (section === 'archive') name = t('archive.title')
    else if (section === 'editorial') name = t('nav.editorial', 'Editorial Team')
    else if (section === 'write-for-us') name = t('write.title')
    else if (POLICIES[section]) name = POLICIES[section].title
    else if (section === 'contact') name = 'Contact & Feedback'
    else if (section === 'sitemap') name = 'Sitemap'
    else if (section === 'author') name = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    else if (section) name = t('notfound.title', 'Page not found')
    document.title = name ? `${name} | ${SITE_NAME}` : HOME_TITLE
  }, [pathname, search, t])
  return null
}

// Ticker is homepage-only
function HomeOnlyTicker() {
  const { pathname } = useLocation()
  return pathname === '/' ? <Ticker /> : null
}

export default function App() {
  const { i18n } = useTranslation()
  const [theme, setTheme] = useState(() => localStorage.getItem('informatics-theme') || 'light')
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('informatics-a11y-fontsize') || 'fs-normal')
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('informatics-a11y-contrast') === 'true')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [a11yOpen, setA11yOpen] = useState(false)

  useEffect(() => {
    const activeThemeClass = highContrast ? 'theme-contrast' : `theme-${theme}`
    document.documentElement.className = `${activeThemeClass} ${fontSize}`
    document.body.className = `${activeThemeClass} ${fontSize}`

    localStorage.setItem('informatics-theme', theme)
    localStorage.setItem('informatics-a11y-fontsize', fontSize)
    localStorage.setItem('informatics-a11y-contrast', highContrast ? 'true' : 'false')
  }, [theme, fontSize, highContrast])

  useEffect(() => {
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  // The drawer only exists below 1025px (see the navbar breakpoint in index.css);
  // close it if the window is widened past that while it is open.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)')
    const onChange = e => { if (e.matches) setDrawerOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  return (
    <HashRouter>
      <ScrollToTop />
      <PageTitle />
      <AccessibilityBar
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        highContrast={highContrast}
        onContrastToggle={setHighContrast}
      />
      <Navbar
        theme={theme}
        highContrast={highContrast}
        onThemeToggle={toggleTheme}
        onDrawerOpen={() => setDrawerOpen(true)}
        a11yOpen={a11yOpen}
        onA11yToggle={() => setA11yOpen(o => !o)}
      />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <HomeOnlyTicker />
      <main id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/author/:slug" element={<AuthorPage />} />
          <Route path="/editorial" element={<EditorialPage />} />
          <Route path="/issue/:slug" element={<IssuePage />} />
          <Route path="/write-for-us" element={<WriteForUsPage />} />
          {POLICY_SLUGS.map(slug => (
            <Route key={slug} path={`/${slug}`} element={<PolicyPage slug={slug} />} />
          ))}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}

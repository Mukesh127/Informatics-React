import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { POLICIES, POLICY_CONTACT } from '../data/policies'
import { articlesDB } from '../data/articles'
import { issuesDB } from '../data/issues'
import NotFoundPage from './NotFoundPage'

const fmtDate = iso =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

function InfoShell({ title, intro, lastReviewed, children }) {
  return (
    <div className="info-page">
      <div className="info-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> &gt; <span aria-current="page">{title}</span>
        </nav>
        <h1 className="info-title">{title}</h1>
        {intro && <p className="info-intro">{intro}</p>}
        <div className="info-body">{children}</div>
        {lastReviewed && (
          <p className="info-updated">Last reviewed on <time dateTime={lastReviewed}>{fmtDate(lastReviewed)}</time></p>
        )}
      </div>
    </div>
  )
}

export function PolicyPage({ slug }) {
  const p = POLICIES[slug]
  if (!p) return <NotFoundPage />
  return (
    <InfoShell title={p.title} intro={p.intro} lastReviewed={p.lastReviewed}>
      {p.body.map((b, i) => {
        if (typeof b === 'string') {
          // Point "Contact & Feedback page" mentions at the real page
          const parts = b.split('Contact & Feedback page')
          return (
            <p key={i}>
              {parts.map((part, j) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 && <Link to="/contact">Contact &amp; Feedback page</Link>}
                </span>
              ))}
            </p>
          )
        }
        if (b.h) return <h2 key={i}>{b.h}</h2>
        if (b.list) return <ul key={i}>{b.list.map((li, j) => <li key={j}>{li}</li>)}</ul>
        return null
      })}
    </InfoShell>
  )
}

export function ContactPage() {
  const { t } = useTranslation()
  const c = POLICY_CONTACT
  return (
    <InfoShell
      title="Contact & Feedback"
      intro="We welcome your feedback, suggestions and questions about Informatics Online, its articles and this website."
      lastReviewed="2026-12-22"
    >
      <div className="info-cards">
        <section className="info-card">
          <h2>Postal address</h2>
          <address>
            {c.organisation}<br />
            {c.ministry}<br />
            {c.address}
          </address>
          {c.email && (
            <p>
              E-mail: <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          )}
        </section>
        <section className="info-card">
          <h2>Send feedback</h2>
          <p>Share an idea, report a problem with the website, or suggest a story using our feedback form.</p>
          <Link to="/write-for-us" className="btn-outline">{t('write.title', 'Write for Us')}</Link>
        </section>
        <section className="info-card">
          <h2>Accessibility issues</h2>
          <p>If any page is difficult to use with assistive technology, tell us the page address and the problem. See our <Link to="/accessibility-statement">Accessibility Statement</Link>.</p>
        </section>
      </div>
    </InfoShell>
  )
}

export function SitemapPage() {
  const { t } = useTranslation()
  const articles = Object.entries(articlesDB)
  const issues = Object.entries(issuesDB)
  const groups = [
    {
      title: 'Main pages',
      links: [
        ['/', t('nav.home', 'Home')],
        ['/news', t('nav.news', 'News')],
        ['/archive', t('footer.archive', 'Archive')],
        ['/editorial', t('footer.editorial_board', 'Editorial Team')],
        ['/write-for-us', t('footer.write_for_us', 'Write for Us')],
        ['/contact', 'Contact & Feedback'],
      ],
    },
    {
      title: 'Topics',
      links: [
        ['/news?cat=egov', t('footer.egovernance')],
        ['/news?cat=technology', t('footer.technology')],
        ['/news?cat=states', t('nav.states_uts', 'States & UTs')],
        ['/news?cat=district', t('nav.district', 'District')],
      ],
    },
    {
      title: 'Magazine issues',
      links: issues.map(([slug, is]) => [`/issue/${slug}`, is.title?.en || slug]),
    },
    {
      title: 'Policies',
      links: [
        ...Object.entries(POLICIES).map(([slug, p]) => [`/${slug}`, p.title]),
        ['/sitemap', 'Sitemap'],
      ],
    },
  ]
  return (
    <InfoShell title="Sitemap" intro="All sections and articles of Informatics Online on one page.">
      <div className="sitemap-grid">
        {groups.map(g => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul>{g.links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </section>
        ))}
      </div>
      <section className="sitemap-articles">
        <h2>Articles ({articles.length})</h2>
        <ul>{articles.map(([id, a]) => <li key={id}><Link to={`/article/${id}`}>{a.title}</Link></li>)}</ul>
      </section>
    </InfoShell>
  )
}

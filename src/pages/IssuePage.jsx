import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getIssue, getAdjacentIssues } from '../data/issues'
import { articlesDB } from '../data/articles'
import SplitTitle from '../components/SplitTitle'

export default function IssuePage() {
  useScrollAnimation()
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const issue = getIssue(slug)
  const lang = i18n.language === 'hi' ? 'hi' : 'en'

  if (!issue) {
    return (
      <div className="issue-not-found">
        <div className="issue-not-found-inner">
          <h1>Issue not found</h1>
          <p>The print issue you're looking for isn't available yet.</p>
          <Link to="/archive" className="btn-solid">Browse Archive</Link>
        </div>
      </div>
    )
  }

  const L = obj => (obj && (obj[lang] || obj.en)) || ''
  const isHi = lang === 'hi'
  const { newer, older } = getAdjacentIssues(slug)

  const chevron = (dir) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points={dir === 'left' ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
    </svg>
  )

  return (
    <div className="issue-page">
      {/* ── Hero ── full-bleed illustration + issue slider + title */}
      <header
        className="issue-hero"
        style={{
          '--issue-hero': `url(${issue.hero || issue.cover})`,
          '--issue-hero-mobile': `url(${issue.heroMobile || issue.hero || issue.cover})`,
        }}
      >
        <div className="issue-hero-content">
          <div className="issue-hero-text">
            <span className="issue-kicker">{isHi ? 'प्रिंट अंक' : 'Print Issue'}</span>

            {/* Slide between print issues */}
            <div className="issue-nav">
              {newer ? (
                <Link to={`/issue/${newer.slug}`} className="issue-nav-btn" aria-label={`Newer issue: ${L(newer.dateLabel)}`}>
                  {chevron('left')}
                </Link>
              ) : (
                <span className="issue-nav-btn is-disabled" aria-hidden="true">{chevron('left')}</span>
              )}
              {older ? (
                <Link to={`/issue/${older.slug}`} className="issue-nav-btn issue-nav-next" aria-label={`Older issue: ${L(older.dateLabel)}`}>
                  {chevron('right')}
                </Link>
              ) : (
                <span className="issue-nav-btn is-disabled" aria-hidden="true">{chevron('right')}</span>
              )}
              <span className="issue-nav-label">{isHi ? 'अन्य अंक देखें' : 'Browse other issues'}</span>
            </div>

            <h1 className="issue-title">{L(issue.dateLabel)}</h1>
            {L(issue.theme) && <p className="issue-theme">{L(issue.theme)}</p>}

            {/* Desktop-only: actions sit beside the cover; mobile keeps them below the contents */}
            <div className="issue-actions issue-hero-actions">
              {issue.flipbook && (
                <a href={issue.flipbook} target="_blank" rel="noreferrer" className="issue-action-btn is-primary">{t('home.flipbook')}</a>
              )}
              <a href={issue.pdf} target="_blank" rel="noreferrer" className="issue-action-btn">{t('home.download_pdf')}</a>
            </div>
          </div>

          {/* Desktop-only: the full print cover, uncropped */}
          <div className="issue-hero-cover">
            <img src={issue.cover} alt={`${L(issue.title)} — ${isHi ? 'आवरण' : 'cover'}`} />
          </div>
        </div>
      </header>

      {/* ── Contents ── */}
      <div className="issue-content">
        <div className="issue-content-header">
          <h2 className="issue-toc-title">{isHi ? 'विषय-सूची' : 'Contents'}</h2>
        </div>

        {issue.sections.map((section, si) => (
          <section key={si} className="issue-section scroll-animate">
            <h3 className="issue-section-title">{L(section.title)}</h3>
            <ul className="issue-article-list">
              {section.articles.map((entry, ai) => {
                const a = entry.id ? articlesDB[entry.id] : null
                const title = a ? (isHi ? (entry.titleHi || a.title) : a.title) : (entry.title || '')
                if (!title) return null
                const category = a ? a.category : entry.category
                const to = a ? `/article/${entry.id}` : '/archive'
                return (
                  <li key={entry.id || ai} className="issue-article-item">
                    <Link to={to} className="issue-article-link">
                      <div className="issue-article-details">
                        {category && <span className="issue-article-cat">{category}</span>}
                        <span className="issue-article-title"><SplitTitle text={title} /></span>
                      </div>
                      <svg className="issue-article-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}

        {/* Download / Flipbook — moved below the issue content */}
        <div className="issue-actions issue-actions-bottom">
          <a href={issue.pdf} target="_blank" rel="noreferrer" className="issue-action-btn">{t('home.download_pdf')}</a>
          {issue.flipbook && (
            <a href={issue.flipbook} target="_blank" rel="noreferrer" className="issue-action-btn">{t('home.flipbook')}</a>
          )}
        </div>
      </div>
    </div>
  )
}

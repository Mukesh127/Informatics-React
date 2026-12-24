import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const NIC = 'https://informaticsweb.nic.in'

/* Local cover mirror (same images used on the homepage / issue pages). */
const COVER = {
  apr26: '/images/print/assets/img/articles/cover/cover_april_2026.png',
  jan26: '/images/sites/default/files/styles/print_issues_slide/public/jan26_eng_234.png',
  oct25: '/images/sites/default/files/styles/print_issues_slide/public/Oct_25_coverpage.jpg',
  jul25: '/images/sites/default/files/styles/print_issues_slide/public/july_25.jpg',
  apr25: '/images/sites/default/files/styles/print_issues_slide/public/apr_cover.png',
}

/* `web` = slug of the issue's web edition (/issue/:slug) when one exists. */
const ISSUES = [
  {
    year: 2026,
    issues: [
      {
        month: 'April 2026',
        cover: COVER.apr26,
        theme: 'Smart Governance & Digital Infrastructure',
        highlights: ['NCT of Delhi', 'Mission Bhagiratha', 'IDC Trivandrum DevOps', 'SIEM in Cybersecurity'],
        web: 'april-2026',
        pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
      },
      {
        month: 'January 2026',
        cover: COVER.jan26,
        theme: 'Citizen-Centric Digital Public Services',
        highlights: ['PM Gati Shakti', 'DigiLocker 35 Cr Users', 'Ayushman Bharat Digital', 'National AI Portal'],
        web: 'january-2026',
        pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
      },
    ],
  },
  {
    year: 2025,
    issues: [
      {
        month: 'October 2025',
        cover: COVER.oct25,
        theme: 'Data, AI & Emerging Technologies',
        highlights: ['India Datasets Platform', 'Blockchain Land Records', 'NIC Cloud (MeghRaj)', 'Bhashini Vernacular AI'],
        web: 'october-2025',
        pdf: NIC,
      },
      {
        month: 'July 2025',
        cover: COVER.jul25,
        theme: 'Digital Inclusion & Rural Governance',
        highlights: ['eGramSwaraj', 'PM-KISAN DBT', 'Common Service Centres', 'Agri-Stack'],
        web: 'july-2025',
        pdf: NIC,
      },
      {
        month: 'April 2025',
        cover: COVER.apr25,
        theme: 'Health & Welfare Tech',
        highlights: ['Ayushman Bharat Digital Health', 'PM-POSHAN Analytics', 'eHospital 3.0'],
        pdf: NIC,
      },
      {
        month: 'January 2025',
        cover: null, // no local copy yet — add the file under /public/images and point here
        theme: 'Citizen-First Digital Services',
        highlights: ['UMANG 5.0 Launch', 'DigiLocker Milestone', 'Face Authentication Rollout'],
        pdf: NIC,
      },
    ],
  },
  {
    year: 2024,
    issues: [
      {
        month: 'October 2024',
        cover: COVER.jan26,
        theme: 'e-Judiciary & Legal Tech',
        highlights: ['e-Courts Phase III', 'eFiling National Rollout', 'Virtual Hearings Scale'],
        pdf: NIC,
      },
      {
        month: 'July 2024',
        cover: COVER.oct25,
        theme: 'Agriculture & Rural Digital',
        highlights: ['AgriStack Implementation', 'PM-KISAN Integration', 'Soil Health Digital Map'],
        pdf: NIC,
      },
      {
        month: 'April 2024',
        cover: COVER.jul25,
        theme: 'Election Technology',
        highlights: ['EVM & VVPAT Systems', 'Voter ID e-Integration', 'Election Commission Tech'],
        pdf: NIC,
      },
      {
        month: 'January 2024',
        cover: COVER.apr25,
        theme: 'G20 Digital Legacy',
        highlights: ['G20 Tech Outcomes', 'DPI Global Showcase', 'India Stack World Model'],
        pdf: NIC,
      },
    ],
  },
]

const ALL_YEARS = ISSUES.map(g => g.year)
const LATEST = ISSUES[0].issues[0]

/** Cover image, with a typeset stand-in when the file can't be loaded. */
function Cover({ issue }) {
  const [failed, setFailed] = useState(false)
  if (failed || !issue.cover) {
    return (
      <span className="archive-cover-fallback">
        <strong>Informatics</strong>
        <span>{issue.month}</span>
      </span>
    )
  }
  return <img src={issue.cover} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
}

/** Opens the web edition when the issue has one, otherwise its PDF. */
function IssueLink({ issue, className, children, ...rest }) {
  return issue.web ? (
    <Link to={`/issue/${issue.web}`} className={className} {...rest}>{children}</Link>
  ) : (
    <a href={issue.pdf} target="_blank" rel="noreferrer" className={className} {...rest}>{children}</a>
  )
}

export default function ArchivePage() {
  useScrollAnimation()
  const { t } = useTranslation()
  const [activeYear, setActiveYear] = useState('all')
  const groups = ISSUES
    .filter(g => activeYear === 'all' || g.year === activeYear)
    .map(g => ({ ...g, issues: g.issues.filter(issue => issue !== LATEST) }))
    .filter(g => g.issues.length)

  return (
    <div className="archive-page">
      <div className="archive-header">
        <h1>{t('archive.title')}</h1>
        <p>{t('archive.desc')}</p>
      </div>

      {/* Latest issue */}
      <section className="archive-latest">
        <IssueLink issue={LATEST} className="archive-latest-cover" tabIndex={-1} aria-hidden="true">
          <Cover issue={LATEST} />
        </IssueLink>
        <div className="archive-latest-body">
          <span className="archive-latest-label">{t('nav.latest_issue_label', 'Latest issue')}</span>
          <h2>{LATEST.month}</h2>
          <p className="archive-latest-theme">{LATEST.theme}</p>
          <ul className="archive-latest-list">
            {LATEST.highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
          <div className="archive-latest-actions">
            <IssueLink issue={LATEST} className="archive-btn is-primary">{t('nav.read_web_edition', 'Read web edition')}</IssueLink>
            <a href={LATEST.pdf} target="_blank" rel="noreferrer" className="archive-btn">{t('archive.download_pdf')}</a>
          </div>
        </div>
      </section>

      {/* Year filter */}
      <div className="archive-years" role="group" aria-label={t('archive.filter_year', 'Filter by year')}>
        <button type="button" className={`archive-year ${activeYear === 'all' ? 'active' : ''}`} aria-pressed={activeYear === 'all'} onClick={() => setActiveYear('all')}>
          {t('archive.all_years', 'All years')}
        </button>
        {ALL_YEARS.map(year => (
          <button key={year} type="button" className={`archive-year ${activeYear === year ? 'active' : ''}`} aria-pressed={activeYear === year} onClick={() => setActiveYear(year)}>
            {year}
          </button>
        ))}
      </div>

      {groups.map(group => (
        <section key={group.year} className="archive-year-group">
          <div className="archive-year-head">
            <h2>{group.year}</h2>
            <span>
              {group.issues.length === 1
                ? t('archive.issue_one', '1 issue')
                : t('archive.issue_many', '{{count}} issues', { count: group.issues.length })}
            </span>
          </div>
          <div className="archive-grid">
            {group.issues.map(issue => (
              <article key={issue.month} className="archive-card">
                <IssueLink issue={issue} className="archive-cover" tabIndex={-1} aria-hidden="true">
                  <Cover issue={issue} />
                </IssueLink>
                <h3 className="archive-issue-month">
                  <IssueLink issue={issue}>{issue.month}</IssueLink>
                </h3>
                <p className="archive-issue-theme">{issue.theme}</p>
                <p className="archive-issue-highlights">{issue.highlights.join(', ')}</p>
                <div className="archive-card-actions">
                  {issue.web && <Link to={`/issue/${issue.web}`} className="archive-link">{t('archive.web_edition', 'Web edition')}</Link>}
                  <a href={issue.pdf} target="_blank" rel="noreferrer" className="archive-link">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    PDF
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <div className="archive-subscribe-banner">
        <div className="subscribe-content">
          <h2>{t('archive.never_miss')}</h2>
          <p>{t('archive.subscribe_desc')}</p>
          <a href={NIC} target="_blank" rel="noreferrer" className="subscribe-btn">{t('archive.subscribe_free')}</a>
        </div>
      </div>
    </div>
  )
}

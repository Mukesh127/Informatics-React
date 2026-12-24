import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useIsMobile } from '../hooks/useIsMobile'
import { articlesDB, getCategoryParam, formatLongDate } from '../data/articles'
import CategoryRegionTag from '../components/CategoryRegionTag'
import CircularGallery from '../components/CircularGallery'

const NIC = 'https://informaticsweb.nic.in'

/* Print-issue covers — served from the local mirror so they load reliably and
 * can be used as same-origin WebGL textures in the mobile circular gallery. */
const COVERS = {
  'april-2026': '/images/print/assets/img/articles/cover/cover_april_2026.png',
  'jan-2026': '/images/sites/default/files/styles/print_issues_slide/public/jan26_eng_234.png',
  'oct-2025': '/images/sites/default/files/styles/print_issues_slide/public/Oct_25_coverpage.jpg',
  'july-2025': '/images/sites/default/files/styles/print_issues_slide/public/july_25.jpg',
  'apr-2025': '/images/sites/default/files/styles/print_issues_slide/public/apr_cover.png',
}

/* ─── HERO SLIDER DATA ─── */
const SLIDES = [
  {
    id: 'ncr-of-delhi',
    img: 'images/delhi.jpg',
    category: 'STATE',
    title: 'NCT of Delhi: From Services to Smart Governance',
    excerpt: 'NIC Delhi pioneers 453 digital services across 41 departments — from eDistrict and NeVA to IFMS and NextGen eHospital — powering India\'s capital\'s digital transformation.',
  },
  {
    id: 'mission-bhagiratha',
    img: 'images/bhagiratha.jpg',
    category: 'e-GOVERNANCE',
    title: "Mission Bhagiratha: Telangana's Integrated Digital Water Network",
    excerpt: 'WebGIS-based monitoring of 1.35 lakh km of pipelines across 32 districts delivers safe drinking water to 1 crore citizens in Telangana.',
  },
  {
    id: 'edetection-transport',
    img: 'images/edetection.jpg',
    category: 'TRANSPORT',
    title: 'eDetection: Intelligent Road Safety Enforcement',
    excerpt: 'Automated cross-referencing of toll data with national transport databases generates eChallans in real time — over 13.9 lakh in Rajasthan alone.',
  },
  {
    id: 'idc-trivandrum-devops',
    img: 'images/idc.jpg',
    category: 'TECHNOLOGY',
    title: 'IDC Trivandrum: Secure Development Infrastructure',
    excerpt: 'NIC CEM Kochi demonstrates a sovereign DevOps pipeline using Git, Jenkins, Kubernetes, Keycloak, and ELK — a replicable blueprint for government app delivery.',
  },
  {
    id: 'edar-road-safety',
    img: articlesDB['edar-road-safety'].image,
    category: 'e-GOVERNANCE',
    title: 'Chhattisgarh Leads Digital Push for Road Safety at DRM Meet on eDAR Project',
    excerpt: "District Road Managers across Chhattisgarh adopt NIC's eDAR system to digitise accident reporting and enable real-time intervention.",
  },
  {
    id: 'safer-internet-odisha',
    img: articlesDB['safer-internet-odisha'].image,
    category: 'CYBERSECURITY',
    title: 'NIC, Odisha observed Safer Internet Day across the State',
    excerpt: 'Thousands of students and citizens participated in awareness sessions promoting safe, responsible, and inclusive use of the internet.',
  },
]

/* ─── PRINT ISSUES ─── */
const PRINT_ISSUES = [
  {
    label: 'April 2026',
    cover: COVERS['april-2026'],
    pdf: 'https://informatics.nic.in/files/websites/april-2026/index.php',
    to: '/issue/april-2026',
  },
  {
    label: 'January 2026',
    cover: COVERS['jan-2026'],
    pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
    to: '/issue/january-2026',
  },
  {
    label: 'October 2025',
    cover: COVERS['oct-2025'],
    pdf: `${NIC}`,
    to: '/issue/october-2025',
  },
  {
    label: 'July 2025',
    cover: COVERS['july-2025'],
    pdf: `${NIC}`,
    to: '/issue/july-2025',
  },
  {
    label: 'April 2025',
    cover: COVERS['apr-2025'],
    pdf: `${NIC}`,
    to: '/archive',
  },
]

/* Items for the mobile circular gallery (cover image + label). */
const GALLERY_ITEMS = PRINT_ISSUES.map(p => ({ image: p.cover, text: p.label }))

/* ─── NEWS ITEMS — live headlines + images from informatics.nic.in ─── */
const NIC_NEWS = 'https://informatics.nic.in'
const NEWS_ITEMS = [
  {
    title: 'Honorable Agriculture Minister of Chhattisgarh Launches Dynamic Web Portal of University',
    img: `${NIC_NEWS}/uploads/images/670e3b38_launch_of_university_web_portal_by_honorable_agriculture_minister.jpg`,
    id: 'cg-mguvv-web-portal',
    url: `${NIC_NEWS}/news/1648`,
    category: 'NEWS',
    location: 'Raipur, Chhattisgarh',
  },
  {
    title: 'NIC Raipur Demonstrates University ERP and Digital Agriculture Platform to Delegates from Uzbekistan',
    img: `${NIC_NEWS}/uploads/images/4009b23f_nic_raipur_demonstrates_digital_solutions.jpg`,
    id: 'nic-raipur-uzbekistan-erp',
    url: `${NIC_NEWS}/news/1645`,
    category: 'NEWS',
    location: 'Raipur, Chhattisgarh',
  },
  {
    title: 'AIIMS Trauma and Emergency Resident Doctors Participate in iRAD Workshop and Training Programme',
    img: `${NIC_NEWS}/uploads/images/031e2238_aiims_trauma_and_emergency_resident_doctors_participate_in_irad_workshop_and_training_programme.jpg`,
    id: 'aiims-irad-workshop',
    url: `${NIC_NEWS}/news/1646`,
    category: 'NEWS',
    location: 'New Delhi',
  },
  {
    title: 'Hindi Seminar Organized by the National Informatics Centre, Chhattisgarh State Centre',
    img: `${NIC_NEWS}/uploads/images/1ebb1a32_hindi_seminar_organized_by_the_national_informatics_centre_chhattisgarh_state_centre.jpg`,
    id: 'hindi-seminar-devanagari',
    url: `${NIC_NEWS}/news/1647`,
    category: 'NEWS',
    location: 'Chhattisgarh',
  },
  {
    title: 'Successful Publication of CHSE Odisha Annual Higher Secondary Examination Results 2026',
    img: `${NIC_NEWS}/uploads/images/f3958f28_portal_developed_by_nic_odisha.png`,
    id: 'chse-odisha-results-2026',
    url: `${NIC_NEWS}/news/1643`,
    category: 'NEWS',
    location: 'Bhubaneswar, Odisha',
  },
  {
    title: "Review Meeting Presided Over by the Honorable Chief Minister under the Divisional-Level 'Sushasan Tihar 2026'",
    img: `${NIC_NEWS}/uploads/images/686f856a_honorable_chief_minister_reviewing_progress_under_sushasan_tihar_2026.jpeg`,
    id: 'sushasan-tihar-2026-bemetara',
    url: `${NIC_NEWS}/news/1644`,
    category: 'NEWS',
    location: 'Chhattisgarh',
  },
  {
    title: 'State-Level Seminar on AI & Technology for Tribal-Led Sustainable Development, NIC Chhattisgarh',
    img: `${NIC_NEWS}/uploads/images/85783fb5_districtlevel_tribal_development_officials_participated_in_the_seminar.jpg`,
    id: 'tribal-ai-seminar-trti',
    url: `${NIC_NEWS}/news/1642`,
    category: 'NEWS',
    location: 'Chhattisgarh',
  },
]

/* ─── ISSUE AT A GLANCE (current — April 2026) ─── */
const ISSUE_GLANCE = [
  { title: 'NCT of Delhi: From Services to Smart Governance', id: 'ncr-of-delhi' },
  { title: 'Keralam: Transforming Governance and Citizen Services Through Technology', id: 'keralam-april-2026' },
  { title: 'Jhajjar, Haryana: Digital Pathways for Empowered Governance', id: 'jhajjar-haryana' },
  { title: 'Malerkotla, Punjab: Driving Time-Bound Digital Governance', id: 'malerkotla-punjab' },
  { title: 'eDetection: Intelligent Road Safety Enforcement', id: 'edetection-transport' },
  { title: 'Mission Bhagiratha: Telangana\'s Integrated Digital Water Network', id: 'mission-bhagiratha' },
  { title: 'IDC Trivandrum: Secure Development Infrastructure', id: 'idc-trivandrum-devops' },
  { title: 'SIEM in Modern Cybersecurity Operations', id: 'siem-cybersecurity-operations' },
]

/* ─── ISSUE CONTENT CAROUSEL ───
 * Each entry is one print issue's "at a glance" content. April 2026 is the live
 * web edition (real articles → /article/:id). Earlier issues list representative
 * highlights and link to the print archive until their web editions are added. */
const GLANCE_ISSUES = [
  {
    label: 'April 2026',
    cover: COVERS['april-2026'],
    webpage: '/issue/april-2026',
    pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
    theme: 'Smart Governance & Digital Infrastructure',
    glance: ISSUE_GLANCE,
  },
  {
    label: 'January 2026',
    cover: COVERS['jan-2026'],
    webpage: '/archive',
    pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
    theme: 'Citizen-Centric Digital Public Services',
    glance: [
      { title: 'PM Gati Shakti: National Master Plan for Multimodal Connectivity' },
      { title: 'DigiLocker Crosses 35 Crore Users Milestone' },
      { title: 'Ayushman Bharat Digital Mission: Scaling Health Records' },
      { title: 'eOffice Adoption Across Central Ministries' },
      { title: 'National AI Portal: Powering Governance Analytics' },
      { title: 'Coastal Security Network Modernisation' },
    ],
  },
  {
    label: 'October 2025',
    cover: COVERS['oct-2025'],
    webpage: '/archive',
    pdf: `${NIC}`,
    theme: 'Data, AI & Emerging Technologies',
    glance: [
      { title: 'India Datasets Platform: Unlocking Open Government Data' },
      { title: 'GIS-Enabled Disaster Management in Coastal States' },
      { title: 'Blockchain for Land Records Modernisation' },
      { title: 'NIC Cloud (MeghRaj) Expansion & Resilience' },
      { title: 'Vernacular AI: Bhashini in Citizen Services' },
      { title: 'Cyber Surakshit Bharat: Securing State Networks' },
    ],
  },
  {
    label: 'July 2025',
    cover: COVERS['july-2025'],
    webpage: '/archive',
    pdf: `${NIC}`,
    theme: 'Digital Inclusion & Rural Governance',
    glance: [
      { title: 'eGramSwaraj: Strengthening Panchayat-Level Governance' },
      { title: 'PM-KISAN: Direct Benefit Transfer at Scale' },
      { title: 'Common Service Centres: Last-Mile Digital Access' },
      { title: 'Agri-Stack: Building the Farmer Registry' },
      { title: 'Tele-Medicine Reaching Remote Districts' },
      { title: 'Smart Village Pilot Programmes' },
    ],
  },
  {
    label: 'April 2025',
    cover: COVERS['apr-2025'],
    webpage: '/archive',
    pdf: `${NIC}`,
    theme: 'Foundations of Digital India',
    glance: [
      { title: 'Aadhaar-Enabled Service Delivery: A Decade of Impact' },
      { title: 'UPI & Digital Payments in Government Collections' },
      { title: 'National Knowledge Network: Connecting Institutions' },
      { title: 'eDistrict: Standardising State Service Portals' },
      { title: 'Open APIs for Interoperable Governance' },
      { title: 'Capacity Building for Digital Civil Services' },
    ],
  },
]

/* ─── ARTICLES BY SUB-CATEGORY (homepage "browse by category" rows) ─── */
const ARTICLE_CATEGORY_ROWS = [
  { param: 'states', key: 'nav.states_uts', layout: 'scroll' },
  { param: 'district', key: 'nav.district', layout: 'scroll' },
  { param: 'egov', key: 'nav.egov', layout: 'scroll' },
  { param: 'technology', key: 'nav.tech_update', layout: 'scroll' },
  { param: 'appscape', key: 'nav.appscape', layout: 'apps' },
  { param: 'infocus', key: 'nav.infocus', layout: 'scroll' },
  { param: 'accolades', key: 'nav.accolades', layout: 'scroll' },
]

/* Appscape — NIC mobile apps (April 2026 web edition). Portrait promo cards. */
const APPSCAPE_BASE = 'https://informatics.nic.in/files/websites/april-2026'
const APPSCAPE_APPS = [
  { name: 'mSainik', img: '/images/appscape/1.png', url: `${APPSCAPE_BASE}/msainik.php` },
  { name: 'ATHIDHI Kerala', img: '/images/appscape/2.png', url: `${APPSCAPE_BASE}/athidhi-kerala.php` },
  { name: 'School Safety App', img: '/images/appscape/3.png', url: `${APPSCAPE_BASE}/school-safety-app.php` },
  { name: 'PMMVY Soft', img: '/images/appscape/4.png', url: `${APPSCAPE_BASE}/pmmvy-soft.php` },
  { name: 'Rajasthan Social Pension', img: '/images/appscape/5.png', url: `${APPSCAPE_BASE}/rajasthan-social-pension.php` },
  { name: 'Thirukkoil', img: '/images/appscape/6.png', url: `${APPSCAPE_BASE}/thirukkoil.php` },
]

/* Group every magazine article under its sub-category param (computed once). */
const ARTICLES_BY_PARAM = Object.entries(articlesDB).reduce((acc, [id, a]) => {
  const p = getCategoryParam(a.category)
  ;(acc[p] = acc[p] || []).push({ id, ...a })
  return acc
}, {})

/* ─── HERO SLIDER COMPONENT ─── */
function HeroSlider() {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef(null)
  const touchX = useRef(null)

  const go = useCallback((idx) => {
    setCurrent((idx + SLIDES.length) % SLIDES.length)
  }, [])

  // Autoplay — restarts whenever `current` changes (manual nav resets the timer).
  useEffect(() => {
    intervalRef.current = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 6000)
    return () => clearInterval(intervalRef.current)
  }, [current])

  // Touch swipe: drag left → next, drag right → prev
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) < 40) return
    if (dx < 0) go(current + 1)
    else go(current - 1)
  }

  return (
    <section className="nic-slider-modern" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* All slides stay mounted and stacked — we crossfade between them so the
          image never reloads and the swap is smooth. */}
      <div className="nic-slider-stage">
        {SLIDES.map((slide, i) => {
          const active = i === current
          return (
            <div
              key={i}
              className={`nic-slider-inner ${active ? 'is-active' : ''}`}
              aria-hidden={!active}
              inert={!active ? true : undefined}
            >
              {/* Left Side: Content Column */}
              <div className="nic-slider-content-col">
                <Link to={`/news?cat=${getCategoryParam(slide.category)}`} className="nic-slider-cat-badge" style={{ textDecoration: 'none' }}>
                  {i < 4 ? `Article | ${slide.category}` : `NEWS | ${slide.category}`}
                </Link>
                <h2 className="nic-slider-main-title">
                  <Link to={`/article/${slide.id}`}>{renderSplitTitle(slide.title)}</Link>
                </h2>
                <p className="nic-slider-main-excerpt">{slide.excerpt}</p>

                <div className="nic-slider-action-row">
                  <Link to={`/article/${slide.id}`} className="nic-slider-cta-btn">
                    {t('home.read_article')}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="cta-arrow">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>

                  <div className="nic-slider-navigation">
                    <button className="nic-slider-nav-arrow" onClick={() => go(current - 1)} aria-label={t('home.prev')}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="15 18 9 12 15 6"/>
                      </svg>
                    </button>
                    <span className="nic-slider-fraction">
                      {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
                    </span>
                    <button className="nic-slider-nav-arrow" onClick={() => go(current + 1)} aria-label={t('home.next')}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Animated timer line indicator (only the active slide runs it) */}
                <div className="nic-slider-progress-track">
                  {active && <div key={current} className="nic-slider-progress-fill" style={{ animationDuration: '6s' }} />}
                </div>
              </div>

              {/* Right Side: Image Column */}
              <div className="nic-slider-image-col">
                <div className="nic-slider-img-container">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="nic-slider-img-element"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function renderSplitTitle(title) {
  let mainTitle = title
  let subTitle = ''
  let sep = ''
  if (title.includes(':')) {
    const idx = title.indexOf(':')
    mainTitle = title.substring(0, idx)
    subTitle = title.substring(idx + 1)
    sep = ':'
  } else if (title.includes(';')) {
    const idx = title.indexOf(';')
    mainTitle = title.substring(0, idx)
    subTitle = title.substring(idx + 1)
    sep = ';'
  }
  if (subTitle) {
    return (
      <>
        <span className="title-bold">{mainTitle}{sep}</span>
        <span className="title-regular">{subTitle}</span>
      </>
    )
  }
  return title
}

/* Meta line (date · read time) for category-row items. */
function CatMeta({ a }) {
  return (
    <span className="nic-catrow-meta">
      {formatLongDate(a.date) || 'April 2026'}{a.readTime ? ` · ${a.readTime}` : ''}
    </span>
  )
}

/* Standard image card — used by the scroll + grid category layouts. */
function CatCard({ a }) {
  return (
    <Link to={`/article/${a.id}`} className="nic-catrow-card">
      {a.image && (
        <div className="nic-catrow-img">
          <img src={a.image} alt={a.title} referrerPolicy="no-referrer" loading="lazy" />
        </div>
      )}
      <div className="nic-catrow-body">
        <h3 className="nic-catrow-card-title">{renderSplitTitle(a.title)}</h3>
        <CatMeta a={a} />
      </div>
    </Link>
  )
}

/* Renders a category's articles using the requested layout variant. */
function renderCatLayout(layout, items) {
  if (layout === 'grid') {
    return (
      <div className="nic-catrow-grid">
        {items.slice(0, 8).map(a => <CatCard key={a.id} a={a} />)}
      </div>
    )
  }

  if (layout === 'feature') {
    const lead = items[0]
    const rest = items.slice(1, 5)
    return (
      <div className="nic-catrow-feature">
        <Link to={`/article/${lead.id}`} className="nic-catrow-feature-main">
          {lead.image && (
            <div className="nic-catrow-feature-img">
              <img src={lead.image} alt={lead.title} referrerPolicy="no-referrer" loading="lazy" />
            </div>
          )}
          <div className="nic-catrow-feature-body">
            <h3 className="nic-catrow-feature-title">{renderSplitTitle(lead.title)}</h3>
            <CatMeta a={lead} />
          </div>
        </Link>
        <div className="nic-catrow-feature-list">
          {rest.map(a => (
            <Link key={a.id} to={`/article/${a.id}`} className="nic-catrow-feature-item">
              <h4 className="nic-catrow-feature-item-title">{renderSplitTitle(a.title)}</h4>
              <CatMeta a={a} />
            </Link>
          ))}
        </div>
      </div>
    )
  }

  if (layout === 'list') {
    return (
      <div className="nic-catrow-listview">
        {items.slice(0, 6).map(a => (
          <Link key={a.id} to={`/article/${a.id}`} className="nic-catrow-listitem">
            {a.image && (
              <div className="nic-catrow-listitem-thumb">
                <img src={a.image} alt={a.title} referrerPolicy="no-referrer" loading="lazy" />
              </div>
            )}
            <div className="nic-catrow-listitem-body">
              <h3 className="nic-catrow-listitem-title">{renderSplitTitle(a.title)}</h3>
              <CatMeta a={a} />
            </div>
          </Link>
        ))}
      </div>
    )
  }

  // default: horizontal scroll
  return (
    <div className="nic-catrow-scroll">
      {items.slice(0, 8).map(a => <CatCard key={a.id} a={a} />)}
    </div>
  )
}

/* ─── MAIN PAGE ─── */
export default function HomePage() {
  const { t } = useTranslation()
  const isMobile = useIsMobile()
  useScrollAnimation()

  // Temporarily hide the "Print Issues" cover-gallery section. Flip to true to restore.
  const SHOW_PRINT_ISSUES = false



  // Issue Content carousel: navigate across print issues with slide animation
  const [issueIdx, setIssueIdx] = useState(0)
  const [issueDir, setIssueDir] = useState(null) // 'left' | 'right'
  const goIssue = (idx, dir) => {
    setIssueDir(dir)
    setIssueIdx((idx + GLANCE_ISSUES.length) % GLANCE_ISSUES.length)
  }
  const issue = GLANCE_ISSUES[issueIdx]

  return (
    <>
      <h1 className="visually-hidden">Informatics — {t('home.site_tagline', 'e-Governance technology magazine from NIC')}</h1>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. News — Cinematic feature + editorial list */}
      <section className="nic-news-section">
        <div className="nic-section-inner">
          <div className="nic-section-hd">
            <h2>{t('home.news')}</h2>
            <Link to="/news" className="nic-view-all">
              {t('home.view_all')}
            </Link>
          </div>

          <div className="nic-news-feature-layout">
            {/* LEFT — full-bleed cinematic card */}
            {(() => {
              const item = NEWS_ITEMS[0]
              const data = articlesDB[item.id] || {}
              return (
                <Link to={`/article/${item.id}`} className="nic-news-featured scroll-animate">
                  <div className="nic-news-featured-img">
                    <img src={item.img} alt={item.title} referrerPolicy="no-referrer" loading="eager" />
                  </div>
                  <div className="nic-news-featured-body">
                    <CategoryRegionTag category={item.category} location={item.location} variant="filled" />
                    <h3 className="nic-news-featured-title">{renderSplitTitle(item.title)}</h3>
                    <div className="nic-news-featured-meta">
                      <span>{formatLongDate(data.date) || 'April 2026'}</span>
                      {data.readTime && <><span className="nic-news-meta-sep">·</span><span>{data.readTime}</span></>}
                    </div>
                  </div>
                </Link>
              )
            })()}

            {/* RIGHT — pure-typography editorial list */}
            <div className="nic-news-list scroll-animate">
              {NEWS_ITEMS.slice(1, 5).map((item) => {
                const data = articlesDB[item.id] || {}
                return (
                  <Link key={item.id} to={`/article/${item.id}`} className="nic-news-list-item">
                    <div className="nic-news-list-body">
                      <CategoryRegionTag category={item.category} location={item.location} variant="filled" />
                      <h4 className="nic-news-list-title">{renderSplitTitle(item.title)}</h4>
                      <span className="nic-news-list-meta">
                        {(formatLongDate(data.date) || 'April 2026')}{data.readTime ? ` · ${data.readTime}` : ''}
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Print Issues */}
      <section className="nic-print-section">
        <div className="nic-section-inner">
          <div className="nic-section-hd">
            <h2>{t('nav.print')}</h2>
            <Link to="/archive" className="nic-view-all">{t('home.view_all')}</Link>
          </div>
          <div className="nic-print-row">
            {PRINT_ISSUES.map((issue, i) => (
              <Link key={issue.label} to={issue.to} className="nic-print-card scroll-animate" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="nic-print-cover">
                  <img src={issue.cover} alt={issue.label} referrerPolicy="no-referrer" loading="lazy" />
                </div>
                <p className="nic-print-label">{issue.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Print Issues carousel + Issue Content */}
      {SHOW_PRINT_ISSUES && (
      <section className="nic-glance-section">
        <div className="nic-section-inner">
          <div className="nic-glance-carousel scroll-animate">
            {isMobile ? (
              <>
                {/* Mobile: circular cover gallery drives the selected issue */}
                <div className="nic-gallery-head">
                  <h2 key={issueIdx} className="nic-gallery-label">{issue.label}</h2>
                </div>

                <div className="nic-print-gallery">
                  <CircularGallery
                    items={GALLERY_ITEMS}
                    bend={0.3}
                    borderRadius={0.04}
                    scrollSpeed={2.2}
                    scrollEase={0.1}
                    itemW={1012}
                    itemH={1345}
                    padding={0.2}
                    loop={false}
                    minScale={0.72}
                    showLabel={false}
                    onActiveChange={setIssueIdx}
                  />
                </div>

                <div className="nic-ci-actions nic-gallery-actions">
                  <Link to={issue.webpage} className="nic-ci-btn">{t('home.webpage')}</Link>
                  <a href={issue.pdf} target="_blank" rel="noreferrer" className="nic-ci-btn outline">{t('home.download_pdf')}</a>
                </div>

                <div className="nic-glance-right nic-glance-fade">
                  <h2 className="nic-glance-title">{t('home.issue_glance')}</h2>
                  <ul className="nic-glance-list">
                    {issue.glance.map((item, gi) => {
                      const to = item.id ? `/article/${item.id}` : issue.webpage
                      return (
                        <li key={item.id || gi} className="nic-glance-item">
                          <Link to={to} className="nic-glance-link">
                            <span className="nic-glance-text">{renderSplitTitle(item.title)}</span>
                            <svg className="nic-glance-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </>
            ) : (
              <>
                {/* Desktop: cover + arrows carousel */}
                <div className="nic-glance-nav">
                  <h2 className="nic-glance-section-title">{t('home.print_issues', 'Print Issues')}</h2>
                  <div className="nic-glance-controls">
                    <button
                      type="button"
                      className="nic-slider-nav-arrow"
                      onClick={() => goIssue(issueIdx - 1, 'left')}
                      aria-label={t('home.prev', 'Previous issue')}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <span className="nic-glance-fraction">
                      {String(issueIdx + 1).padStart(2, '0')} / {String(GLANCE_ISSUES.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="nic-slider-nav-arrow"
                      onClick={() => goIssue(issueIdx + 1, 'right')}
                      aria-label={t('home.next', 'Next issue')}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div
                  key={issueIdx}
                  className={`nic-glance-layout ${issueDir ? 'nic-glance-anim-' + issueDir : ''}`}
                >
                  <div className="nic-current-issue">
                    <h2 className="nic-ci-title">{issue.label}</h2>
                    <Link to={issue.webpage} className="nic-ci-cover" aria-label={`Read the ${issue.label} edition`}>
                      <img src={issue.cover} alt={`${issue.label} issue cover`} referrerPolicy="no-referrer" loading="lazy" />
                    </Link>
                    <div className="nic-ci-actions">
                      <Link to={issue.webpage} className="nic-ci-btn">{t('home.webpage')}</Link>
                      <a href={issue.pdf} target="_blank" rel="noreferrer" className="nic-ci-btn outline">{t('home.download_pdf')}</a>
                    </div>
                  </div>

                  <div className="nic-glance-right">
                    <h2 className="nic-glance-title">{t('home.issue_glance')}</h2>
                    <ul className="nic-glance-list">
                      {issue.glance.map((item, gi) => {
                        const to = item.id ? `/article/${item.id}` : issue.webpage
                        return (
                          <li key={item.id || gi} className="nic-glance-item">
                            <Link to={to} className="nic-glance-link">
                              <span className="nic-glance-text">{renderSplitTitle(item.title)}</span>
                              <svg className="nic-glance-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      )}

      {/* 5. Browse by sub-category — stacked rows */}
      <section className="nic-catrows-section">
        <div className="nic-section-inner">
          <h2 className="nic-catrows-title">{t('home.articles', 'Articles')}</h2>
          {ARTICLE_CATEGORY_ROWS.map(row => {
            // Appscape — NIC mobile apps shown as portrait promo cards.
            if (row.param === 'appscape') {
              return (
                <div key="appscape" className="nic-catrow nic-catrow-layout-apps scroll-animate">
                  <div className="nic-catrow-head">
                    <h2 className="nic-catrow-heading">{t(row.key)}</h2>
                    <a href={`${APPSCAPE_BASE}/appscape-listing.php`} target="_blank" rel="noreferrer" className="nic-view-all">{t('home.view_all')}</a>
                  </div>
                  <div className="nic-catrow-scroll nic-app-scroll">
                    {APPSCAPE_APPS.map(app => (
                      <a key={app.name} href={app.url} target="_blank" rel="noreferrer" className="nic-app-card" aria-label={app.name}>
                        <img src={app.img} alt={app.name} loading="lazy" />
                      </a>
                    ))}
                  </div>
                </div>
              )
            }
            let items = ARTICLES_BY_PARAM[row.param] || []
            if (!items.length) return null
            if (row.param === 'states') {
              const delhi = items.find(item => item.id === 'ncr-of-delhi')
              const kerala = items.find(item => item.id === 'keralam-april-2026')
              const rest = items.filter(item => item.id !== 'ncr-of-delhi' && item.id !== 'keralam-april-2026')
              items = [
                ...(delhi ? [delhi] : []),
                ...(kerala ? [kerala] : []),
                ...rest
              ]
            }
            return (
              <div key={row.param} className={`nic-catrow nic-catrow-layout-${row.layout} scroll-animate`}>
                <div className="nic-catrow-head">
                  <h2 className="nic-catrow-heading">{t(row.key)}</h2>
                  <Link to={`/news?cat=${row.param}`} className="nic-view-all">{t('home.view_all')}</Link>
                </div>
                {renderCatLayout(row.layout, items)}
              </div>
            )
          })}
        </div>
      </section>

      {/* 6. Subscribe */}
      <section className="nic-subscribe-section scroll-animate">
        <div className="nic-subscribe-inner">
          <div className="nic-subscribe-text">
            <h2>{t('home.subscribe_title')}</h2>
            <p>{t('home.subscribe_desc')}</p>
          </div>
          <form className="nic-subscribe-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder={t('home.subscribe_placeholder')} className="nic-subscribe-input" />
            <button type="submit" className="nic-subscribe-btn">{t('home.subscribe_btn')}</button>
          </form>
        </div>
      </section>

    </>
  )
}

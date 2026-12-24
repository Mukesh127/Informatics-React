import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useIsMobile } from '../hooks/useIsMobile'
import { getArticle, articlesDB, getCategoryParam, getRegion, formatLongDate } from '../data/articles'
import { getAuthorSlug } from '../data/authors'
import CategoryRegionTag from '../components/CategoryRegionTag'
import SplitTitle from '../components/SplitTitle'
import NotFoundPage from './NotFoundPage'

// ── Share row: X, LinkedIn, WhatsApp, copy link (+ native share on phones) ──
function ShareButtons({ title }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const url = window.location.href
  const u = encodeURIComponent(url)
  const tx = encodeURIComponent(title)
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  const nativeShare = () => navigator.share({ title, url }).catch(() => {})

  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <div className="article-share-icons">
      {canNativeShare && (
        <button type="button" className="share-icon-btn share-native" onClick={nativeShare} aria-label={t('article.share', 'Share')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
        </button>
      )}
      <a className="share-icon-btn" href={`https://twitter.com/intent/tweet?url=${u}&text=${tx}`} {...ext} aria-label="Share on X">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" /></svg>
      </a>
      <a className="share-icon-btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} {...ext} aria-label="Share on LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
      </a>
      <a className="share-icon-btn" href={`https://wa.me/?text=${tx}%20${u}`} {...ext} aria-label="Share on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" /><path d="M9 9.2c0 3 2.6 5.8 5.8 5.8l1-1.4-1.8-.9-.8.8c-1-.4-2.3-1.7-2.7-2.7l.8-.8-.9-1.8z" fill="currentColor" strokeWidth="0.6" /></svg>
      </a>
      <button type="button" className={`share-icon-btn ${copied ? 'is-copied' : ''}`} onClick={copyLink} aria-label={copied ? t('article.link_copied', 'Link copied') : t('article.copy_link', 'Copy link')}>
        {copied ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
        )}
        <span className="share-copied-tip" role="status">{copied ? t('article.link_copied', 'Link copied') : ''}</span>
      </button>
    </div>
  )
}

// ── Full-screen viewer for article figures ──
function Lightbox({ image, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); if (e.key === 'Escape') onClose() } }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div className="article-lightbox" role="dialog" aria-modal="true" aria-label={image.caption} onClick={onClose}>
      <button ref={closeRef} type="button" className="article-lightbox-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <figure className="article-lightbox-figure" onClick={e => e.stopPropagation()}>
        <img src={image.src} alt={image.caption} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
  )
}

// ── "In this article" — section list with the current section highlighted ──
function TableOfContents({ sections }) {
  const { t } = useTranslation()
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      let current = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < 160) current = s.id
      }
      setActive(current)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [sections])

  const go = id => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    el.focus({ preventScroll: true })

    // Lazy images above the target can load mid-scroll and push it down.
    // When scrolling settles, snap to the heading if it drifted.
    const target = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    let tries = 0
    const settle = () => {
      if (Math.abs(el.getBoundingClientRect().top - target) > 4 && tries++ < 3) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
        setTimeout(settle, 150)
      }
    }
    if ('onscrollend' in window) window.addEventListener('scrollend', () => setTimeout(settle, 50), { once: true })
    else setTimeout(settle, 900)
  }

  return (
    <nav className="sidebar-widget article-toc" aria-label={t('article.in_this_article', 'In this article')}>
      <h3 className="sidebar-widget-title">{t('article.in_this_article', 'In this article')}</h3>
      <ol className="article-toc-list">
        {sections.map(s => (
          <li key={s.id}>
            <button
              type="button"
              className={`article-toc-link ${active === s.id ? 'is-active' : ''}`}
              aria-current={active === s.id ? 'location' : undefined}
              onClick={() => go(s.id)}
            >
              {s.title}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Testimonial({ t }) {
  return (
    <figure className="article-testimonials testimonial-card scroll-animate">
      <svg className="testimonial-open-quote" viewBox="0 0 32 24" width="36" height="27" fill="currentColor" aria-hidden="true">
        <path d="M0 24V14.4C0 6.6 4.3 1.6 12 0l1.5 3.2C9.4 4.5 7.3 7.1 7 10.5h6V24H0zm18.5 0V14.4C18.5 6.6 22.8 1.6 30.5 0L32 3.2c-4.1 1.3-6.2 3.9-6.5 7.3h6V24h-13z" />
      </svg>
      <blockquote className="testimonial-quote">{t.quote}</blockquote>
      <figcaption className="testimonial-author">
        {t.photo && (
          <img
            src={t.photo}
            alt=""
            className="testimonial-photo"
            onError={e => { e.currentTarget.style.display = 'none' }}
          />
        )}
        <span className="testimonial-author-info">
          <strong className="testimonial-name">{t.name}</strong>
          <span className="testimonial-designation">{t.designation}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function ArticlePage() {
  const { id } = useParams()
  const { t } = useTranslation()
  if (!articlesDB[id]) {
    return (
      <NotFoundPage
        title={t('notfound.article_title', 'Article not found')}
        message={t('notfound.article_desc', "This article isn't available. It may have been moved or the link may be wrong.")}
      />
    )
  }
  return <ArticleView key={id} id={id} />
}

function ArticleView({ id }) {
  useScrollAnimation()
  const { t } = useTranslation()
  const isMobile = useIsMobile(768)
  const article = getArticle(id)
  const hasInlineTestimonials = !!(article && article.body && article.body.includes('[TESTIMONIAL:'))

  // Body blocks, and the "###" section headings used by the table of contents
  const blocks = useMemo(() => (article.body ? article.body.split(/\r?\n\s*\r?\n/) : []), [article.body])
  const sections = useMemo(() => {
    const list = []
    blocks.forEach((b, i) => {
      const tr = b.trim()
      if (tr.startsWith('###') && !tr.startsWith('####')) {
        list.push({ id: `section-${list.length + 1}`, index: i, title: tr.replace(/^###\s*/, '') })
      }
    })
    return list
  }, [blocks])
  const sectionIdByIndex = useMemo(() => Object.fromEntries(sections.map(s => [s.index, s.id])), [sections])

  const [lightbox, setLightbox] = useState(null)
  const closeLightbox = useCallback(() => setLightbox(null), [])

  const authors = article.author
    ? article.author.split(/(?:\s+&\s+|\s+and\s+)/i).map(s => s.trim()).filter(Boolean)
    : ['Informatics Bureau']

  const roles = article.role
    ? article.role.split(/(?:\s+&\s+|\s+and\s+)/i).map(s => s.trim()).filter(Boolean)
    : []

  const authorCards = authors.map((auth, idx) => {
    const roleText = roles.length === authors.length
      ? roles[idx]
      : (article.role || 'Editorial Division, NIC')
    return {
      name: auth,
      role: roleText,
      initial: auth ? auth.charAt(0).toUpperCase() : 'I'
    }
  })

  // Mobile byline: "By <author>" with a toggle to reveal all authors.
  const [authorsOpen, setAuthorsOpen] = useState(false)
  const multipleAuthors = authors.length > 1
  const joinNames = list => list.map((a, i) => a + (i < list.length - 1 ? (i === list.length - 2 ? ' & ' : ', ') : '')).join('')

  // Also Read: closest matches first — same category, then same region, then the rest.
  const region = getRegion(article.location)
  const alsoRead = Object.entries(articlesDB)
    .filter(([k]) => k !== id)
    .map(([k, a], order) => ({
      k, a, order,
      score: (a.category === article.category ? 2 : 0) + (region && getRegion(a.location) === region ? 1 : 0),
    }))
    .sort((x, y) => y.score - x.score || x.order - y.order)
    .slice(0, 3)

  return (
    <div className="article-page-wrapper">
      <div className="article-detail-grid">
        {/* Main column */}
        <div className="article-main-col">
          {/* Breadcrumb */}
          <div className="breadcrumb">
            <Link to="/">Home</Link> &gt; <Link to="/news">Articles</Link> &gt; <Link to={`/news?cat=${getCategoryParam(article.category)}`}>{article.category}</Link>
          </div>

          {/* Category : Region tag (outline capsule) & Headline */}
          <CategoryRegionTag category={article.category} location={article.location} variant="outline" />
          <h1 className="article-headline"><SplitTitle text={article.title} /></h1>

          {/* Byline */}
          {isMobile ? (
            <div className="article-byline-mobile">
              {(article.date || article.readTime) && (
                <p className="byline-meta">
                  {article.date}{article.date && article.readTime ? ' · ' : ''}{article.readTime}
                </p>
              )}
              <p className="byline-by">
                <svg className="byline-by-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="byline-by-text">
                  By {multipleAuthors && !authorsOpen ? authors[0] : joinNames(authors)}
                </span>
                {multipleAuthors && (
                  <button
                    type="button"
                    className={`byline-authors-toggle ${authorsOpen ? 'open' : ''}`}
                    onClick={() => setAuthorsOpen(o => !o)}
                    aria-expanded={authorsOpen}
                    aria-label={authorsOpen ? 'Hide authors' : `Show all ${authors.length} authors`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                )}
              </p>
              <ShareButtons title={article.title} />
            </div>
          ) : (
            <div className="article-byline-row">
              <div className="article-byline-left">
                <div className="byline-authors">
                  {authors.map((auth, idx) => (
                    <span key={idx} className="byline-author-name">
                      {auth}
                      {idx < authors.length - 1 ? (idx === authors.length - 2 ? ' & ' : ', ') : ''}
                    </span>
                  ))}
                </div>
                {article.role && (
                  <>
                    <span className="article-byline-divider"></span>
                    <span className="author-location">{article.role}</span>
                  </>
                )}
                {article.date && (
                  <>
                    <span className="article-byline-divider"></span>
                    <span className="article-date">{article.date}</span>
                  </>
                )}
                {article.readTime && (
                  <>
                    <span className="article-byline-divider"></span>
                    <span className="read-time">{article.readTime}</span>
                  </>
                )}
              </div>

              <ShareButtons title={article.title} />
            </div>
          )}

          {/* Hero Image */}
          {article.image && (
            <div className="article-hero-image scroll-animate">
              <img src={article.image} alt={article.title} referrerPolicy="no-referrer" loading="eager" />
              <div className="article-image-caption">
                {article.caption || `${article.title} featured illustration.`}
              </div>
            </div>
          )}

          {/* Article Body */}
          <div className="article-body-content scroll-animate">
            {article.lead && (
              <div className="article-lead-block">
                <span className="article-lead-label">{t('article.in_brief', 'In brief')}</span>
                <p className="article-lead">{article.lead}</p>
              </div>
            )}

            {article.stats && (
              <section className="article-glance scroll-animate" aria-label={t('article.at_a_glance', 'At a glance')}>
                <span className="article-lead-label">{t('article.at_a_glance', 'At a glance')}</span>
                <div className="article-stats-grid">
                  {article.stats.map((stat, i) => (
                    <div key={i} className="article-stat-item">
                      <strong className="article-stat-value">{stat.value}</strong>
                      <span className="article-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {article.body
              ? blocks.map((para, i) => {
                  const trimmed = para.trim()
                  const testimonialMatch = trimmed.match(/^\[TESTIMONIAL:(\d+)\]$/)
                  if (testimonialMatch && article.testimonials) {
                    const idx = parseInt(testimonialMatch[1], 10)
                    const t = article.testimonials[idx]
                    if (t) return <Testimonial key={`t-${i}`} t={t} />

                  }

                  const imageMatch = trimmed.match(/^\[IMAGE:(.+?)\|(.+?)\]$/)
                  if (imageMatch) {
                    const filename = imageMatch[1]
                    const caption = imageMatch[2]
                    const imgUrl = `images/print/assets/img/articles/state/delhi/${filename}.png`
                    return (
                      <figure key={`img-${i}`} className="article-body-image scroll-animate">
                        <button
                          type="button"
                          className="article-body-image-btn"
                          onClick={() => setLightbox({ src: imgUrl, caption })}
                          aria-label={`${t('article.enlarge', 'Enlarge image')}: ${caption}`}
                        >
                          <img src={imgUrl} alt={caption} referrerPolicy="no-referrer" loading="lazy" />
                          <span className="article-body-image-zoom" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                          </span>
                        </button>
                        <figcaption className="article-body-image-caption">{caption}</figcaption>
                      </figure>
                    )
                  }

                  if (trimmed.startsWith('####')) {
                    return <h4 key={i} className="article-subheading">{trimmed.replace(/^####\s*/, '')}</h4>
                  } else if (trimmed.startsWith('###')) {
                    return <h3 key={i} id={sectionIdByIndex[i]} tabIndex={-1} className="article-heading">{trimmed.replace(/^###\s*/, '')}</h3>
                  } else if (trimmed.startsWith('##')) {
                    return <h2 key={i} className="article-major-heading">{trimmed.replace(/^##\s*/, '')}</h2>
                  }

                  // Bullet list: every line starts with "* " or "- "
                  const lines = trimmed.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
                  if (lines.length && lines.every(l => /^[*-]\s+/.test(l))) {
                    return (
                      <ul key={i} className="article-list">
                        {lines.map((l, j) => <li key={j}>{l.replace(/^[*-]\s+/, '').replace(/\s+,/g, ',')}</li>)}
                      </ul>
                    )
                  }
                  return <p key={i}>{para}</p>
                })
              : (
                <>
                  <p>The National Informatics Centre continues to drive India's digital transformation through innovative e-governance solutions that reach citizens at scale. This article explores the latest developments, policy implications, and technology infrastructure underpinning India's journey toward a truly digital government.</p>
                  <p>With over 50 years of experience in building and maintaining national digital infrastructure, NIC remains at the forefront of deploying citizen-centric platforms that are secure, inclusive, and accessible across India's diverse linguistic and geographic landscape.</p>
                  <p>The initiative brings together policy makers, technology architects, and domain experts to design systems that meet the highest standards of transparency, efficiency, and interoperability — ensuring that no citizen is left behind in the digital dividend.</p>
                </>
              )
            }

            {article.pullQuote && (
              <blockquote className="article-pull-quote">&ldquo;{article.pullQuote}&rdquo;</blockquote>
            )}

            {!hasInlineTestimonials && article.testimonials && article.testimonials.length > 0 && (
              <Testimonial t={article.testimonials[0]} />
            )}

            {article.tags && (
              <div className="article-tags-wrapper">
                <span className="article-tags-label">Tags:</span>
                <div className="article-tags-list">
                  {article.tags.map(tag => (
                    <Link key={tag} to={`/news?q=${encodeURIComponent(tag)}`} className="tag-pill">{tag}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="article-sidebar article-detail-sidebar">
          <div className="scroll-animate">

            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">
                {isMobile ? 'Author(s)' : (authors.length > 1 ? t('article.about_authors') : t('article.about_author'))}
              </h3>
              <div className="author-cards-list">
                {authorCards.map((card, idx) => {
                  const slug = getAuthorSlug(card.name)
                  return (
                    <Link key={idx} to={`/author/${slug}`} className="author-card-simple">
                      <div className="author-avatar-sm">{card.initial}</div>
                      <div className="author-card-info">
                        <strong className="author-card-name">{card.name}</strong>
                        <p className="author-card-role">{card.role}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {article.contact && (
              <div className="sidebar-widget">
                <h3 className="sidebar-widget-title">{t('article.contact_info', 'Contact Information')}</h3>
                <div className="sidebar-contact-card">
                  {article.contact.title && <h4 className="contact-title">{article.contact.title}</h4>}
                  {article.contact.organisation && <p className="contact-org">{article.contact.organisation}</p>}
                  {article.contact.address && <p className="contact-address">{article.contact.address}</p>}
                  <div className="contact-meta">
                    {article.contact.email && (
                      <a href={`mailto:${article.contact.email}`} className="contact-email">
                        <svg className="contact-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                        {article.contact.email}
                      </a>
                    )}
                    {article.contact.phone && (
                      <a href={`tel:${article.contact.phone}`} className="contact-phone">
                        <svg className="contact-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                        </svg>
                        {article.contact.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>

          {sections.length > 2 && <TableOfContents sections={sections} />}
        </aside>

      </div>

      {lightbox && <Lightbox image={lightbox} onClose={closeLightbox} />}

      {/* Also Read — outside grid so sticky sidebar can't overlap */}
      <div className="also-read-row">
        <section className="also-read-section scroll-animate">
          <div className="nic-section-hd">
            <h2>{t('article.also_read')}</h2>
            <Link to={`/news?cat=${getCategoryParam(article.category)}`} className="nic-view-all">{t('home.view_all')}</Link>
          </div>
          <div className="also-read-grid">
            {alsoRead.map(({ k, a }) => (
              <Link key={k} to={`/article/${k}`} className="also-read-item">
                {a.image && (
                  <div className="also-read-img">
                    <img src={a.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  </div>
                )}
                <span className="also-read-cat">{a.category}</span>
                <h3 className="also-read-title"><SplitTitle text={a.title} /></h3>
                <span className="also-read-meta">
                  {(formatLongDate(a.date) || 'April 2026')}{a.readTime ? ` · ${a.readTime}` : ''}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

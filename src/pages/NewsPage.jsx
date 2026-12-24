import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useIsMobile } from '../hooks/useIsMobile'
import { articlesDB, getRegion, formatLongDate } from '../data/articles'
import CategoryRegionTag from '../components/CategoryRegionTag'
import SplitTitle from '../components/SplitTitle'

const CATEGORY_KEYS = [
  { key: 'categories.all', value: '' },
  { key: 'categories.states', value: 'states' },
  { key: 'categories.district', value: 'district' },
  { key: 'categories.egov', value: 'egov' },
  { key: 'categories.technology', value: 'technology' },
  { key: 'categories.appscape', value: 'appscape' },
  { key: 'categories.infocus', value: 'infocus' },
  { key: 'categories.accolades', value: 'accolades' },
]

// The seven magazine "Articles" sub-categories, each mapped 1:1 to the
// category value stored on articles in articlesDB.
const CAT_MAP = {
  'states': ['STATE'],
  'district': ['DISTRICT'],
  'egov': ['E-GOV'],
  'technology': ['TECHNOLOGY'],
  'appscape': ['APPSCAPE'],
  'infocus': ['IN FOCUS'],
  'accolades': ['ACCOLADES'],
}

const TRENDING_TOPICS = ['AI', 'Cybersecurity', 'Cloud', 'Infrastructure', 'AgriTech', 'Healthcare', 'DPDP', 'API']

/* ── Search helpers ── */
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const toTokens = q => q.toLowerCase().split(/\s+/).filter(Boolean)

// Short terms (AI, API) must be whole words; longer ones may be the start of a word ("cyber" → cybersecurity).
const tokenPattern = tok => `(?<![\\p{L}\\p{N}])${escapeRe(tok)}${tok.length <= 3 ? '(?![\\p{L}\\p{N}])' : ''}`
const tokenRe = (tokens, flags = 'iu') => new RegExp(`(${tokens.map(tokenPattern).join('|')})`, flags)

// Article bodies carry light markup ([TESTIMONIAL:…], headings, emphasis) — strip it for matching/snippets.
const plainText = s => (s || '')
  .replace(/\[[A-Z_]+:[^\]]*\]/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/[#*_`]/g, '')
  .replace(/\s+/g, ' ')
  .trim()

// Where a match was found decides how much it counts.
const SEARCH_FIELDS = [
  [a => a.title, 10],
  [a => (a.tags || []).join(' '), 6],
  [a => `${a.category || ''} ${a.location || ''}`, 5],
  [a => a.author, 4],
  [a => `${a.excerpt || ''} ${a.lead || ''}`, 3],
  [a => plainText(a.body), 1],
]

/** Relevance score; 0 when any word of the query is missing from the article. */
function scoreArticle(article, tokens) {
  const fields = SEARCH_FIELDS.map(([get, weight]) => [get(article) || '', weight])
  let total = 0
  for (const tok of tokens) {
    const re = tokenRe([tok])
    let best = 0
    for (const [text, weight] of fields) if (weight > best && re.test(text)) best = weight
    if (!best) return 0
    total += best
  }
  return total
}

const dateValue = d => Date.parse(d) || Date.parse(`1 ${d}`) || 0

/** A short passage around the first place the query appears. */
function makeSnippet(article, tokens, length = 170) {
  const sources = [article.excerpt, article.lead, plainText(article.body)].filter(Boolean)
  for (const text of sources) {
    const at = text.search(tokenRe(tokens))
    if (at < 0) continue
    let start = Math.max(0, at - 60)
    if (start > 0) start = text.indexOf(' ', start) + 1 || start
    let end = Math.min(text.length, start + length)
    if (end < text.length) end = text.lastIndexOf(' ', end) > start ? text.lastIndexOf(' ', end) : end
    return `${start > 0 ? '… ' : ''}${text.slice(start, end)}${end < text.length ? ' …' : ''}`
  }
  const fallback = sources[0] || ''
  return fallback.length > length ? `${fallback.slice(0, fallback.lastIndexOf(' ', length))} …` : fallback
}

function Highlight({ text, tokens }) {
  if (!text || !tokens.length) return text || null
  const parts = text.split(tokenRe(tokens, 'giu'))
  return parts.map((part, i) => (i % 2 ? <mark key={i} className="search-hit">{part}</mark> : part))
}

function ResultRow({ article, tokens = [] }) {
  const snippet = makeSnippet(article, tokens)
  return (
    <article className="search-result">
      {article.image && (
        <Link to={`/article/${article.id}`} className="search-result-thumb" tabIndex={-1} aria-hidden="true">
          <img src={article.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
        </Link>
      )}
      <div className="search-result-body">
        {article.category && <CategoryRegionTag category={article.category} location={article.location} variant="filled" />}
        <h2 className="search-result-title">
          <Link to={`/article/${article.id}`}><Highlight text={article.title} tokens={tokens} /></Link>
        </h2>
        {snippet && <p className="search-result-snippet"><Highlight text={snippet} tokens={tokens} /></p>}
        <div className="search-result-meta">
          {article.author && <span className="search-result-author"><Highlight text={article.author} tokens={tokens} /></span>}
          <span>{formatLongDate(article.date) || 'April 2026'}</span>
          {article.readTime && <span>{article.readTime}</span>}
        </div>
      </div>
    </article>
  )
}

export default function NewsPage() {
  const { t } = useTranslation()
  useScrollAnimation()
  const isMobile = useIsMobile(768)

  const [searchParams, setSearchParams] = useSearchParams()
  const catParam = searchParams.get('cat') || ''
  const qParam = searchParams.get('q') || ''
  const regionParam = searchParams.get('region') || ''
  const [searchInput, setSearchInput] = useState(qParam)
  const [searchOpen, setSearchOpen] = useState(false)
  const [sort, setSort] = useState('relevance')
  const isSearch = !!qParam.trim()

  // Keep the field in step when the query changes from outside (navbar search, topic chips, back button).
  const [seenQ, setSeenQ] = useState(qParam)
  if (seenQ !== qParam) {
    setSeenQ(qParam)
    setSearchInput(qParam)
  }

  const tokens = useMemo(() => toTokens(qParam), [qParam])

  const inCategory = (a, cat) => {
    const catVal = cat.toLowerCase().trim()
    if (CAT_MAP[catVal]) {
      const allowed = CAT_MAP[catVal].map(s => s.toLowerCase())
      return allowed.some(c => a.category?.toLowerCase().includes(c))
    }
    return (
      a.category?.toLowerCase().includes(catVal) ||
      a.tags?.some(tag => tag.toLowerCase().replace(/\s+/g, '').includes(catVal)) ||
      a.title?.toLowerCase().includes(catVal)
    )
  }

  // Everything that matches the query + region, before the category filter (used for the category counts).
  const matched = useMemo(() => {
    let list = Object.entries(articlesDB).map(([id, a]) => ({ id, ...a }))

    if (regionParam) {
      const r = regionParam.toLowerCase().trim()
      list = list.filter(a => getRegion(a.location).toLowerCase() === r)
    }

    if (tokens.length) {
      list = list
        .map((a, order) => ({ ...a, order, score: scoreArticle(a, tokens) }))
        .filter(a => a.score > 0)
        .sort((x, y) => (sort === 'newest'
          ? dateValue(y.date) - dateValue(x.date) || y.score - x.score
          : y.score - x.score || x.order - y.order))
    }

    return list
  }, [tokens, regionParam, sort])

  const articles = useMemo(
    () => (catParam ? matched.filter(a => inCategory(a, catParam)) : matched),
    [matched, catParam]
  )

  // Categories that actually contain matches, with how many.
  const facets = useMemo(
    () => CATEGORY_KEYS
      .filter(c => c.value)
      .map(c => ({ ...c, count: matched.filter(a => inCategory(a, c.value)).length }))
      .filter(c => c.count > 0 || c.value === catParam),
    [matched, catParam]
  )

  const latest = useMemo(
    () => Object.entries(articlesDB).map(([id, a]) => ({ id, ...a })).slice(0, 3),
    []
  )

  function handleSearch(e) {
    e.preventDefault()
    const params = {}
    if (catParam) params.cat = catParam
    if (regionParam) params.region = regionParam
    if (searchInput.trim()) params.q = searchInput.trim()
    setSearchParams(params)
  }

  function clearSearch() {
    const params = {}
    if (catParam) params.cat = catParam
    if (regionParam) params.region = regionParam
    setSearchInput('')
    setSearchParams(params)
  }

  function setCategory(val) {
    const params = {}
    if (val) params.cat = val
    if (regionParam) params.region = regionParam
    if (qParam) params.q = qParam
    setSearchParams(params)
  }

  const getCategoryTitle = () => {
    if (!catParam) return t('nav.news')
    const keyMatch = CATEGORY_KEYS.find(k => k.value === catParam)
    if (keyMatch) return t(keyMatch.key)

    switch (catParam.toLowerCase()) {
      case 'guest':
        return t('categories.guest', 'Guest Column')
      case 'lead':
        return t('categories.lead', 'Lead Story')
      case 'special':
        return t('categories.special', 'Special Feature')
      case 'spotlight':
        return t('categories.spotlight', 'Spotlight')
      case 'views':
        return t('categories.views', 'Views')
      default:
        return catParam.charAt(0).toUpperCase() + catParam.slice(1)
    }
  }

  return (
    <div className="news-page">
      {isSearch ? (
        <div className="search-head">
          <h1 className="visually-hidden">{t('news.search_title', 'Search results')}</h1>
          <form onSubmit={handleSearch} className="search-head-form" role="search">
            <svg className="search-head-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              className="search-head-input"
              aria-label={t('news.search_widget', 'Search articles')}
              placeholder={t('news.search_placeholder')}
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              enterKeyHint="search"
            />
            <button type="button" className="search-head-clear" onClick={clearSearch} aria-label={t('news.clear_search', 'Clear search')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
            <button type="submit" className="search-head-submit">{t('nav.search_btn', 'Search')}</button>
          </form>

          {articles.length > 0 && (
          <div className="search-head-bar">
            <p className="search-count" role="status">
              <strong>
                {articles.length === 1
                  ? t('news.result_one', '1 article')
                  : t('news.result_many', '{{count}} articles', { count: articles.length })}
              </strong>
              {' '}{t('news.result_for', 'for')} “{qParam}”
            </p>
            {articles.length > 1 && (
              <div className="search-sort" role="group" aria-label={t('news.sort_label', 'Sort results')}>
                <button type="button" className={sort === 'relevance' ? 'active' : ''} aria-pressed={sort === 'relevance'} onClick={() => setSort('relevance')}>
                  {t('news.sort_relevance', 'Most relevant')}
                </button>
                <button type="button" className={sort === 'newest' ? 'active' : ''} aria-pressed={sort === 'newest'} onClick={() => setSort('newest')}>
                  {t('news.sort_newest', 'Newest')}
                </button>
              </div>
            )}
          </div>
          )}

          {facets.length > 0 && (
            <div className="search-facets" role="group" aria-label={t('news.categories_widget')}>
              <button type="button" className={`search-facet ${!catParam ? 'active' : ''}`} aria-pressed={!catParam} onClick={() => setCategory('')}>
                {t('categories.all')} <span className="search-facet-count">{matched.length}</span>
              </button>
              {facets.map(f => (
                <button key={f.value} type="button" className={`search-facet ${catParam === f.value ? 'active' : ''}`} aria-pressed={catParam === f.value} onClick={() => setCategory(f.value)}>
                  {t(f.key)} <span className="search-facet-count">{f.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="news-page-header scroll-animate">
          <div className="news-page-title-row">
            <h1>{getCategoryTitle()}</h1>
            {isMobile && (
              <button
                type="button"
                className="news-title-search-btn"
                aria-label={searchOpen ? 'Close search' : t('nav.search_btn', 'Search')}
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen(o => !o)}
              >
                {searchOpen ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                )}
              </button>
            )}
          </div>
          {!isMobile && <p>{t('news.page_desc')}</p>}
          {isMobile && searchOpen && (
            <form onSubmit={handleSearch} className="news-title-search-form">
              <input
                type="text"
                autoFocus
                placeholder={t('news.search_placeholder')}
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                className="news-title-search-input"
              />
            </form>
          )}
        </div>
      )}

      <div className="news-grid-container">
        {/* Articles Column */}
        <div className="news-articles-column">
          {regionParam && (
            <div className="news-search-info">
              {t('news.showing_results')} <strong>{regionParam}</strong>
              <button className="clear-search" onClick={() => {
                const p = {}; if (catParam) p.cat = catParam; if (qParam) p.q = qParam; setSearchParams(p)
              }}>
                {t('news.clear')}
              </button>
            </div>
          )}

          {isSearch ? (
            articles.length === 0 ? (
              <div className="search-empty">
                <h2>{t('news.no_match', 'No articles match')} “{qParam}”</h2>
                <p>
                  {catParam && matched.length > 0
                    ? t('news.no_match_in_cat', 'Nothing in this category. There are matches in other categories.')
                    : t('news.no_match_hint', 'Check the spelling, or try a shorter or more general word.')}
                </p>
                {catParam && matched.length > 0 && (
                  <button type="button" className="btn-solid search-empty-btn" onClick={() => setCategory('')}>
                    {t('news.search_all_cats', 'Search all categories')}
                  </button>
                )}

                <h3 className="search-empty-label">{t('news.trending')}</h3>
                <div className="news-sidebar-tags">
                  {TRENDING_TOPICS.map(tag => (
                    <button key={tag} className="news-tag-pill" onClick={() => setSearchParams({ q: tag })}>#{tag}</button>
                  ))}
                </div>

                <h3 className="search-empty-label">{t('news.latest_articles', 'Latest articles')}</h3>
                <div className="search-results">
                  {latest.map(article => <ResultRow key={article.id} article={article} />)}
                </div>
              </div>
            ) : (
              <div className="search-results">
                {articles.map(article => <ResultRow key={article.id} article={article} tokens={tokens} />)}
              </div>
            )
          ) : articles.length === 0 ? (
            <div className="news-empty">
              <h3>{t('news.no_articles')}</h3>
              <p>{t('news.no_articles_desc')}</p>
              <button className="news-empty-btn" onClick={() => setSearchParams({})}>{t('news.clear_filters')}</button>
            </div>
          ) : (
            <>
              {/* Featured Highlight Card - desktop only, when no filter is active */}
              {!isMobile && !catParam && !qParam && !regionParam && articles[0] && (
                <div className="news-featured-highlight scroll-animate">
                  <Link to={`/article/${articles[0].id}`} className="featured-highlight-card">
                    {articles[0].image && (
                      <div className="featured-highlight-img">
                        <img src={articles[0].image} alt={articles[0].title} loading="eager" />
                      </div>
                    )}
                    <div className="featured-highlight-body">
                      <CategoryRegionTag category={articles[0].category} location={articles[0].location} variant="filled" />
                      <h2><SplitTitle text={articles[0].title} /></h2>
                      {articles[0].excerpt && <p>{articles[0].excerpt}</p>}
                      <div className="news-list-meta">
                        {articles[0].author && <span className="meta-author">{articles[0].author}</span>}
                        {articles[0].date && <span className="meta-date">{articles[0].date}</span>}
                        {articles[0].readTime && <span className="meta-read-time">{articles[0].readTime}</span>}
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {/* Subsidiary Articles Grid */}
              <div className="news-grid-list">
                {((!isMobile && !catParam && !qParam && !regionParam) ? articles.slice(1) : articles).map((article, i) => (
                  <article key={article.id} className="news-grid-card scroll-animate" style={{ animationDelay: `${i * 0.05}s` }}>
                    {article.image && (
                      <Link to={`/article/${article.id}`} className="news-grid-img-link">
                        <div className="news-grid-img">
                          <img src={article.image} alt={article.title} loading="lazy" />
                        </div>
                      </Link>
                    )}
                    <div className="news-grid-body">
                      {article.category && (
                        <CategoryRegionTag category={article.category} location={article.location} variant="filled" />
                      )}
                      <h2>
                        <Link to={`/article/${article.id}`}><SplitTitle text={article.title} /></Link>
                      </h2>
                      <div className="news-grid-footer">
                        <div className="news-list-meta">
                          <svg className="meta-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <span>{formatLongDate(article.date) || 'April 2026'}</span>
                          {article.readTime && (
                            <>
                              <span className="nic-news-meta-dot">·</span>
                              <svg className="meta-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                              </svg>
                              <span>{article.readTime}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sidebar Column */}
        <aside className="news-sidebar-column">
          <div className="news-sticky-sidebar">

            {/* Search + Categories — desktop only (mobile uses the header search icon);
                while searching, the results header carries both */}
            {!isMobile && !isSearch && (
              <div className="news-sidebar-widget">
                <h3 className="news-sidebar-widget-title">{t('news.search_widget')}</h3>
                <form onSubmit={handleSearch} className="news-sidebar-search-form">
                  <input
                    type="text"
                    placeholder={t('news.search_placeholder')}
                    value={searchInput}
                    onChange={e => setSearchInput(e.target.value)}
                    className="news-sidebar-search-input"
                  />
                  <button type="submit" className="news-sidebar-search-btn" aria-label="Search">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                    </svg>
                  </button>
                </form>
              </div>
            )}

            {!isMobile && !isSearch && (
              <div className="news-sidebar-widget">
                <h3 className="news-sidebar-widget-title">{t('news.categories_widget')}</h3>
                <div className="news-sidebar-categories">
                  {CATEGORY_KEYS.map(cat => (
                    <button
                      key={cat.value}
                      className={`news-category-list-item ${catParam === cat.value ? 'active' : ''}`}
                      onClick={() => setCategory(cat.value)}
                    >
                      <span>{t(cat.key)}</span>
                      <span className="news-category-indicator"></span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Tags Cloud (the empty search state shows these itself) */}
            {!(isSearch && articles.length === 0) && (
            <div className="news-sidebar-widget">
              <h3 className="news-sidebar-widget-title">{t('news.trending')}</h3>
              <div className="news-sidebar-tags">
                {TRENDING_TOPICS.map(tag => (
                  <button
                    key={tag}
                    className={`news-tag-pill ${qParam.toLowerCase() === tag.toLowerCase() ? 'active' : ''}`}
                    onClick={() => setSearchParams({ q: tag })}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
            )}

            {/* Current Issue Widget */}
            <div className="news-sidebar-widget news-sidebar-promo">
              <span className="promo-tag">{t('news.print_edition')}</span>
              <h4>{t('news.flipbook_pdf')}</h4>
              <p>{t('news.flipbook_desc')}</p>
              <Link to="/archive" className="btn-solid news-sidebar-promo-btn">
                {t('news.browse_archive')}
              </Link>
            </div>

          </div>
        </aside>
      </div>
    </div>
  )
}

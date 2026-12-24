import { Link, useParams, useNavigate } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { authorsDB } from '../data/authors'
import { articlesDB, getCategoryParam } from '../data/articles'
import SplitTitle from '../components/SplitTitle'

export default function AuthorPage() {
  useScrollAnimation()
  const { slug } = useParams()
  const navigate = useNavigate()
  const author = authorsDB[slug]

  if (!author) {
    return (
      <div className="author-not-found">
        <div className="author-not-found-inner">
          <h1>Author not found</h1>
          <p>The author profile you're looking for doesn't exist.</p>
          <Link to="/" className="btn-solid">Go Home</Link>
        </div>
      </div>
    )
  }

  const authorArticles = author.articles
    .map(id => ({ id, ...articlesDB[id] }))
    .filter(a => a.title)

  return (
    <div className="author-page">

      {/* ── Hero ── */}
      <div className="author-hero">
        <div className="author-hero-inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link> &gt; <span>Authors</span>
          </div>

          <div className="author-profile-row">
            {/* Photo */}
            <div className="author-photo-wrap">
              {author.photo ? (
                <img
                  src={author.photo}
                  alt={author.name}
                  className="author-photo"
                  onError={e => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div className="author-photo-fallback" style={{ display: author.photo ? 'none' : 'flex' }}>
                {author.name.charAt(0)}
              </div>
            </div>

            {/* Info */}
            <div className="author-info">
              <h1 className="author-name">{author.name}</h1>
              <p className="author-designation">{author.designation}</p>
            </div>
          </div>

          {(author.location || author.email) && (
            <div className="author-meta-row">
              {author.location && (
                <span className="author-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {author.location}
                </span>
              )}
              {author.email && (
                <a href={`mailto:${author.email}`} className="author-meta-item author-email-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  {author.email}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="author-content-grid">

        {/* Main column */}
        <div className="author-main">

          {/* Bio */}
          {author.bio && (
            <section className="author-section scroll-animate">
              <h2 className="author-section-title">About</h2>
              <p className="author-bio">{author.bio}</p>
            </section>
          )}

          {/* Articles */}
          {authorArticles.length > 0 && (
            <section className="author-section scroll-animate">
              <h2 className="author-section-title">
                Published Articles
                <span className="author-section-count">{authorArticles.length}</span>
              </h2>
              <div className="nic-mv-list">
                {authorArticles.map(article => (
                  <Link
                    key={article.id}
                    to={`/article/${article.id}`}
                    className="nic-mv-item"
                  >
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        onError={e => { e.currentTarget.style.display = 'none' }}
                      />
                    ) : null}
                    <div className="nic-mv-body">
                      <button
                        className="nic-mv-cat"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          navigate(`/news?cat=${getCategoryParam(article.category)}`)
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        {article.category}
                      </button>
                      <h4><SplitTitle text={article.title} /></h4>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

/** Shown for unknown addresses and for article links that don't match an article. */
export default function NotFoundPage({ title, message }) {
  const { t } = useTranslation()
  return (
    <div className="issue-not-found">
      <div className="issue-not-found-inner">
        <h1>{title || t('notfound.title', 'Page not found')}</h1>
        <p>{message || t('notfound.desc', "The page you're looking for doesn't exist or has moved.")}</p>
        <div className="not-found-actions">
          <Link to="/" className="btn-solid">{t('notfound.home', 'Go to homepage')}</Link>
          <Link to="/news" className="btn-outline">{t('notfound.news', 'Browse news')}</Link>
        </div>
      </div>
    </div>
  )
}

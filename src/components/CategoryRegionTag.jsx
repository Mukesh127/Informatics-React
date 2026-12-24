import { useNavigate } from 'react-router-dom'
import { getCategoryParam, getRegion } from '../data/articles'

/**
 * A two-part tag: "CATEGORY : REGION".
 * Each half is an independent button — category → /news filtered by category,
 * region → /news filtered by region (all articles from that region).
 *
 * variant="filled"  → solid colour chip (used on cards)
 * variant="outline" → outlined capsule (used on the article detail page)
 *
 * Safe to nest inside a parent <Link>: clicks stop propagation so the card
 * link doesn't also fire.
 */
export default function CategoryRegionTag({ category, location, variant = 'filled', className = '' }) {
  const navigate = useNavigate()
  const cat = category || 'News'
  const catParam = getCategoryParam(cat)
  const region = getRegion(location)

  const go = (e, url) => {
    e.preventDefault()
    e.stopPropagation()
    navigate(url)
  }

  return (
    <span className={`cr-tag cr-tag-${variant} cr-cat-${catParam} ${className}`}>
      <button
        type="button"
        className="cr-tag-part cr-tag-cat"
        onClick={e => go(e, `/news?cat=${catParam}`)}
      >
        {cat}
      </button>
      {region && (
        <>
          <span className="cr-tag-sep" aria-hidden="true">:</span>
          <button
            type="button"
            className="cr-tag-part cr-tag-region"
            onClick={e => go(e, `/news?region=${encodeURIComponent(region)}`)}
          >
            {region}
          </button>
        </>
      )}
    </span>
  )
}

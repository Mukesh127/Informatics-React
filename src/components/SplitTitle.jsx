/**
 * Renders a title with a consistent split style used across the whole portal:
 * the part up to and including the first ":" (or ";") is bold, the rest is
 * regular weight. Titles without a separator render unchanged.
 *
 * Usage: <SplitTitle text={article.title} />
 */
export default function SplitTitle({ text }) {
  if (!text) return null

  let idx = text.indexOf(':')
  if (idx === -1) idx = text.indexOf(';')
  if (idx === -1) return text

  const sep = text[idx]
  const main = text.slice(0, idx)
  const rest = text.slice(idx + 1)

  return (
    <>
      <span className="title-bold">{main}{sep}</span>
      <span className="title-regular">{rest}</span>
    </>
  )
}

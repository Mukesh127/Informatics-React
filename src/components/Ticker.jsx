import { useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const TICKER_ITEMS = [
  'NIC Odisha wins 6th Digital Transformation Summit 2026 award — Jan 2026',
  'MedLEaPR: 34 lakh+ medico-legal reports in 26 states, 60,000+ doctors onboarded',
  'India becomes 4th country to achieve Smallpox eradication certification via Digital Health',
  'NIC launches DigiLocker 2.0 with enhanced API ecosystem for 230+ issuers',
  'e-Courts Phase III: 18,735 courts digitised across India — Ministry of Law',
  'PM-WANI: 1.25 lakh+ public Wi-Fi access points activated across rural India',
  'UMANG app crosses 18 crore downloads; 1,600+ government services on one platform',
  'GIS-based soil health mapping now live in 15 states via NIC AgriStack project',
  'Informatics Jan 2026 issue: AI in e-Governance — special feature now available online',
]

const NORMAL_SPEED = 12 // px per second

export default function Ticker() {
  const { t } = useTranslation()
  const trackRef = useRef(null)
  // use a ref so the RAF callback always reads the latest values without re-subscribing
  const stateRef = useRef({ pos: 0, speed: NORMAL_SPEED, hovered: false, lastTime: null })

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    let rafId

    function tick(time) {
      const s = stateRef.current

      if (s.lastTime === null) s.lastTime = time
      const delta = Math.min((time - s.lastTime) / 1000, 0.05) // seconds; cap to avoid jump after tab focus
      s.lastTime = time

      const targetSpeed = s.hovered ? 0 : NORMAL_SPEED
      // Lerp: factor 0.07 → ~200ms smooth deceleration/acceleration
      s.speed += (targetSpeed - s.speed) * 0.07

      s.pos += s.speed * delta

      // Loop seamlessly — track is duplicated so half = one full set
      const half = el.scrollWidth / 2
      if (half > 0 && s.pos >= half) s.pos -= half

      el.style.transform = `translateX(${-s.pos}px)`
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      className="ticker-wrap"
      onMouseEnter={() => { stateRef.current.hovered = true }}
      onMouseLeave={() => { stateRef.current.hovered = false }}
    >
      <div className="ticker-label">{t('ticker.label')}</div>
      <div className="ticker-viewport">
        <div ref={trackRef} className="ticker-track">
          {repeated.map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
              <span className="ticker-sep" aria-hidden="true">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

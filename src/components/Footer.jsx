import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// Set at build time in vite.config.js (YYYY-MM-DD)
const BUILD_DATE = import.meta.env.VITE_BUILD_DATE || new Date().toISOString().slice(0, 10)
const formatBuildDate = iso =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo-link" aria-label={t('nav.aria_home')}>
            <img src="logo-white.png" alt="Informatics Online Logo" className="footer-logo-img" />
          </Link>
          <p className="footer-tagline">{t('footer.tagline')}</p>
          <div className="footer-social">
            <a href="https://twitter.com/NICMeity" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/national-informatics-centre" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://www.youtube.com/@NICIndia" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">{t('footer.topics')}</h4>
          <ul className="footer-links">
            <li><Link to="/news?cat=egov">{t('footer.egovernance')}</Link></li>
            <li><Link to="/news?cat=technology">{t('footer.technology')}</Link></li>
            <li><Link to="/news?q=digital%20india">{t('footer.digital_india')}</Link></li>
            <li><Link to="/news?q=policy">{t('footer.policy')}</Link></li>
            <li><Link to="/news?q=cybersecurity">{t('footer.cybersecurity')}</Link></li>
            <li><Link to="/news?q=AI">{t('footer.aiml')}</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">{t('footer.magazine')}</h4>
          <ul className="footer-links">
            <li><Link to="/issue/april-2026">{t('footer.current_issue')}</Link></li>
            <li><Link to="/archive">{t('footer.archive')}</Link></li>
            <li><a href="https://informaticsweb.nic.in" target="_blank" rel="noreferrer">{t('footer.subscribe')}</a></li>
            <li><Link to="/write-for-us">{t('footer.write_for_us')}</Link></li>
            <li><Link to="/editorial">{t('footer.editorial_board')}</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">{t('footer.nic_resources')}</h4>
          <ul className="footer-links">
            <li><a href="https://nic.in" target="_blank" rel="noreferrer">{t('footer.nic_official')}</a></li>
            <li><a href="https://digitalindia.gov.in" target="_blank" rel="noreferrer">{t('footer.digital_india')}</a></li>
            <li><a href="https://meity.gov.in" target="_blank" rel="noreferrer">{t('footer.meity')}</a></li>
            <li><a href="https://uxdt.nic.in" target="_blank" rel="noreferrer">{t('footer.ux_toolkit')}</a></li>
            <li><a href="https://digilocker.gov.in" target="_blank" rel="noreferrer">{t('footer.digilocker')}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-bottom-text">
            <p>{t('footer.copyright')}</p>
            <p className="footer-updated">
              {t('footer.last_updated', 'Last updated on')}{' '}
              <time dateTime={BUILD_DATE}>{formatBuildDate(BUILD_DATE)}</time>
              {' · '}
              <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer">{t('footer.national_portal', 'National Portal of India')}</a>
            </p>
          </div>
          <nav className="footer-bottom-links" aria-label={t('footer.policies', 'Website policies')}>
            <Link to="/privacy-policy">{t('footer.privacy')}</Link>
            <Link to="/terms-and-conditions">{t('footer.terms')}</Link>
            <Link to="/copyright-policy">{t('footer.copyright_policy', 'Copyright Policy')}</Link>
            <Link to="/hyperlinking-policy">{t('footer.hyperlinking', 'Hyperlinking Policy')}</Link>
            <Link to="/accessibility-statement">{t('footer.accessibility')}</Link>
            <Link to="/contact">{t('footer.contact', 'Contact & Feedback')}</Link>
            <Link to="/sitemap">{t('footer.sitemap')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

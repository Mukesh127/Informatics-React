import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'हि', name: 'हिन्दी' },
  { code: 'ta', label: 'த', name: 'தமிழ்' },
  { code: 'te', label: 'తె', name: 'తెలుగు' },
  { code: 'bn', label: 'বা', name: 'বাংলা' },
  { code: 'mr', label: 'म', name: 'मराठी' },
  { code: 'gu', label: 'ગુ', name: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕ', name: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മ', name: 'മലയാളം' },
]

export default function AccessibilityBar({
  open,
  onClose,
  fontSize,
  onFontSizeChange,
  highContrast,
  onContrastToggle
}) {
  const { t, i18n } = useTranslation()
  const panelRef = useRef(null)

  // Close on outside click (the trigger lives in the navbar — class .a11y-trigger)
  useEffect(() => {
    if (!open) return
    function handleClick(e) {
      if (!e.target.closest('#a11y-panel') && !e.target.closest('.a11y-trigger')) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open, onClose])

  // Close on Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && open) onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  return (
    <>
      {/* Skip link — keyboard-only, always in DOM */}
      <a href="#main-content" className="nic-skip-link">
        {t('skip_to_main')}
      </a>

      {/* Panel (trigger is in the navbar) */}
      {open && (
        <div
          id="a11y-panel"
          ref={panelRef}
          className="a11y-panel"
          role="dialog"
          aria-label={t('a11y.label')}
        >
          {/* Header */}
          <div className="a11y-panel-header">
            <span className="a11y-panel-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none"/>
                <path d="M8 11h8"/>
                <path d="M12 11v4"/>
                <path d="M9.5 19l2.5-4 2.5 4"/>
              </svg>
              {t('a11y.label')}
            </span>
            <button
              className="a11y-panel-close"
              onClick={onClose}
              aria-label="Close"
            >×</button>
          </div>

          {/* Text Size */}
          <div className="a11y-section">
            <span className="a11y-section-label">{t('a11y.text_size')}</span>
            <div className="a11y-btn-row">
              <button
                className={`nic-a11y-btn ${fontSize === 'fs-small' ? 'active' : ''}`}
                onClick={() => onFontSizeChange('fs-small')}
                title={t('a11y.font_decrease')}
              >A-</button>
              <button
                className={`nic-a11y-btn ${fontSize === 'fs-normal' ? 'active' : ''}`}
                onClick={() => onFontSizeChange('fs-normal')}
                title={t('a11y.font_normal')}
              >A</button>
              <button
                className={`nic-a11y-btn ${fontSize === 'fs-large' ? 'active' : ''}`}
                onClick={() => onFontSizeChange('fs-large')}
                title={t('a11y.font_increase')}
              >A+</button>
            </div>
          </div>

          {/* Contrast */}
          <div className="a11y-section">
            <span className="a11y-section-label">{t('a11y.contrast')}</span>
            <div className="a11y-btn-row">
              <button
                className={`nic-a11y-btn ${!highContrast ? 'active' : ''}`}
                onClick={() => onContrastToggle(false)}
                title={t('a11y.standard')}
              >{t('a11y.standard')}</button>
              <button
                className={`nic-a11y-btn contrast-mode-btn ${highContrast ? 'active' : ''}`}
                onClick={() => onContrastToggle(true)}
                title={t('a11y.high_contrast')}
              >{t('a11y.high_contrast')}</button>
            </div>
          </div>

          {/* Language */}
          <div className="a11y-section">
            <span className="a11y-section-label">{t('a11y.language')}</span>
            <div className="a11y-lang-grid">
              {LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  className={`nic-a11y-btn a11y-lang-btn ${i18n.language === lang.code ? 'active' : ''}`}
                  onClick={() => i18n.changeLanguage(lang.code)}
                  title={lang.name}
                  aria-label={lang.name}
                >
                  <span className="a11y-lang-code">{lang.label}</span>
                  <span className="a11y-lang-name">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

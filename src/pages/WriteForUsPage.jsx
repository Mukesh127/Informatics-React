import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import ParticleField from '../components/ParticleField'

/* Simple self-contained arithmetic captcha — no external service, works offline. */
function makeCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1
  const b = Math.floor(Math.random() * 9) + 1
  return { a, b, answer: a + b }
}

export default function WriteForUsPage() {
  useScrollAnimation()
  const { t } = useTranslation()

  const [form, setForm] = useState({ name: '', email: '', message: '', captcha: '' })
  const [captcha, setCaptcha] = useState(makeCaptcha)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const refreshCaptcha = useCallback(() => {
    setCaptcha(makeCaptcha())
    setForm(f => ({ ...f, captcha: '' }))
  }, [])

  const update = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(err => ({ ...err, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t('write.err_name', 'Please enter your name.')
    if (!form.email.trim()) next.email = t('write.err_email', 'Please enter your email address.')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = t('write.err_email_invalid', 'Please enter a valid email address.')
    if (!form.message.trim()) next.message = t('write.err_message', 'Please enter your message.')
    if (form.captcha.trim() === '') next.captcha = t('write.err_captcha', 'Please solve the captcha.')
    else if (Number(form.captcha.trim()) !== captcha.answer)
      next.captcha = t('write.err_captcha_wrong', 'Incorrect answer, please try again.')
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      if (next.captcha) refreshCaptcha()
      return
    }
    // No backend yet — acknowledge locally. Wire to an API/email service when available.
    setSubmitted(true)
  }

  const resetForm = () => {
    setForm({ name: '', email: '', message: '', captcha: '' })
    setErrors({})
    setSubmitted(false)
    refreshCaptcha()
  }

  return (
    <div className="write-page">
      <ParticleField />
      <div className="write-layout">
        <div className="write-content">
          <div className="write-header scroll-animate">
            <h1>{t('write.title', 'Write for Us')}</h1>
            <p>{t('write.desc', 'Have a suggestion, an idea, or feedback about Informatics? We would love to hear from you — write us a message and our team will get back to you.')}</p>
          </div>

          <div className="write-form-wrap scroll-animate">
        {submitted ? (
          <div className="write-success" role="status" aria-live="polite">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <h2>{t('write.success_title', 'Thank you!')}</h2>
            <p>{t('write.success_desc', 'Your message has been received. Our team will get back to you soon.')}</p>
            <button type="button" className="write-submit-btn" onClick={resetForm}>
              {t('write.another', 'Send another')}
            </button>
          </div>
        ) : (
          <form className="write-form" onSubmit={handleSubmit} noValidate>
            <h2 className="write-form-title">{t('write.form_title', 'Send us a Message')}</h2>

            <div className="write-field">
              <label htmlFor="wf-name">{t('write.name', 'Name')}</label>
              <input
                id="wf-name"
                type="text"
                value={form.name}
                onChange={update('name')}
                autoComplete="name"
                aria-invalid={!!errors.name}
                placeholder={t('write.name_ph', 'Your full name')}
              />
              {errors.name && <span className="write-error">{errors.name}</span>}
            </div>

            <div className="write-field">
              <label htmlFor="wf-email">{t('write.email', 'Email')}</label>
              <input
                id="wf-email"
                type="email"
                value={form.email}
                onChange={update('email')}
                autoComplete="email"
                aria-invalid={!!errors.email}
                placeholder={t('write.email_ph', 'you@example.com')}
              />
              {errors.email && <span className="write-error">{errors.email}</span>}
            </div>

            <div className="write-field">
              <label htmlFor="wf-message">{t('write.message', 'Message')}</label>
              <textarea
                id="wf-message"
                rows="6"
                value={form.message}
                onChange={update('message')}
                aria-invalid={!!errors.message}
                placeholder={t('write.message_ph', 'Share your suggestion, idea, or feedback…')}
              />
              {errors.message && <span className="write-error">{errors.message}</span>}
            </div>

            <div className="write-field">
              <label htmlFor="wf-captcha">{t('write.captcha', 'Security check')}</label>
              <div className="write-captcha">
                <span className="write-captcha-q" aria-hidden="true">{captcha.a} + {captcha.b} =</span>
                <input
                  id="wf-captcha"
                  type="text"
                  inputMode="numeric"
                  value={form.captcha}
                  onChange={update('captcha')}
                  aria-invalid={!!errors.captcha}
                  aria-label={t('write.captcha_aria', `What is ${captcha.a} plus ${captcha.b}?`)}
                  placeholder="?"
                  className="write-captcha-input"
                />
                <button type="button" className="write-captcha-refresh" onClick={refreshCaptcha} aria-label={t('write.captcha_refresh', 'Get a new question')}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="23 4 23 10 17 10" />
                    <polyline points="1 20 1 14 7 14" />
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                  </svg>
                </button>
              </div>
              {errors.captcha && <span className="write-error">{errors.captcha}</span>}
            </div>

            <button type="submit" className="write-submit-btn">
              {t('write.submit', 'Submit')}
            </button>
          </form>
          )}
          </div>
        </div>
      </div>
    </div>
  )
}

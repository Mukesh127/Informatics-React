import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

/* Listed in order of seniority — the page renders it top to bottom in this order.
   kind: 'lead' = single person with portrait, 'group' = panel of members,
   'support' = compact credit line. */
const EDITORIAL_BOARD = [
  {
    id: 'patron',
    kind: 'lead',
    roleKey: 'editorial.patron',
    defaultRole: 'Patron',
    members: [{
      name: 'Priyank Bharti',
      img: '/images/editorial/priyank-bharti-cut.png',
      blurbKey: 'editorial.patron_title',
      blurb: 'Director General, National Informatics Centre',
    }]
  },
  {
    id: 'advisory',
    kind: 'group',
    roleKey: 'editorial.advisory_panel',
    defaultRole: 'Advisory Panel',
    members: [
      { name: 'V. T. V. Ramana', img: '/images/editorial/vtv-ramana.jpg' },
      { name: 'C.J. Antony', img: '/images/editorial/cj-antony.jpg' },
      { name: 'Dr. Rajesh Kumar Pathak', img: '/images/editorial/rajesh-kumar-pathak.jpg' },
      { name: 'G. Mayil Muthu Kumaran', img: '/images/editorial/mayil-muthu-kumaran.jpg' },
      { name: 'Anjali Dhingra', img: '/images/editorial/anjali-dhingra.jpg' }
    ]
  },
  {
    id: 'eic',
    kind: 'lead',
    roleKey: 'editorial.editor_in_chief',
    defaultRole: 'Editor-in-Chief',
    members: [{
      name: 'Mohan Das Viswam',
      img: '/images/editorial/mohan-das-viswam-cut.png',
      blurbKey: 'editorial.editor_in_chief_blurb',
      blurb: 'Leads the magazine’s editorial vision and direction.',
    }]
  },
  {
    id: 'zonal',
    kind: 'group',
    roleKey: 'editorial.zonal_editors',
    defaultRole: 'Zonal Editors',
    members: [
      { name: 'Amit Agarwal' },
      { name: 'Vinod Kumar Garg' },
      { name: 'Lal Bahadur Singh' },
      { name: 'Swarup Dutta' },
      { name: 'Avinash V. Pedgaonkar' },
      { name: 'Joyce R. Amirtharaj' }
    ]
  },
  {
    id: 'web',
    kind: 'support',
    roleKey: 'editorial.web_updates',
    defaultRole: 'Web Updates',
    members: [{ name: 'Hemendra Kumar Saini' }]
  },
  {
    id: 'print',
    kind: 'support',
    roleKey: 'editorial.print_circ',
    defaultRole: 'Print, Circulation & Dispatch',
    members: [{ name: 'UxDT Division', team: true }]
  }
]

const roleById = id => EDITORIAL_BOARD.find(r => r.id === id)

const CORRESPONDENTS = [
  { state: 'Andaman & Nicobar', people: [{ name: 'Sendil Kumar', email: 'smc-and@nic.in' }] },
  { state: 'Andhra Pradesh', people: [{ name: 'Vinay Sowpati', email: 'vinay.sowpati@nic.in' }] },
  { state: 'Arunachal Pradesh', people: [{ name: 'Debashish Nath', email: 'debasish.nath@nic.in' }] },
  { state: 'Assam', people: [{ name: 'Maitreyee Sarma', email: 'maitreyee.sarma@nic.in' }] },
  { state: 'Bihar', people: [{ name: 'Syed Mumtaz Husain', email: 'smc-bih@nic.in' }] },
  { state: 'Chandigarh', people: [{ name: 'Pratibha Singh', email: 'smc-chdut@nic.in' }] },
  { state: 'Chhattisgarh', people: [{ name: 'Satyesh Kumar Sharma', email: 'satyesh@nic.in' }] },
  { state: 'Dadra & Nagar Haveli and Daman & Diu', people: [{ name: 'Utpal N Mehta', email: 'utpal.mehta@nic.in' }] },
  { state: 'Delhi', people: [
      { name: 'Nittal Srinivas', email: 'nsrini@nic.in' },
      { name: 'Archana Sharma (NIC HQ)', email: 'archana.v@nic.in' }
    ]
  },
  { state: 'Goa', people: [{ name: 'Archana Nagvekar', email: 'archana.nagvekar@nic.in' }] },
  { state: 'Gujarat', people: [{ name: 'Amit Dinkerbhai Shah', email: 'amit.shah@nic.in' }] },
  { state: 'Haryana', people: [{ name: 'Rahul Jain', email: 'rahul.jain@nic.in' }] },
  { state: 'Himachal Pradesh', people: [
      { name: 'Ajay Singh Chahal', email: 'ajay.chahal@nic.in' },
      { name: 'Vinod Kumar Garg', email: 'vinod.garg@nic.in' },
      { name: 'Sandeep Sood', email: 'sood.sandeep@nic.in' }
    ]
  },
  { state: 'Jammu & Kashmir', people: [{ name: 'Anil Kumar Sharma', email: 'smc.jk@nic.in' }] },
  { state: 'Jharkhand', people: [{ name: 'Rajiv Kumar Sinha', email: 'smc-jhr@nic.in' }] },
  { state: 'Karnataka', people: [{ name: 'B P Srinivasan', email: 'b.p.srinivasan@nic.in' }] },
  { state: 'Kerala', people: [
      { name: 'Susy M', email: 'susy.m@nic.in' },
      { name: 'Indusekhar M.S.', email: 'indusekhar@nic.in' }
    ]
  },
  { state: 'Ladakh', people: [{ name: 'Punchok Paldan', email: 'smc-ladakh@nic.in' }] },
  { state: 'Lakshadweep', people: [{ name: 'Shahina Beegum K.K.', email: 'smc-ld@nic.in' }] },
  { state: 'Madhya Pradesh', people: [{ name: 'Sushma Mishra', email: 'mishra.sushma@nic.in' }] },
  { state: 'Maharashtra', people: [{ name: 'Sunita Ramkrishna Navare', email: 'navare.sr@nic.in' }] },
  { state: 'Manipur', people: [{ name: 'Nirish Wahengbam', email: 'smc-man@nic.in' }] },
  { state: 'Meghalaya', people: [{ name: 'Candida B.M. Booth Shadap', email: 'candida.shadap@nic.in' }] },
  { state: 'Mizoram', people: [{ name: 'Lalruatmawia Zadeng', email: 'lr.zadeng@nic.in' }] },
  { state: 'Nagaland', people: [
      { name: 'T. Y. Sangtam', email: 'tysangtam@nic.in' },
      { name: 'Novotsono Natso', email: 'novotsono.natso@nic.in' }
    ]
  },
  { state: 'Odisha', people: [{ name: 'Jayanta Kumar Mishra', email: 'smc-ori@nic.in' }] },
  { state: 'Puducherry', people: [{ name: 'N.S. Kumaran', email: 'ns.kumaran@nic.in' }] },
  { state: 'Punjab', people: [
      { name: 'Vikram Jeet Grover', email: 'grover.vikram@nic.in' },
      { name: 'Sarbjeet Singh', email: 'singh.sarbjeet@nic.in' },
      { name: 'Parminder Kaur', email: 'parminder.kaur@nic.in' }
    ]
  },
  { state: 'Rajasthan', people: [{ name: 'Amit Agarwal', email: 'amit.agarwal@nic.in' }] },
  { state: 'Sikkim', people: [{ name: 'Dr. Laxmi Prasad Sharma', email: 'lp.sharma@nic.in' }] },
  { state: 'Tamil Nadu', people: [{ name: 'Beena C', email: 'beena.tn@nic.in' }] },
  { state: 'Telangana', people: [{ name: 'Raynil John', email: 'officer.mc-ts@nic.in' }] },
  { state: 'Tripura', people: [
      { name: 'Chayan Kanti Dhar', email: 'chayan@nic.in' },
      { name: 'Chaitali Bhattacharjee', email: 'chaitali.b@nic.in' }
    ]
  },
  { state: 'Uttarakhand', people: [{ name: 'Chanchal Goyal', email: 'chanchal.garg@nic.in' }] },
  { state: 'Uttar Pradesh', people: [{ name: 'Anshu Rohatgi', email: 'anshu.rohatgi@nic.in' }] },
  { state: 'West Bengal', people: [{ name: 'Manas Kumar Bhattacharya', email: 'manas.bhattacharya@nic.in' }] }
]


/* Placeholder portrait (head-and-shoulders silhouette) until a real photo is supplied. */
function PersonPlaceholder({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 64 64" width="100%" height="100%" focusable="false">
        <circle cx="32" cy="25" r="11" fill="currentColor" />
        <path d="M10 64c0-13 9.8-21 22-21s22 8 22 21z" fill="currentColor" />
      </svg>
    </span>
  )
}

/* Portrait: the real photo when there is one, otherwise the placeholder. */
function Portrait({ img, className }) {
  const [ok, setOk] = useState(Boolean(img))
  if (img && ok) {
    return <img className={className} src={img} alt="" loading="lazy" onError={() => setOk(false)} />
  }
  return <PersonPlaceholder className={`${className} is-empty`} />
}

function MailIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  )
}

/* One masthead tier: role name, then its people. `size` steps down with seniority. */
function Tier({ role, size, t }) {
  return (
    <section className={`mh-tier mh-tier--${size}`} aria-labelledby={`mh-${role.id}`}>
      <h3 id={`mh-${role.id}`} className="mh-role">{t(role.roleKey, role.defaultRole)}</h3>
      <ul className="mh-people">
        {role.members.map(m => (
          <li key={m.name} className="mh-person">
            <Portrait img={m.img} className="mh-face" />
            <span className="mh-name">{m.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function EditorialPage() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')

  const patron = roleById('patron')
  const patronPerson = patron.members[0]
  const credits = EDITORIAL_BOARD.filter(r => r.kind === 'support')

  // Filter, then group states by first letter for the index.
  const groups = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    const list = !q ? CORRESPONDENTS : CORRESPONDENTS
      .map(item => {
        if (item.state.toLowerCase().includes(q)) return item
        const people = item.people.filter(p =>
          p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
        return people.length ? { ...item, people } : null
      })
      .filter(Boolean)
    const map = new Map()
    for (const item of list) {
      const letter = item.state[0].toUpperCase()
      if (!map.has(letter)) map.set(letter, [])
      map.get(letter).push(item)
    }
    return [...map.entries()]
  }, [searchQuery])

  return (
    <div className="mh-page">
      {/* Hero — the Patron opens the page */}
      <header className="mh-hero">
        <div className="mh-hero-inner">
          <div className="mh-hero-text">
            <h1 className="mh-title">{t('nav.editorial', 'Editorial Team')}</h1>
            <p className="mh-lede">{t('editorial.hero_desc', 'The editors, advisors, and state correspondents who bring India’s flagship e-Governance magazine together, issue after issue.')}</p>
          </div>
          <figure className="mh-patron">
            <Portrait img={patronPerson.img} className="mh-patron-photo" />
            <figcaption className="mh-patron-caption">
              <span className="mh-patron-role">{t(patron.roleKey, patron.defaultRole)}</span>
              <span className="mh-patron-name">{patronPerson.name}</span>
              <span className="mh-patron-title">{t(patronPerson.blurbKey, patronPerson.blurb)}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="mh-container">
        {/* Masthead — one axis, rank steps down the page */}
        <section className="mh-masthead" aria-labelledby="mh-board-title">
          <h2 id="mh-board-title" className="visually-hidden">{t('editorial.board_title', 'Editorial Board')}</h2>
          <Tier role={roleById('advisory')} size="lg" t={t} />
          <Tier role={roleById('eic')} size="md" t={t} />
          <Tier role={roleById('zonal')} size="sm" t={t} />
          <dl className="mh-credits">
            {credits.map(role => (
              <div key={role.id} className="mh-credit">
                <dt>{t(role.roleKey, role.defaultRole)}</dt>
                <dd>{role.members.map(m => m.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Correspondents — A–Z index */}
        <section className="mh-index" aria-labelledby="mh-corr-title">
          <div className="mh-index-head">
            <div>
              <h2 id="mh-corr-title" className="mh-index-title">{t('editorial.correspondents', 'Informatics Correspondents')}</h2>
              <p className="mh-index-desc">{t('editorial.corr_desc', 'Have an e-Governance story from your state? Write to its correspondent.')}</p>
            </div>
            <div className="edt-search mh-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="edt-search-icon" aria-hidden="true">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="search"
                placeholder={t('editorial.search_placeholder', 'Search by state, name or email…')}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="edt-search-input"
                aria-label={t('editorial.search_placeholder', 'Search by state, name or email…')}
                aria-controls="mh-index-list"
              />
              {searchQuery && (
                <button type="button" className="edt-search-clear" onClick={() => setSearchQuery('')} aria-label={t('editorial.clear_search', 'Clear search')}>×</button>
              )}
            </div>
          </div>

          <div id="mh-index-list" aria-live="polite">
            {groups.length === 0 ? (
              <p className="mh-empty">
                {t('editorial.no_results_hint', 'No state or correspondent matches “{{q}}”. Check the spelling, or search by state name.', { q: searchQuery.trim() })}
              </p>
            ) : (
              <div className="mh-index-cols">
                {groups.map(([letter, states]) => (
                  <div key={letter} className="mh-letter">
                    <span className="mh-letter-mark" aria-hidden="true">{letter}</span>
                    <ul className="mh-states">
                      {states.map(item => (
                        <li key={item.state} className="mh-state">
                          <h3 className="mh-state-name">{item.state}</h3>
                          <ul className="mh-corrs">
                            {item.people.map(p => (
                              <li key={p.email} className="mh-corr">
                                <span className="mh-corr-name">{p.name}</span>
                                <a className="mh-corr-email" href={`mailto:${p.email}`}><MailIcon /><span>{p.email}</span></a>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

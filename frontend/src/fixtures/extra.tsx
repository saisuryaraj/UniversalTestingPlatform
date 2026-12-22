import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { publicUrl } from '../publicUrl'

function Result({ ok, children }: { ok?: boolean; children: ReactNode }) {
  return (
    <p id="result" className={ok === undefined ? 'result' : ok ? 'result ok' : 'result bad'} data-testid="result">
      {children}
    </p>
  )
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function toIso(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`
}

function formatDate(iso: string, format: 'us' | 'eu') {
  const [year, month, day] = iso.split('-')
  return format === 'us' ? `${month}/${day}/${year}` : `${day}/${month}/${year}`
}

function parseTypedDate(raw: string, format: 'us' | 'eu') {
  const match = raw.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!match) return ''
  const first = Number(match[1])
  const second = Number(match[2])
  const year = Number(match[3])
  const month = format === 'us' ? first : second
  const day = format === 'us' ? second : first
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return ''
  return toIso(year, month, day)
}

function CalendarField({
  id,
  label,
  format,
  value,
  onChange,
}: {
  id: string
  label: string
  format: 'us' | 'eu'
  value: string
  onChange: (iso: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState(value ? formatDate(value, format) : '')
  const seed = value ? new Date(`${value}T00:00:00`) : new Date()
  const [cursor, setCursor] = useState(() => new Date(seed.getFullYear(), seed.getMonth(), 1))
  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  useEffect(() => {
    setTyped(value ? formatDate(value, format) : '')
  }, [value, format])

  return (
    <div className="calendar-field">
      <label>
        {label}
        <input
          id={id}
          value={typed}
          placeholder={format === 'us' ? 'mm/dd/yyyy' : 'dd/mm/yyyy'}
          onChange={(e) => {
            setTyped(e.target.value)
            onChange(parseTypedDate(e.target.value, format))
          }}
          onFocus={() => setOpen(true)}
        />
      </label>
      <button type="button" className="btn" id={`${id}-open`} onClick={() => setOpen((v) => !v)}>
        Open calendar
      </button>
      {open ? (
        <div className="calendar" id={`${id}-calendar`} role="dialog" aria-label={`${label} calendar`}>
          <div className="row">
            <button
              type="button"
              className="btn"
              onClick={() => setCursor(new Date(year, month - 1, 1))}
            >
              Prev month
            </button>
            <strong id={`${id}-month`}>
              {cursor.toLocaleString('en', { month: 'long' })} {year}
            </strong>
            <button
              type="button"
              className="btn"
              onClick={() => setCursor(new Date(year, month + 1, 1))}
            >
              Next month
            </button>
          </div>
          <div className="calendar-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span key={d} className="muted">
                {d}
              </span>
            ))}
            {Array.from({ length: firstWeekday }, (_, i) => (
              <span key={`pad-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1
              const iso = toIso(year, month + 1, day)
              return (
                <button
                  key={iso}
                  type="button"
                  className={iso === value ? 'btn primary' : 'btn'}
                  aria-label={iso}
                  onClick={() => {
                    onChange(iso)
                    setOpen(false)
                  }}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function DatesFixture() {
  const [us, setUs] = useState('')
  const [eu, setEu] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const inverted = Boolean(start && end && end < start)
  return (
    <div id="fixture" className="fixture">
      <CalendarField id="date-us" label="Date (mm/dd/yyyy)" format="us" value={us} onChange={setUs} />
      <p id="date-us-out">{us ? `US: ${formatDate(us, 'us')}` : 'US: none'}</p>
      <CalendarField id="date-eu" label="Date (dd/mm/yyyy)" format="eu" value={eu} onChange={setEu} />
      <p id="date-eu-out">{eu ? `EU: ${formatDate(eu, 'eu')}` : 'EU: none'}</p>
      <CalendarField id="date-start" label="Start date" format="us" value={start} onChange={setStart} />
      <CalendarField id="date-end" label="End date" format="us" value={end} onChange={setEnd} />
      {inverted ? <Result ok={false}>End date must be on or after start date.</Result> : null}
      {start && end && !inverted ? (
        <Result ok>{`Range ${formatDate(start, 'us')} → ${formatDate(end, 'us')}`}</Result>
      ) : null}
    </div>
  )
}

export function RangesFixture() {
  const [volume, setVolume] = useState(40)
  const [low, setLow] = useState(75)
  const [high, setHigh] = useState(300)
  return (
    <div id="fixture" className="fixture">
      <label>
        Volume
        <input
          id="volume"
          type="range"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </label>
      <p id="volume-out">Volume: {volume}</p>
      <label>
        Low price
        <input
          id="price-low"
          type="range"
          min={0}
          max={500}
          value={low}
          onChange={(e) => setLow(Math.min(Number(e.target.value), high))}
        />
      </label>
      <label>
        High price
        <input
          id="price-high"
          type="range"
          min={0}
          max={500}
          value={high}
          onChange={(e) => setHigh(Math.max(Number(e.target.value), low))}
        />
      </label>
      <p id="price-range">
        Price range: ${low} - ${high}
      </p>
    </div>
  )
}

export function MouseFixture() {
  const [log, setLog] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [choice, setChoice] = useState('')
  const [field1, setField1] = useState('Hello World!')
  const [field2, setField2] = useState('')
  const push = (item: string) => setLog((l) => [...l, item])
  return (
    <div id="fixture" className="fixture">
      <button
        type="button"
        id="mouse-target"
        className="btn primary"
        onClick={() => push('click')}
        onDoubleClick={() => push('dblclick')}
        onContextMenu={(e) => {
          e.preventDefault()
          push('contextmenu')
        }}
        onMouseEnter={() => push('mouseenter')}
      >
        Mouse target
      </button>
      <ul id="mouse-log">
        {log.map((item, i) => (
          <li key={`${item}-${i}`}>{item}</li>
        ))}
      </ul>
      <div
        className="hover-wrap"
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      >
        <button type="button" className="btn" id="hover-menu">
          Point me
        </button>
        {menuOpen && (
          <div className="hover-menu" id="hover-menu-list">
            <button type="button" onClick={() => setChoice('Mobiles')}>
              Mobiles
            </button>
            <button type="button" onClick={() => setChoice('Laptops')}>
              Laptops
            </button>
          </div>
        )}
      </div>
      {choice ? <Result ok>Chose {choice}</Result> : null}
      <label>
        Field 1
        <input id="field1" value={field1} onChange={(e) => setField1(e.target.value)} />
      </label>
      <label>
        Field 2
        <input id="field2" value={field2} onChange={(e) => setField2(e.target.value)} />
      </label>
      <button type="button" className="btn" id="copy-text" onDoubleClick={() => setField2(field1)}>
        Copy text
      </button>
    </div>
  )
}

export function WindowsFixture() {
  const [panel, setPanel] = useState(false)
  const [note, setNote] = useState('')
  return (
    <div id="fixture" className="fixture">
      <button type="button" className="btn" id="open-panel" onClick={() => setPanel(true)}>
        Open panel
      </button>
      {panel && (
        <div className="banner ok" id="secondary-panel">
          Secondary panel
          <button
            type="button"
            className="btn"
            onClick={() => {
              setPanel(false)
              setNote('Returned from panel')
            }}
          >
            Return
          </button>
        </div>
      )}
      <button
        type="button"
        className="btn primary"
        id="new-tab"
        onClick={() => window.open(publicUrl('/helper.html'), '_blank')}
      >
        New tab
      </button>
      <button
        type="button"
        className="btn"
        id="popup-window"
        onClick={() => window.open(publicUrl('/helper.html'), 'utp-popup', 'width=420,height=280')}
      >
        Popup window
      </button>
      {note ? <Result ok>{note}</Result> : null}
    </div>
  )
}

export function HiddenFixture() {
  const [showInput, setShowInput] = useState(false)
  const [showCheck, setShowCheck] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [status, setStatus] = useState('Idle')
  const [ajax, setAjax] = useState('')
  return (
    <div id="fixture" className="fixture">
      <label>
        Input box 1
        <input id="input-1" />
      </label>
      {showInput && (
        <label>
          Input box 2
          <input id="input-2" />
        </label>
      )}
      <label>
        <input id="check-1" type="checkbox" /> Checkbox 1
      </label>
      {showCheck && (
        <label>
          <input id="check-2" type="checkbox" /> Checkbox 2
        </label>
      )}
      <div className="row">
        <button type="button" className="btn" id="toggle-input-2" onClick={() => setShowInput((v) => !v)}>
          Toggle input box 2
        </button>
        <button type="button" className="btn" id="toggle-check-2" onClick={() => setShowCheck((v) => !v)}>
          Toggle checkbox 2
        </button>
      </div>
      <label>
        <input id="enable-action" type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
        Enable action
      </label>
      <button type="button" className="btn primary" id="hidden-action" disabled={!enabled} hidden={!enabled}>
        Revealed action
      </button>
      <button
        type="button"
        className="btn"
        id="load-ajax"
        onClick={() => {
          setStatus('Loading')
          setAjax('')
          window.setTimeout(() => {
            setAjax('Delayed content is ready.')
            setStatus('Ready')
          }, 1200)
        }}
      >
        Load delayed content
      </button>
      <p id="ajax-status">Status: {status}</p>
      {ajax ? <Result ok>{ajax}</Result> : null}
    </div>
  )
}

export function UploadsFixture() {
  const [single, setSingle] = useState('')
  const [many, setMany] = useState<string[]>([])
  const [error, setError] = useState('')
  return (
    <div id="fixture" className="fixture">
      <label>
        Single file
        <input
          id="single-file"
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (!file) return
            if (!file.name.toLowerCase().endsWith('.txt')) {
              setError('Only .txt files are accepted')
              setSingle('')
              return
            }
            setError('')
            setSingle(file.name)
          }}
        />
      </label>
      <label>
        Multiple files
        <input
          id="multi-file"
          type="file"
          multiple
          onChange={(e) => setMany([...Array.from(e.target.files ?? [])].map((f) => f.name))}
        />
      </label>
      {single ? <p id="single-name">Uploaded: {single}</p> : null}
      {many.length ? <p id="multi-names">Files: {many.join(', ')}</p> : null}
      {error ? <Result ok={false}>{error}</Result> : null}
    </div>
  )
}

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function DownloadsFixture() {
  const [text, setText] = useState('Practice download')
  const pdf = `%PDF-1.1
1 0 obj<<>>endobj
2 0 obj<< /Length 44 >>stream
BT /F1 12 Tf 72 720 Td (${text.replace(/[()]/g, '')}) Tj ET
endstream
endobj
3 0 obj<< /Type /Page /Parent 4 0 R /Contents 2 0 R >>endobj
4 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj
5 0 obj<< /Type /Catalog /Pages 4 0 R >>endobj
trailer<< /Root 5 0 R >>
%%EOF`
  return (
    <div id="fixture" className="fixture">
      <button
        type="button"
        className="btn primary"
        id="download-csv"
        onClick={() => downloadBlob('sample.csv', new Blob(['id,name\n1,Ada\n'], { type: 'text/csv' }))}
      >
        Download CSV
      </button>
      <label>
        Enter text
        <textarea id="download-text" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="row">
        <button
          type="button"
          className="btn"
          id="download-txt"
          onClick={() => downloadBlob('note.txt', new Blob([text], { type: 'text/plain' }))}
        >
          Download text file
        </button>
        <button
          type="button"
          className="btn"
          id="download-pdf"
          onClick={() => downloadBlob('note.pdf', new Blob([pdf], { type: 'application/pdf' }))}
        >
          Download PDF file
        </button>
      </div>
    </div>
  )
}

export function HttpChecksFixture() {
  return (
    <div id="fixture" className="fixture">
      <div className="row">
        <img id="healthy-image" alt="Healthy" width={48} height={48} src={publicUrl('/favicon.svg')} data-status="ok" />
        <img id="broken-image" alt="Broken" width={48} height={48} src={publicUrl('/does-not-exist.png')} data-status="broken" />
      </div>
      <p>
        <a id="healthy-link" href={publicUrl('/helper.html')}>
          Healthy helper page
        </a>
      </p>
      <p>
        <a id="broken-link" href={publicUrl('/practice/status/404')}>
          Missing page (404)
        </a>
      </p>
      <p>
        <a id="status-500" href={publicUrl('/practice/status/500')}>
          Server error (500)
        </a>
      </p>
      {[400, 401, 403, 408, 502, 503].map((code) => (
        <p key={code}>
          <a id={`status-${code}`} href={publicUrl(`/practice/status/${code}`)}>
            Status {code}
          </a>
        </p>
      ))}
    </div>
  )
}

export function DataEntryFixture() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    gender: '',
    country: 'India',
  })
  const animals = ['Cat', 'Deer', 'Dog', 'Fox', 'Lion', 'Zebra']
  const [picked, setPicked] = useState<string[]>([])
  const [colors, setColors] = useState<string[]>([])
  const [sorted, setSorted] = useState<string[]>([])
  const [summary, setSummary] = useState('')
  return (
    <form
      id="data-entry"
      className="fixture"
      onSubmit={(e) => {
        e.preventDefault()
        setSummary(
          `${form.name} / ${form.email} / ${form.phone} / ${form.gender} / ${picked.join(', ')} / ${form.country} / ${colors.join(', ')} / ${sorted.join(', ')}`,
        )
      }}
    >
      <label>
        Name
        <input id="de-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </label>
      <label>
        Email
        <input id="de-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label>
        Phone
        <input id="de-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </label>
      <label>
        Address
        <textarea id="de-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </label>
      <fieldset>
        <legend>Gender</legend>
        <label>
          <input type="radio" name="gender" value="Male" onChange={(e) => setForm({ ...form, gender: e.target.value })} /> Male
        </label>
        <label>
          <input type="radio" name="gender" value="Female" onChange={(e) => setForm({ ...form, gender: e.target.value })} /> Female
        </label>
      </fieldset>
      <fieldset>
        <legend>Days</legend>
        {days.map((d) => (
          <label key={d}>
            <input
              type="checkbox"
              checked={picked.includes(d)}
              onChange={(e) =>
                setPicked((cur) => (e.target.checked ? [...cur, d] : cur.filter((x) => x !== d)))
              }
            />{' '}
            {d}
          </label>
        ))}
      </fieldset>
      <label>
        Country
        <select id="de-country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
          <option>India</option>
          <option>Canada</option>
          <option>Germany</option>
          <option>Japan</option>
        </select>
      </label>
      <label>
        Colors
        <select
          id="de-colors"
          multiple
          value={colors}
          onChange={(e) => setColors([...e.target.selectedOptions].map((o) => o.value))}
        >
          <option>Red</option>
          <option>Blue</option>
          <option>Green</option>
          <option>Yellow</option>
          <option>White</option>
        </select>
      </label>
      <label>
        Sorted list
        <select
          id="de-sorted"
          multiple
          value={sorted}
          onChange={(e) => setSorted([...e.target.selectedOptions].map((o) => o.value))}
        >
          {animals.map((animal) => (
            <option key={animal}>{animal}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn primary" id="de-submit">
        Submit
      </button>
      {summary ? <Result ok>{summary}</Result> : null}
    </form>
  )
}

export function ListBoxFixture() {
  const [left, setLeft] = useState(['Alpha', 'Beta', 'Gamma'])
  const [right, setRight] = useState<string[]>([])
  const [pick, setPick] = useState('')
  return (
    <div id="fixture" className="fixture list-transfer">
      <select id="available" size={5} value={pick} onChange={(e) => setPick(e.target.value)}>
        {left.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      <div className="row">
        <button
          type="button"
          className="btn"
          id="move-right"
          onClick={() => {
            if (!pick) return
            setLeft((l) => l.filter((x) => x !== pick))
            setRight((r) => [...r, pick])
            setPick('')
          }}
        >
          Add
        </button>
      </div>
      <select id="selected" size={5} multiple>
        {right.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      <p id="selected-out">Selected: {right.join(', ') || 'none'}</p>
    </div>
  )
}

const WIKI_ARTICLES = [
  { title: 'Playwright', body: 'Playwright drives browsers with locators, waits, and assertions.' },
  { title: 'Selenium', body: 'Selenium controls browsers through the WebDriver protocol.' },
  { title: 'Locator', body: 'A locator finds an element by role, label, text, or test id.' },
  { title: 'Assertion', body: 'An assertion checks that the page reached the expected state.' },
]

export function SearchFixture() {
  const items = ['Playwright', 'Selenium', 'Cypress', 'Postman']
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState('')
  const [wiki, setWiki] = useState('')
  const [wikiStatus, setWikiStatus] = useState('Idle')
  const [wikiHits, setWikiHits] = useState<typeof WIKI_ARTICLES>([])
  const [article, setArticle] = useState<(typeof WIKI_ARTICLES)[number] | null>(null)
  const hits = items.filter((i) => i.toLowerCase().includes(q.toLowerCase()) && q)

  useEffect(() => {
    if (!wiki.trim()) {
      setWikiHits([])
      setWikiStatus('Idle')
      return
    }
    setWikiStatus('Searching')
    const id = window.setTimeout(() => {
      const next = WIKI_ARTICLES.filter((item) =>
        `${item.title} ${item.body}`.toLowerCase().includes(wiki.trim().toLowerCase()),
      )
      setWikiHits(next)
      setWikiStatus(next.length ? 'Ready' : 'No articles')
    }, 400)
    return () => window.clearTimeout(id)
  }, [wiki])

  return (
    <div id="fixture" className="fixture">
      <label>
        Search
        <input id="site-search" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <ul id="search-results">
        {hits.map((h) => (
          <li key={h}>
            <button type="button" onClick={() => setPicked(h)}>
              {h}
            </button>
          </li>
        ))}
      </ul>
      {picked ? <Result ok>Chosen: {picked}</Result> : null}
      <label>
        Encyclopedia search
        <input
          id="wiki-search"
          value={wiki}
          placeholder="Search articles"
          onChange={(e) => {
            setWiki(e.target.value)
            setArticle(null)
          }}
        />
      </label>
      <p id="wiki-status">Status: {wikiStatus}</p>
      <ul id="wiki-results">
        {wikiHits.map((item) => (
          <li key={item.title}>
            <button type="button" onClick={() => setArticle(item)}>
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      {article ? (
        <article id="wiki-article">
          <h3>{article.title}</h3>
          <p>{article.body}</p>
        </article>
      ) : null}
    </div>
  )
}

export function VisitorsFixture() {
  const [count, setCount] = useState(() => Number(localStorage.getItem('utp-visitors') || '0'))
  const counted = useRef(false)
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (counted.current) return
      counted.current = true
      const next = Number(localStorage.getItem('utp-visitors') || '0') + 1
      localStorage.setItem('utp-visitors', String(next))
      setCount(next)
    }, 0)
    return () => window.clearTimeout(id)
  }, [])
  return (
    <div id="fixture" className="fixture">
      <p id="visitor-count">Visitors: {count}</p>
      <p className="muted">The count increases each time this lab loads.</p>
      <button
        type="button"
        className="btn"
        id="reset-visitors"
        onClick={() => {
          localStorage.setItem('utp-visitors', '0')
          setCount(0)
        }}
      >
        Reset counter
      </button>
    </div>
  )
}

export function PracticeLinksFixture() {
  return (
    <div id="fixture" className="fixture">
      <p>
        <a id="link-helper" href={publicUrl('/helper.html')}>
          Helper page
        </a>
      </p>
      <p>
        <a id="link-downloads" href="#downloads">
          Downloads lab
        </a>
      </p>
      <p>
        <a id="link-locators" href="#locators">
          Locator playground
        </a>
      </p>
      <p>
        <a id="link-hidden" href="#hidden">
          Hidden elements lab
        </a>
      </p>
      <p>
        <a id="link-notes" href={publicUrl('/practice-notes.html')}>
          Practice notes
        </a>
      </p>
    </div>
  )
}

export function SvgFixture() {
  const [msg, setMsg] = useState('')
  return (
    <div id="fixture" className="fixture">
      <svg id="svg-root" width="220" height="90" role="img" aria-label="Shape set">
        <circle
          id="svg-circle"
          cx="40"
          cy="45"
          r="28"
          fill="#2563eb"
          role="button"
          tabIndex={0}
          aria-label="Target circle"
          onClick={() => setMsg('Target circle clicked')}
        />
        <rect
          id="svg-rect"
          x="100"
          y="18"
          width="90"
          height="54"
          fill="#0f766e"
          role="button"
          tabIndex={0}
          aria-label="Target rectangle"
          onClick={() => setMsg('Target rectangle clicked')}
        />
      </svg>
      {msg ? <Result ok>{msg}</Result> : null}
    </div>
  )
}

export function LocatorsFixture() {
  const [roleMsg, setRoleMsg] = useState('')
  const [terms, setTerms] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [age, setAge] = useState('')
  const [username, setUsername] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [query, setQuery] = useState('')
  const [nav, setNav] = useState('')
  const [idValue, setIdValue] = useState('')
  const [nameValue, setNameValue] = useState('')
  const [classValue, setClassValue] = useState('')
  const [cssValue, setCssValue] = useState('')
  const [xpathHits, setXpathHits] = useState<string[]>([])
  const markXpath = (label: string) =>
    setXpathHits((cur) => (cur.includes(label) ? cur : [...cur, label]))

  return (
    <div id="fixture" className="fixture locator-lab">
      <section className="locator-section" id="loc-id-section" aria-labelledby="loc-id-heading">
        <h3 id="loc-id-heading">ID</h3>
        <label htmlFor="loc-id-input">ID field</label>
        <input
          id="loc-id-input"
          name="loc-id-input"
          value={idValue}
          onChange={(e) => setIdValue(e.target.value)}
        />
        <button type="button" className="btn" id="loc-id-button" onClick={() => setRoleMsg('ID button clicked')}>
          Click by ID
        </button>
      </section>

      <section className="locator-section" id="loc-name-section" aria-labelledby="loc-name-heading">
        <h3 id="loc-name-heading">Name</h3>
        <label htmlFor="loc-name-field">Name field</label>
        <input
          id="loc-name-field"
          name="loc-name-input"
          value={nameValue}
          onChange={(e) => setNameValue(e.target.value)}
        />
        <button
          type="button"
          className="btn"
          id="loc-name-button"
          name="loc-name-button"
          onClick={() => setRoleMsg('Name button clicked')}
        >
          Click by name
        </button>
      </section>

      <section className="locator-section" id="loc-class-section" aria-labelledby="loc-class-heading">
        <h3 id="loc-class-heading">Class name</h3>
        <input
          id="loc-class-input"
          className="loc-unique-class"
          aria-label="Class name field"
          value={classValue}
          onChange={(e) => setClassValue(e.target.value)}
        />
        <button
          type="button"
          className="btn loc-unique-button"
          id="loc-class-button"
          onClick={() => setRoleMsg('Class button clicked')}
        >
          Click by class
        </button>
      </section>

      <section className="locator-section" id="loc-tag-section" aria-labelledby="loc-tag-heading">
        <h3 id="loc-tag-heading">Tag name</h3>
        <output id="loc-tag-output" className="loc-tag-output">
          Unique output tag
        </output>
        <mark id="loc-tag-mark">Unique mark tag</mark>
      </section>

      <section className="locator-section" id="loc-css-section" aria-labelledby="loc-css-heading">
        <h3 id="loc-css-heading">CSS selector</h3>
        <input
          id="loc-css-input"
          className="loc-css-field"
          data-qa="css-input"
          data-cy="css-input"
          placeholder="CSS attribute target"
          value={cssValue}
          onChange={(e) => setCssValue(e.target.value)}
        />
        <button
          type="button"
          className="btn loc-css-button"
          id="loc-css-button"
          data-qa="css-button"
          data-test="css-button"
          onClick={() => setRoleMsg('CSS button clicked')}
        >
          Click by CSS
        </button>
        <ul id="loc-css-list" className="loc-css-list">
          <li className="loc-css-item" data-index="1">
            CSS item 1
          </li>
          <li className="loc-css-item" data-index="2">
            CSS item 2
          </li>
          <li className="loc-css-item active" data-index="3">
            CSS item 3
          </li>
        </ul>
      </section>

      <section className="locator-section" id="loc-xpath-section" aria-labelledby="loc-xpath-heading">
        <h3 id="loc-xpath-heading">XPath</h3>
        <div id="xpath-card" className="card" data-xpath="card">
          <p className="xpath-parent">
            Parent text <span className="xpath-child">Unique XPath child text</span>
          </p>
          <button
            type="button"
            className="btn"
            id="xpath-contains"
            onClick={() => markXpath('contains')}
          >
            XPath contains target
          </button>
          <div className="row-line" data-row="xpath-row">
            <span>XPath sibling label</span>
            <button type="button" className="btn" onClick={() => markXpath('sibling')}>
              XPath sibling button
            </button>
          </div>
          <table id="xpath-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>XP-1</td>
                <td>Ready</td>
              </tr>
              <tr>
                <td>XP-2</td>
                <td>
                  <button type="button" className="btn" onClick={() => markXpath('table')}>
                    XPath table action
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="locator-section" id="loc-link-section" aria-labelledby="loc-link-heading">
        <h3 id="loc-link-heading">Link text</h3>
        <nav aria-label="Locator links" className="row">
          <a
            id="loc-link-exact"
            href="#locators"
            onClick={(e) => {
              e.preventDefault()
              setNav('Exact Link Text')
            }}
          >
            Exact Link Text
          </a>
          <a
            id="loc-link-partial"
            href="#locators"
            onClick={(e) => {
              e.preventDefault()
              setNav('Partial Link Practice Target')
            }}
          >
            Partial Link Practice Target
          </a>
        </nav>
      </section>

      <section className="locator-section" id="loc-role-section" aria-labelledby="loc-role-heading">
        <h3 id="loc-role-heading">Role, label, placeholder, alt, title, test id</h3>
        <button
          type="button"
          className="btn primary"
          id="loc-primary-action"
          onClick={() => setRoleMsg('Primary Action ran')}
        >
          Primary Action
        </button>
        <button
          type="button"
          className="btn"
          id="loc-toggle"
          aria-pressed={terms}
          onClick={() => setTerms((v) => !v)}
        >
          Toggle Button
        </button>
        <div
          id="loc-div-button"
          role="button"
          tabIndex={0}
          className="btn"
          onClick={() => setRoleMsg('Div button ran')}
        >
          Div with button role
        </div>
        <button type="button" className="btn" id="loc-aria-only" aria-label="Aria only action" onClick={() => setRoleMsg('Aria only ran')}>
          <span aria-hidden="true">★</span>
        </button>
        <nav aria-label="Practice navigation" className="row">
          {['Home', 'Products', 'Contact'].map((item) => (
            <a
              key={item}
              id={`loc-nav-${item.toLowerCase()}`}
              href="#locators"
              onClick={(e) => {
                e.preventDefault()
                setNav(item)
              }}
            >
              {item}
            </a>
          ))}
        </nav>
        {nav ? <p id="nav-choice">Opened {nav}</p> : null}
        <label>
          Username
          <input
            id="loc-user"
            name="loc-user"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label>
          <input
            id="loc-accept-terms"
            name="loc-accept-terms"
            type="checkbox"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
          />{' '}
          Accept terms
        </label>
        <p>
          This paragraph contains <strong>important</strong> locator text.
        </p>
        <p>Another paragraph with unique locator text.</p>
        <ul id="loc-text-list">
          <li>List item 1</li>
          <li>
            List item 2 with <a href="#locators">link</a>
          </li>
          <li>Special: Unique text identifier</li>
        </ul>
        <label>
          Email Address
          <input
            id="loc-email"
            name="loc-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            id="loc-password"
            name="loc-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <label>
          Your Age
          <input
            id="loc-age"
            name="loc-age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </label>
        <fieldset>
          <legend>Plan</legend>
          <label>
            <input id="loc-plan-standard" type="radio" name="loc-plan" value="standard" /> Standard
          </label>
          <label>
            <input id="loc-plan-express" type="radio" name="loc-plan" value="express" /> Express
          </label>
        </fieldset>
        <input
          id="loc-full-name"
          name="loc-full-name"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          id="loc-phone"
          name="loc-phone"
          placeholder="Phone number (xxx-xxx-xxxx)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <textarea
          id="loc-message"
          name="loc-message"
          placeholder="Type your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="row">
          <input
            id="loc-search-input"
            name="loc-search-input"
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="btn" id="loc-search" name="loc-search">
            Search
          </button>
        </div>
        <img id="loc-logo" alt="Practice logo" title="Practice logo image" src={publicUrl('/favicon.svg')} width={32} height={32} />
        <span id="loc-title-hover" title="Save changes">
          Hover for title
        </span>
        <button type="button" className="btn" id="loc-save" title="Save changes">
          Save
        </button>
        <button type="button" className="btn" id="loc-edit" title="Edit profile">
          Edit Profile
        </button>
        <div data-testid="profile-card" data-qa="profile-card">
          <h3 data-testid="profile-name">Jane Doe</h3>
          <p data-testid="profile-email">jane.doe@example.com</p>
        </div>
        <div className="product-grid">
          {[
            { id: 'product-a', name: 'Product A', price: '$19.99' },
            { id: 'product-b', name: 'Product B', price: '$29.99' },
            { id: 'product-c', name: 'Product C', price: '$39.99' },
          ].map((product) => (
            <div key={product.id} className="product" data-testid={product.id} data-qa={product.id}>
              <strong data-testid={`${product.id}-name`}>{product.name}</strong>
              <span data-testid={`${product.id}-price`}>{product.price}</span>
            </div>
          ))}
        </div>
      </section>

      <Result>
        {[
          `ID: ${idValue || 'empty'}`,
          `Name: ${nameValue || 'empty'}`,
          `Class: ${classValue || 'empty'}`,
          `CSS: ${cssValue || 'empty'}`,
          xpathHits.length ? `XPath: ${xpathHits.join(', ')}` : 'XPath: none',
          nav ? `Link: ${nav}` : 'Link: none',
          roleMsg || 'Role: idle',
          `terms ${terms ? 'accepted' : 'not accepted'}`,
        ].join(' | ')}
      </Result>
    </div>
  )
}

export function LabelsLinksFixture() {
  const [picked, setPicked] = useState('')
  return (
    <div id="fixture" className="fixture">
      <h3>Mobile labels</h3>
      <div className="row" id="mobile-labels">
        {['Nova', 'Orbit', 'Pulse'].map((name) => (
          <button key={name} type="button" className="btn" onClick={() => setPicked(name)}>
            {name}
          </button>
        ))}
      </div>
      <h3>Laptop links</h3>
      <div className="row" id="laptop-links">
        {['Atlas', 'Nimbus', 'Quill'].map((name) => (
          <a
            key={name}
            href="#labels-links"
            onClick={(e) => {
              e.preventDefault()
              setPicked(name)
            }}
          >
            {name}
          </a>
        ))}
      </div>
      <h3>Broken links</h3>
      <p>
        <a id="apple-link" href={publicUrl('/practice/status/404')}>
          Apple
        </a>
      </p>
      <p>
        <a id="lenovo-link" href={publicUrl('/helper.html')}>
          Lenovo
        </a>
      </p>
      <p>
        <a id="dell-link" href={publicUrl('/practice/status/500')}>
          Dell
        </a>
      </p>
      {picked ? <Result ok>{`Chose ${picked}`}</Result> : <Result>Pick a label or link.</Result>}
    </div>
  )
}

export function ComboDropdown() {
  const items = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Mango', 'Orange']
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  return (
    <div className="combo">
      <label>
        Combo item
        <input
          id="combo-input"
          value={value}
          placeholder="Select an item"
          onFocus={() => setOpen(true)}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      {open && (
        <ul id="combo-list" className="combo-list">
          {items
            .filter((i) => i.toLowerCase().includes(value.toLowerCase()))
            .map((i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(i)
                    setOpen(false)
                  }}
                >
                  {i}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}

export function DropTarget() {
  const [landed, setLanded] = useState(false)
  return (
    <div className="drag-board">
      <div
        id="drag-token"
        className="drag-item"
        draggable
        onDragStart={(e) => e.dataTransfer.setData('text/plain', 'token')}
      >
        Token
      </div>
      <div
        id="drop-zone"
        className="drop-list"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          if (e.dataTransfer.getData('text/plain') === 'token') setLanded(true)
        }}
      >
        {landed ? 'Token landed' : 'Drop here'}
      </div>
    </div>
  )
}

export function LiveAndStaticTables() {
  const books = [
    { name: 'Learn Selenium', author: 'Amit', subject: 'Selenium', price: 300 },
    { name: 'Learn Java', author: 'Amit', subject: 'Java', price: 500 },
    { name: 'Master In JS', author: 'Amit', subject: 'Javascript', price: 450 },
  ]
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 2000)
    return () => window.clearInterval(id)
  }, [])
  const cpu = (3.2 + (tick % 5) * 0.7).toFixed(1)
  const memory = (48 + (tick % 7) * 3.4).toFixed(1)
  const network = (2.4 + (tick % 4) * 1.1).toFixed(1)
  const disk = (0.12 + (tick % 5) * 0.07).toFixed(2)
  return (
    <>
      <table id="book-table">
        <thead>
          <tr>
            <th>Book</th>
            <th>Author</th>
            <th>Subject</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.name}>
              <td>{b.name}</td>
              <td>{b.author}</td>
              <td>{b.subject}</td>
              <td>{b.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table id="live-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>CPU (%)</th>
            <th>Memory (MB)</th>
            <th>Network (Mbps)</th>
            <th>Disk (MB/s)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chrome</td>
            <td id="chrome-cpu">{cpu}</td>
            <td id="chrome-memory">{(36 + (tick % 4) * 2.2).toFixed(1)}</td>
            <td id="chrome-network">{network}</td>
            <td>{(0.08 + (tick % 3) * 0.05).toFixed(2)}</td>
          </tr>
          <tr>
            <td>Firefox</td>
            <td>{(1.1 + (tick % 3) * 0.4).toFixed(1)}</td>
            <td id="firefox-memory">{memory}</td>
            <td>{(1.3 + (tick % 5) * 0.6).toFixed(1)}</td>
            <td id="firefox-disk">{disk}</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}

export function ProductPageTable() {
  const all = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        name: `Product ${i + 1}`,
        price: 10 + i,
      })),
    [],
  )
  const pageSize = 4
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<number[]>([])
  const slice = all.slice((page - 1) * pageSize, page * pageSize)
  return (
    <div id="fixture" className="fixture">
      <p id="page-label">Page {page}</p>
      <table id="product-table">
        <thead>
          <tr>
            <th>Select</th>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {slice.map((row) => (
            <tr key={row.id}>
              <td>
                <input
                  type="checkbox"
                  aria-label={`Select ${row.name}`}
                  checked={selected.includes(row.id)}
                  onChange={(e) =>
                    setSelected((cur) =>
                      e.target.checked ? [...cur, row.id] : cur.filter((id) => id !== row.id),
                    )
                  }
                />
              </td>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p id="selected-count">Selected: {selected.length}</p>
      <div className="row">
        <button type="button" className="btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        {Array.from({ length: all.length / pageSize }, (_, i) => (
          <button
            key={i + 1}
            type="button"
            className={page === i + 1 ? 'btn primary' : 'btn'}
            id={`page-${i + 1}`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          type="button"
          className="btn"
          id="next-page"
          disabled={page >= all.length / pageSize}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export function NestedShadow() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
    root.innerHTML = `
      <button id="shadow-btn" type="button">Shadow button</button>
      <input id="shadow-input" placeholder="Shadow input" />
      <div id="nested-host"></div>
    `
    const nestedHost = root.getElementById('nested-host')
    const nested = nestedHost?.shadowRoot ?? nestedHost?.attachShadow({ mode: 'open' })
    if (nested) nested.innerHTML = `<button id="nested-btn" type="button">Nested shadow button</button>`
    const onOuter = () => setMsg('Shadow click ok')
    const onNested = () => {
      const value = (root.getElementById('shadow-input') as HTMLInputElement | null)?.value ?? ''
      setMsg(`Nested click; input=${value}`)
    }
    root.getElementById('shadow-btn')?.addEventListener('click', onOuter)
    nested?.getElementById('nested-btn')?.addEventListener('click', onNested)
    return () => {
      root.getElementById('shadow-btn')?.removeEventListener('click', onOuter)
      nested?.getElementById('nested-btn')?.removeEventListener('click', onNested)
    }
  }, [])
  return (
    <div id="fixture" className="fixture">
      <div id="shadow-host" ref={hostRef} />
      {msg && <Result ok>{msg}</Result>}
    </div>
  )
}

export function SiblingFrames({ onMessage }: { onMessage: (value: string) => void }) {
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data === 'frame-a' || event.data === 'frame-b') onMessage(String(event.data))
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [onMessage])
  return (
    <div className="frame-row">
      <iframe
        name="frame-a"
        title="Frame A"
        srcDoc={`<p>Frame A</p><button id="click-a" onclick="parent.postMessage('frame-a','*')">Click A</button>`}
      />
      <iframe
        name="frame-b"
        title="Frame B"
        srcDoc={`<p>Frame B</p><button id="click-b" onclick="parent.postMessage('frame-b','*')">Click B</button>`}
      />
    </div>
  )
}

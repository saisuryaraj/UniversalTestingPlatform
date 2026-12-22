import { useEffect, useRef, useState, type ReactNode } from 'react'

function Result({ ok, children }: { ok?: boolean; children: ReactNode }) {
  return (
    <p id="result" className={ok === undefined ? 'result' : ok ? 'result ok' : 'result bad'} data-testid="result">
      {children}
    </p>
  )
}

export function ControlsFixture() {
  const [newsletter, setNewsletter] = useState(false)
  const [plan, setPlan] = useState('basic')
  const [dark, setDark] = useState(false)
  return (
    <div id="fixture" className="fixture">
      <label>
        <input
          id="newsletter"
          type="checkbox"
          checked={newsletter}
          onChange={(e) => setNewsletter(e.target.checked)}
        />{' '}
        Newsletter
      </label>
      <fieldset>
        <legend>Plan</legend>
        {['basic', 'standard', 'pro'].map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="plan"
              value={value}
              checked={plan === value}
              onChange={() => setPlan(value)}
            />{' '}
            {value}
          </label>
        ))}
      </fieldset>
      <label>
        <input id="dark-mode" type="checkbox" role="switch" checked={dark} onChange={(e) => setDark(e.target.checked)} />{' '}
        Dark mode
      </label>
      <Result>
        {`Newsletter ${newsletter ? 'on' : 'off'}; Plan ${plan}; Dark mode ${dark ? 'on' : 'off'}`}
      </Result>
    </div>
  )
}

export function MenusFixture() {
  const [open, setOpen] = useState(false)
  const [laptops, setLaptops] = useState(false)
  const [choice, setChoice] = useState('')
  return (
    <div id="fixture" className="fixture">
      <div
        className="nested-menu"
        onMouseLeave={() => {
          setOpen(false)
          setLaptops(false)
        }}
      >
        <button
          type="button"
          className="btn"
          id="menu-products"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          onMouseEnter={() => setOpen(true)}
        >
          Products
        </button>
        {open && (
          <div className="menu-panel" id="menu-products-panel">
            <button
              type="button"
              id="menu-laptops"
              aria-expanded={laptops}
              onClick={() => setLaptops(true)}
              onMouseEnter={() => setLaptops(true)}
            >
              Laptops
            </button>
            {laptops && (
              <div className="menu-panel nested" id="menu-laptops-panel">
                <button type="button" id="menu-ultrabooks" onClick={() => setChoice('Products → Laptops → Ultrabooks')}>
                  Ultrabooks
                </button>
                <button type="button" onClick={() => setChoice('Products → Laptops → Gaming')}>
                  Gaming
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      {choice ? <Result ok>{choice}</Result> : <Result>Choose a leaf item.</Result>}
    </div>
  )
}

export function AccordionFixture() {
  const [open, setOpen] = useState<string | null>(null)
  const panels = [
    { id: 'billing', title: 'Billing', body: 'Billing address and invoice details.' },
    { id: 'shipping', title: 'Shipping', body: 'Delivery address and speed.' },
  ]
  return (
    <div id="fixture" className="fixture">
      {panels.map((panel) => (
        <div key={panel.id} className="accordion-item">
          <button
            type="button"
            className="btn"
            id={`accordion-${panel.id}`}
            aria-expanded={open === panel.id}
            onClick={() => setOpen((cur) => (cur === panel.id ? null : panel.id))}
          >
            {panel.title}
          </button>
          {open === panel.id ? <p id={`accordion-${panel.id}-body`}>{panel.body}</p> : null}
        </div>
      ))}
      <Result>{open ? `${open} open` : 'All panels closed'}</Result>
    </div>
  )
}

export function ButtonsFixture() {
  const [log, setLog] = useState<string[]>([])
  const push = (item: string) => setLog((cur) => [...cur, item])
  return (
    <div id="fixture" className="fixture">
      <div className="row">
        <button type="button" className="btn primary" id="btn-primary" onClick={() => push('primary')}>
          Primary
        </button>
        <button type="button" className="btn" id="btn-secondary" onClick={() => push('secondary')}>
          Secondary
        </button>
        <button type="button" className="btn" id="btn-disabled" disabled>
          Disabled
        </button>
        <a
          id="btn-link"
          href="#buttons"
          onClick={(e) => {
            e.preventDefault()
            push('link')
          }}
        >
          Text link
        </a>
      </div>
      <ul id="button-log">
        {log.map((item, i) => (
          <li key={`${item}-${i}`}>{item}</li>
        ))}
      </ul>
      {log.length ? <Result ok>{log.join(', ')}</Result> : <Result>No activations yet</Result>}
    </div>
  )
}

export function TextFieldsFixture() {
  const max = 12
  const [short, setShort] = useState('')
  const [long, setLong] = useState('')
  return (
    <div id="fixture" className="fixture">
      <label>
        Short field
        <input
          id="short-text"
          maxLength={max}
          value={short}
          onChange={(e) => setShort(e.target.value.slice(0, max))}
        />
      </label>
      <p id="short-count">
        {short.length}/{max}
      </p>
      <label>
        Notes
        <textarea id="long-text" value={long} onChange={(e) => setLong(e.target.value)} />
      </label>
      <Result>{`Short ${short.length}; notes ${long.length}`}</Result>
    </div>
  )
}

export function CheckboxesFixture() {
  const options = ['Email', 'SMS', 'Push']
  const [picked, setPicked] = useState<string[]>([])
  const allRef = useRef<HTMLInputElement>(null)
  const allOn = picked.length === options.length
  const someOn = picked.length > 0 && !allOn

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = someOn
  }, [someOn])

  return (
    <div id="fixture" className="fixture">
      <label>
        <input
          ref={allRef}
          id="select-all"
          type="checkbox"
          checked={allOn}
          onChange={(e) => setPicked(e.target.checked ? options : [])}
        />{' '}
        Select all
      </label>
      {options.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={picked.includes(item)}
            onChange={(e) =>
              setPicked((cur) => (e.target.checked ? [...cur, item] : cur.filter((x) => x !== item)))
            }
          />{' '}
          {item}
        </label>
      ))}
      <Result>{`Selected: ${picked.join(', ') || 'none'}${someOn ? ' (partial)' : ''}`}</Result>
    </div>
  )
}

export function RadioFixture() {
  const [speed, setSpeed] = useState('standard')
  return (
    <div id="fixture" className="fixture">
      <fieldset>
        <legend>Shipping speed</legend>
        {['standard', 'express'].map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="speed"
              value={value}
              checked={speed === value}
              onChange={() => setSpeed(value)}
            />{' '}
            {value === 'standard' ? 'Standard' : 'Express'}
          </label>
        ))}
      </fieldset>
      <Result ok>{speed === 'express' ? 'Express' : 'Standard'}</Result>
    </div>
  )
}

export function ComplexFormFixture() {
  const [billing, setBilling] = useState('')
  const [shipping, setShipping] = useState('')
  return (
    <div id="fixture" className="fixture">
      <section className="card" id="billing-card">
        <h3>Billing</h3>
        <label>
          Billing Name
          <input id="billing-name" value={billing} onChange={(e) => setBilling(e.target.value)} />
        </label>
      </section>
      <section className="card" id="shipping-card">
        <h3>Shipping</h3>
        <label>
          Shipping Name
          <input id="shipping-name" value={shipping} onChange={(e) => setShipping(e.target.value)} />
        </label>
      </section>
      <Result>{`Billing: ${billing || 'empty'}; Shipping: ${shipping || 'empty'}`}</Result>
    </div>
  )
}

export function DomRelationshipsFixture() {
  const [deleted, setDeleted] = useState<string[]>([])
  const rows = ['A', 'B']
  return (
    <div id="fixture" className="fixture">
      {rows.map((row) => (
        <div key={row} className="row-line" data-row={row}>
          <span>Row {row}</span>
          <button type="button" className="btn" onClick={() => setDeleted((cur) => (cur.includes(row) ? cur : [...cur, row]))}>
            Delete
          </button>
          {deleted.includes(row) ? <span className="muted">deleted</span> : null}
        </div>
      ))}
      <Result>{deleted.length ? `Deleted: ${deleted.join(', ')}` : 'No rows deleted'}</Result>
    </div>
  )
}

export function KeyboardFixture() {
  const [value, setValue] = useState('')
  const [saved, setSaved] = useState(false)
  return (
    <div id="fixture" className="fixture">
      <label>
        Draft
        <input
          id="shortcut-field"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
              e.preventDefault()
              setSaved(true)
            }
          }}
        />
      </label>
      {saved ? <Result ok>Saved</Result> : <Result>Press Ctrl+S or Meta+S in the field.</Result>}
    </div>
  )
}

export function ScrollFixture() {
  const boxRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const root = boxRef.current
    const marker = markerRef.current
    if (!root || !marker) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { root, threshold: 0.6 },
    )
    observer.observe(marker)
    return () => observer.disconnect()
  }, [])

  return (
    <div id="fixture" className="fixture">
      <div id="scroll-box" className="scroll-box" ref={boxRef}>
        {Array.from({ length: 18 }, (_, i) => (
          <p key={i}>Scroll row {i + 1}</p>
        ))}
        <div id="footer-marker" ref={markerRef} className="capture-badge">
          Footer marker
        </div>
      </div>
      <Result ok={visible}>{visible ? 'Footer marker visible' : 'Footer marker hidden'}</Result>
    </div>
  )
}

export function ComponentsFixture() {
  const [tab, setTab] = useState('overview')
  const [tip, setTip] = useState(false)
  return (
    <div id="fixture" className="fixture">
      <div className="row" role="tablist" aria-label="Content tabs">
        <button type="button" className={tab === 'overview' ? 'btn primary' : 'btn'} id="tab-overview" onClick={() => setTab('overview')}>
          Overview
        </button>
        <button type="button" className={tab === 'details' ? 'btn primary' : 'btn'} id="tab-details" onClick={() => setTab('details')}>
          Details
        </button>
      </div>
      <p id="tab-panel">{tab === 'details' ? 'Details content is visible.' : 'Overview content is visible.'}</p>
      <span
        id="help-tip"
        className="tip-target"
        tabIndex={0}
        title="Help text for this field"
        onMouseEnter={() => setTip(true)}
        onMouseLeave={() => setTip(false)}
        onFocus={() => setTip(true)}
        onBlur={() => setTip(false)}
      >
        Help
        {tip ? (
          <span id="tooltip" role="tooltip" className="tooltip">
            Help text for this field
          </span>
        ) : null}
      </span>
    </div>
  )
}

export function ScreenshotsFixture() {
  return (
    <div id="fixture" className="fixture">
      <div id="screenshot-target" className="capture-badge">
        Capture me
      </div>
      <Result>Stable capture region is ready.</Result>
    </div>
  )
}

export function JavascriptFixture() {
  const [ready, setReady] = useState(false)
  return (
    <div id="fixture" className="fixture">
      <button
        type="button"
        className="btn primary"
        id="run-page-script"
        onClick={() => {
          const el = document.getElementById('js-probe')
          el?.setAttribute('data-ready', 'true')
          setReady(true)
        }}
      >
        Run page script
      </button>
      <div id="js-probe" data-ready={ready ? 'true' : 'false'} />
      {ready ? <Result ok>Script ran</Result> : <Result>Probe is idle</Result>}
    </div>
  )
}

export function ResponsiveFixture() {
  const [width, setWidth] = useState(() => window.innerWidth)
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const compact = width < 720
  return (
    <div id="fixture" className="fixture">
      <p id="layout-label">{compact ? 'compact' : 'wide'}</p>
      <p className="muted">Viewport width: {width}px. Compact starts below 720px.</p>
    </div>
  )
}

export function LocalizationFixture() {
  const [name, setName] = useState('')
  return (
    <div id="fixture" className="fixture">
      <p lang="en">Sample localized copy for automation.</p>
      <label htmlFor="preferred-name">Preferred name</label>
      <input id="preferred-name" value={name} onChange={(e) => setName(e.target.value)} />
      <Result>{name ? `Preferred name: ${name}` : 'Field is labelled Preferred name.'}</Result>
    </div>
  )
}

export function InfiniteFixture() {
  const [rows, setRows] = useState(() => Array.from({ length: 8 }, (_, i) => `Row ${i + 1}`))
  const boxRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = boxRef.current
    const sentinel = sentinelRef.current
    if (!root || !sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setRows((cur) => {
          if (cur.length >= 32) return cur
          const next = cur.length
          return [...cur, ...Array.from({ length: 8 }, (_, i) => `Row ${next + i + 1}`)]
        })
      },
      { root, threshold: 0.1 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [rows.length])

  return (
    <div id="fixture" className="fixture">
      <p id="infinite-count">Rows: {rows.length}</p>
      <div id="infinite-box" className="scroll-box" ref={boxRef}>
        {rows.map((row) => (
          <p key={row}>{row}</p>
        ))}
        <div id="infinite-sentinel" ref={sentinelRef}>
          {rows.length >= 32 ? 'End of list' : 'Loading more…'}
        </div>
      </div>
    </div>
  )
}

export function FailuresFixture() {
  const [blocked, setBlocked] = useState(true)
  const [clicked, setClicked] = useState(false)
  return (
    <div id="fixture" className="fixture overlay-host">
      <button type="button" className="btn primary" id="blocked-action" onClick={() => setClicked(true)}>
        Submit order
      </button>
      {blocked ? (
        <div id="overlay" className="overlay-cover">
          <p>This overlay intercepts the button.</p>
          <button type="button" className="btn" id="dismiss-overlay" onClick={() => setBlocked(false)}>
            Dismiss overlay
          </button>
        </div>
      ) : null}
      {clicked ? <Result ok>Order submitted</Result> : <Result>Button is waiting.</Result>}
    </div>
  )
}

export function WorkflowsFixture() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  if (step === 3) {
    return (
      <div id="fixture" className="fixture">
        <Result ok>{`Done: ${name}`}</Result>
      </div>
    )
  }
  if (step === 2) {
    return (
      <div id="fixture" className="fixture">
        <p id="review-name">Review: {name}</p>
        <button type="button" className="btn primary" id="confirm-review" onClick={() => setStep(3)}>
          Confirm review
        </button>
      </div>
    )
  }
  return (
    <form
      id="fixture"
      className="fixture"
      onSubmit={(e) => {
        e.preventDefault()
        if (name.trim()) setStep(2)
      }}
    >
      <label>
        Profile name
        <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <button type="submit" className="btn primary" id="continue-profile">
        Continue
      </button>
    </form>
  )
}

export function FilesRoundTripFixture() {
  const [name, setName] = useState('')
  return (
    <div id="fixture" className="fixture">
      <label>
        Choose file
        <input
          id="round-trip-file"
          type="file"
          onChange={(e) => setName(e.target.files?.[0]?.name ?? '')}
        />
      </label>
      {name ? <p id="uploaded-name">Uploaded: {name}</p> : null}
      <a
        id="download-sample"
        className={name ? undefined : 'disabled-link'}
        href={name ? 'data:text/plain,UTP%20sample' : undefined}
        download="sample.txt"
        aria-disabled={!name}
        onClick={(e) => {
          if (!name) e.preventDefault()
        }}
      >
        Download sample text
      </a>
    </div>
  )
}

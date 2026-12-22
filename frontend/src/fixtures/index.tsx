import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Topic } from '../data/topics'
import {
  ComboDropdown,
  DataEntryFixture,
  DatesFixture,
  DownloadsFixture,
  DropTarget,
  HiddenFixture,
  HttpChecksFixture,
  LabelsLinksFixture,
  ListBoxFixture,
  LiveAndStaticTables,
  LocatorsFixture,
  MouseFixture,
  PracticeLinksFixture,
  NestedShadow,
  ProductPageTable,
  RangesFixture,
  SearchFixture,
  SiblingFrames,
  SvgFixture,
  VisitorsFixture,
  UploadsFixture,
  WindowsFixture,
} from './extra'
import {
  AccordionFixture,
  ButtonsFixture,
  CheckboxesFixture,
  ComplexFormFixture,
  ComponentsFixture,
  ControlsFixture,
  DomRelationshipsFixture,
  FailuresFixture,
  FilesRoundTripFixture,
  InfiniteFixture,
  JavascriptFixture,
  KeyboardFixture,
  LocalizationFixture,
  MenusFixture,
  RadioFixture,
  ResponsiveFixture,
  ScreenshotsFixture,
  ScrollFixture,
  TextFieldsFixture,
  WorkflowsFixture,
} from './stubs'

type Props = {
  topic: Topic
  exerciseId: string
  resetKey: number
}

function Result({ ok, children }: { ok?: boolean; children: ReactNode }) {
  return (
    <p
      id="result"
      className={ok === undefined ? 'result' : ok ? 'result ok' : 'result bad'}
      data-testid="result"
    >
      {children}
    </p>
  )
}

function FormValidation({ exerciseId }: { exerciseId: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [age, setAge] = useState('')
  const [step, setStep] = useState(1)
  const [message, setMessage] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Name is required'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid email'
    }
    if (exerciseId === 'numeric-boundaries' && age !== '') {
      const n = Number(age)
      if (!Number.isFinite(n) || n < 18 || n > 99) next.age = 'Age must be 18–99'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  if (exerciseId === 'multi-step') {
    return (
      <div id="fixture" className="fixture">
        <p className="muted">Step {step} of 2</p>
        {step === 1 ? (
          <label>
            Name
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        ) : (
          <label>
            Email
            <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
        )}
        {errors.name && <span className="field-error">{errors.name}</span>}
        {errors.email && <span className="field-error">{errors.email}</span>}
        <div className="row">
          {step === 2 && (
            <button type="button" className="btn ghost" onClick={() => setStep(1)}>
              Back
            </button>
          )}
          <button
            type="button"
            className="btn primary"
            id="submit-form"
            onClick={() => {
              if (step === 1) {
                if (!name.trim()) {
                  setErrors({ name: 'Name is required' })
                  setMessage(null)
                  return
                }
                setErrors({})
                setStep(2)
                return
              }
              if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setErrors({ email: 'Enter a valid email' })
                setMessage(null)
                return
              }
              setErrors({})
              setMessage('Multi-step form completed')
            }}
          >
            {step === 1 ? 'Continue' : 'Submit'}
          </button>
        </div>
        {message && <Result ok>{message}</Result>}
      </div>
    )
  }

  return (
    <div className="fixture-stack">
    <form
      id="practice-form"
      className="fixture"
      onSubmit={(e) => {
        e.preventDefault()
        if (!validate()) {
          setMessage(null)
          return
        }
        setMessage(`Thanks, ${name.trim()}! Form accepted.`)
      }}
    >
      <label>
        Name
        <input
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          aria-invalid={Boolean(errors.name)}
        />
      </label>
      {errors.name && (
        <span className="field-error" id="name-error">
          {errors.name}
        </span>
      )}
      <label>
        Email
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-invalid={Boolean(errors.email)}
        />
      </label>
      {errors.email && (
        <span className="field-error" id="email-error">
          {errors.email}
        </span>
      )}
      {(exerciseId === 'numeric-boundaries' || exerciseId === 'valid-submission') && (
        <label>
          Age
          <input
            id="age"
            name="age"
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </label>
      )}
      {errors.age && <span className="field-error">{errors.age}</span>}
      <label>
        Notes
        <textarea id="notes" name="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>
      <button type="submit" className="btn primary" id="submit-form">
        Submit
      </button>
      {message && <Result ok>{message}</Result>}
    </form>
      <SectionForms />
    </div>
  )
}

function SectionForms() {
  const [values, setValues] = useState(['', '', ''])
  const [saved, setSaved] = useState<string[]>(['', '', ''])
  return (
    <div className="fixture" id="section-forms">
      {['Section 1', 'Section 2', 'Section 3'].map((title, index) => (
        <form
          key={title}
          className="card"
          onSubmit={(e) => {
            e.preventDefault()
            setSaved((cur) => cur.map((item, i) => (i === index ? values[index] : item)))
          }}
        >
          <h3>{title}</h3>
          <p className="muted">This is a paragraph in {title}.</p>
          <label>
            {title} value
            <input
              id={`section-${index + 1}`}
              value={values[index]}
              onChange={(e) =>
                setValues((cur) => cur.map((item, i) => (i === index ? e.target.value : item)))
              }
            />
          </label>
          <button type="submit" className="btn" id={`section-${index + 1}-submit`}>
            Submit
          </button>
          {saved[index] ? <p id={`section-${index + 1}-out`}>Saved: {saved[index]}</p> : null}
        </form>
      ))}
    </div>
  )
}

function PracticeLogin() {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [session, setSession] = useState<{ username: string; role: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [expired, setExpired] = useState(false)

  if (session) {
    return (
      <div id="fixture" className="fixture">
        <div id="welcome" className="banner ok" data-role={session.role}>
          Signed in as {session.username}
        </div>
        <button
          type="button"
          className="btn danger"
          id="admin-delete"
          disabled={session.role !== 'admin'}
        >
          Delete workspace (admin)
        </button>
        <div className="row">
          <button
            type="button"
            className="btn ghost"
            id="expire-session"
            onClick={() => {
              setSession(null)
              setExpired(true)
              setError(null)
            }}
          >
            Expire session
          </button>
          <button
            type="button"
            className="btn primary"
            id="sign-out"
            onClick={() => {
              setSession(null)
              setExpired(false)
              setUser('')
              setPass('')
            }}
          >
            Sign out
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      id="login-form"
      className="fixture"
      onSubmit={(e) => {
        e.preventDefault()
        setExpired(false)
        if (user === 'learner' && pass === 'practice123') {
          setError(null)
          setSession({ username: 'learner', role: 'learner' })
          return
        }
        setError('Invalid credentials')
      }}
    >
      {expired && <Result>Session expired. Sign in again.</Result>}
      <label>
        Username
        <input id="username" value={user} onChange={(e) => setUser(e.target.value)} required />
      </label>
      <label>
        Password
        <input
          id="password"
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
      </label>
      <button type="submit" className="btn primary" id="sign-in">
        Sign in
      </button>
      {error && <Result ok={false}>{error}</Result>}
      <p className="hint">Demo: learner / practice123</p>
    </form>
  )
}

function ShoppingCart() {
  const catalog = [
    { id: 'notebook', name: 'Notebook', price: 100 },
    { id: 'pen', name: 'Pen', price: 30 },
  ]
  const [qty, setQty] = useState<Record<string, number>>({ notebook: 0, pen: 0 })
  const [confirmed, setConfirmed] = useState(false)
  const total = catalog.reduce((sum, p) => sum + p.price * (qty[p.id] || 0), 0)
  const hasItems = total > 0

  return (
    <div id="fixture" className="fixture store">
      <div className="product-grid">
        {catalog.map((p) => (
          <div key={p.id} className="product" data-product={p.id}>
            <strong>{p.name}</strong>
            <span>₹{p.price}</span>
            <div className="row">
              <button
                type="button"
                className="btn primary"
                onClick={() => setQty((q) => ({ ...q, [p.id]: (q[p.id] || 0) + 1 }))}
              >
                Add
              </button>
              <button
                type="button"
                className="btn ghost"
                disabled={!qty[p.id]}
                onClick={() =>
                  setQty((q) => ({ ...q, [p.id]: Math.max(0, (q[p.id] || 0) - 1) }))
                }
              >
                Remove
              </button>
            </div>
            <span data-testid={`qty-${p.id}`}>Qty {qty[p.id] || 0}</span>
          </div>
        ))}
      </div>
      <p id="cart-total" className="total">
        Total ₹{total}
      </p>
      <button
        type="button"
        className="btn primary"
        id="submit-order"
        disabled={!hasItems}
        onClick={() => setConfirmed(true)}
      >
        Submit demo order
      </button>
      <button
        type="button"
        className="btn ghost"
        id="clear-cart"
        onClick={() => {
          setQty({ notebook: 0, pen: 0 })
          setConfirmed(false)
        }}
      >
        Empty cart
      </button>
      {confirmed && <Result ok>Order confirmed for ₹{total}</Result>}
    </div>
  )
}

function Dropdowns() {
  const [country, setCountry] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  return (
    <div id="fixture" className="fixture">
      <label>
        Country
        <select id="country" value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">Select…</option>
          <option value="in">India</option>
          <option value="pt">Portugal</option>
          <option value="us">United States</option>
        </select>
      </label>
      <label>
        Skills
        <select
          id="skills"
          multiple
          value={skills}
          onChange={(e) =>
            setSkills([...e.target.selectedOptions].map((o) => o.value))
          }
        >
          <option value="java">Java</option>
          <option value="js">JavaScript</option>
          <option value="py">Python</option>
        </select>
      </label>
      <p id="country-out">Country: {country || 'none'}</p>
      <p id="skills-out">Skills: {skills.join(', ') || 'none'}</p>
      <ComboDropdown />
    </div>
  )
}

function WaitsFixture() {
  const [ready, setReady] = useState(false)
  const [done, setDone] = useState(false)
  return (
    <div id="fixture" className="fixture">
      <button
        type="button"
        className="btn primary"
        id="start-wait"
        onClick={() => {
          setReady(false)
          setDone(false)
          window.setTimeout(() => setReady(true), 1500)
        }}
      >
        Start delay
      </button>
      {ready && (
        <button type="button" className="btn primary" id="delayed-button" onClick={() => setDone(true)}>
          Delayed action
        </button>
      )}
      {done && <Result ok>Delayed action completed</Result>}
    </div>
  )
}

function ToastFixture() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => setOpen(false), 2500)
    return () => window.clearTimeout(t)
  }, [open])
  return (
    <div id="fixture" className="fixture">
      <button type="button" className="btn primary" id="show-toast" onClick={() => setOpen(true)}>
        Show toast
      </button>
      {open && (
        <div id="toast" className="toast" role="status">
          Saved successfully.
        </div>
      )}
    </div>
  )
}

function TableFixture() {
  const [rows, setRows] = useState([
    { name: 'Neo', role: 'Ops' },
    { name: 'Ada', role: 'Eng' },
    { name: 'Lin', role: 'QA' },
  ])
  const [asc, setAsc] = useState(true)
  return (
    <div id="fixture" className="fixture">
      <table id="people-table">
        <thead>
          <tr>
            <th>
              <button
                type="button"
                id="sort-name"
                onClick={() => {
                  const next = !asc
                  setAsc(next)
                  setRows((r) =>
                    [...r].sort((a, b) =>
                      next ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
                    ),
                  )
                }}
              >
                Name
              </button>
            </th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td>{r.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <LiveAndStaticTables />
    </div>
  )
}

function AlertsFixture() {
  const [log, setLog] = useState<string[]>([])
  return (
    <div id="fixture" className="fixture">
      <div className="row">
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            window.alert('Hello from alert')
            setLog((l) => [...l, 'alert seen'])
          }}
        >
          Alert
        </button>
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            const ok = window.confirm('Continue?')
            setLog((l) => [...l, ok ? 'confirm accepted' : 'confirm dismissed'])
          }}
        >
          Confirm
        </button>
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            const text = window.prompt('Your name', 'learner')
            setLog((l) => [...l, `prompt:${text ?? ''}`])
          }}
        >
          Prompt
        </button>
      </div>
      <ul id="dialog-log">
        {log.map((item) => (
          <li key={item + Math.random()}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function ModalFixture() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState('')
  return (
    <div id="fixture" className="fixture">
      <button type="button" className="btn primary" id="open-modal" onClick={() => setOpen(true)}>
        Open modal
      </button>
      {saved && <Result ok>Confirmed note: {saved}</Result>}
      {open && (
        <div className="modal-backdrop" role="presentation">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <h3 id="modal-title">Add note</h3>
            <input id="modal-note" value={note} onChange={(e) => setNote(e.target.value)} />
            <div className="row">
              <button type="button" className="btn ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn primary"
                id="confirm-modal"
                onClick={() => {
                  setSaved(note)
                  setOpen(false)
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function DragFixture() {
  const [todo, setTodo] = useState(['Alpha', 'Beta'])
  const [done, setDone] = useState<string[]>([])
  const dragItem = useRef<string | null>(null)
  return (
    <div id="fixture" className="fixture drag-board">
      <div
        className="drop-list"
        id="todo-list"
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => {
          const item = dragItem.current
          if (!item) return
          setDone((d) => d.filter((x) => x !== item))
          setTodo((t) => (t.includes(item) ? t : [...t, item]))
        }}
      >
        <h4>Todo</h4>
        {todo.map((item) => (
          <div
            key={item}
            draggable
            className="drag-item"
            onDragStart={() => {
              dragItem.current = item
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <div
        className="drop-list"
        id="done-list"
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => {
          const item = dragItem.current
          if (!item) return
          setTodo((t) => t.filter((x) => x !== item))
          setDone((d) => (d.includes(item) ? d : [...d, item]))
        }}
      >
        <h4>Done</h4>
        {done.map((item) => (
          <div key={item} className="drag-item">
            {item}
          </div>
        ))}
      </div>
      <DropTarget />
    </div>
  )
}

function FramesFixture() {
  const [msg, setMsg] = useState('')
  const [siblings, setSiblings] = useState<string[]>([])
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data === 'frame-click') setMsg('Frame click received')
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [])
  const outerDoc =
    '<iframe id="inner-frame" title="Inner" srcdoc="&lt;button id=&quot;inner-btn&quot; onclick=&quot;parent.parent.postMessage(&apos;frame-click&apos;,&apos;*&apos;)&quot;&gt;Inside frame&lt;/button&gt;"></iframe>'
  return (
    <div id="fixture" className="fixture">
      <iframe id="outer-frame" title="Outer frame" srcDoc={outerDoc} />
      <SiblingFrames
        onMessage={(value) =>
          setSiblings((cur) => (cur.includes(value) ? cur : [...cur, value]))
        }
      />
      {msg && <Result ok>{msg}</Result>}
      {siblings.length > 0 && <Result ok>Sibling clicks: {siblings.join(', ')}</Result>}
    </div>
  )
}

function ProgressFixture() {
  const [value, setValue] = useState(0)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    if (value >= 100) {
      setRunning(false)
      return
    }
    const t = window.setTimeout(() => setValue((v) => Math.min(100, v + 20)), 300)
    return () => window.clearTimeout(t)
  }, [running, value])
  return (
    <div id="fixture" className="fixture">
      <button
        type="button"
        className="btn primary"
        id="start-progress"
        onClick={() => {
          setValue(0)
          setRunning(true)
        }}
      >
        Start job
      </button>
      <progress id="job-progress" max={100} value={value} />
      <p id="progress-status">{value >= 100 ? 'Complete' : running ? 'Running' : 'Idle'} — {value}%</p>
    </div>
  )
}

function PaginationFixture() {
  return <ProductPageTable />
}

function CookiesFixture() {
  const [value, setValue] = useState('')
  const read = () => {
    const match = document.cookie.match(/(?:^|; )utp_theme=([^;]*)/)
    setValue(match ? decodeURIComponent(match[1]) : '(cleared)')
  }
  return (
    <div id="fixture" className="fixture">
      <div className="row">
        <button
          type="button"
          className="btn primary"
          id="set-cookie"
          onClick={() => {
            document.cookie = 'utp_theme=dark; path=/'
            read()
          }}
        >
          Set theme=dark
        </button>
        <button type="button" className="btn ghost" id="read-cookie" onClick={read}>
          Read
        </button>
        <button
          type="button"
          className="btn ghost"
          id="clear-cookie"
          onClick={() => {
            document.cookie = 'utp_theme=; Max-Age=0; path=/'
            read()
          }}
        >
          Clear
        </button>
      </div>
      <p id="cookie-value">Cookie: {value || 'unread'}</p>
    </div>
  )
}

function AutocompleteFixture() {
  const options = ['Poland', 'Portugal', 'Peru', 'Pakistan']
  const [q, setQ] = useState('')
  const matches = options.filter((o) => o.toLowerCase().includes(q.toLowerCase()) && q.length >= 2)
  return (
    <div id="fixture" className="fixture">
      <label>
        Country
        <input id="suggest-input" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
      </label>
      {matches.length > 0 && (
        <ul id="suggest-list" role="listbox">
          {matches.map((m) => (
            <li key={m}>
              <button type="button" onClick={() => setQ(m)}>
                {m}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function DynamicButtonFixture() {
  const [nonce, setNonce] = useState(1)
  const [clicks, setClicks] = useState(0)
  return (
    <div id="fixture" className="fixture">
      <button type="button" className="btn ghost" id="refresh-dynamic" onClick={() => setNonce((n) => n + 1)}>
        Refresh node
      </button>
      <button
        type="button"
        className="btn primary"
        id={`dynamic-btn-${nonce}`}
        data-nonce={nonce}
        onClick={() => setClicks((c) => c + 1)}
      >
        Dynamic button
      </button>
      <p id="dynamic-clicks">Clicks: {clicks}</p>
      <StartStopButton />
    </div>
  )
}

function StartStopButton() {
  const [running, setRunning] = useState(false)
  return (
    <button type="button" className="btn primary" id="start-stop" onClick={() => setRunning((v) => !v)}>
      {running ? 'STOP' : 'START'}
    </button>
  )
}

function GenericFixture({ topic }: { topic: Topic }) {
  const [log, setLog] = useState('Ready')
  return (
    <div id="fixture" className="fixture">
      <p className="muted">
        Interactive target for <strong>{topic.title}</strong>. Drive this panel from your tests.
      </p>
      <button type="button" className="btn primary" id="generic-action" onClick={() => setLog('Action completed')}>
        Run action
      </button>
      <Result ok={log !== 'Ready'}>{log}</Result>
    </div>
  )
}

const MAP: Record<string, (p: { exerciseId: string; topic: Topic }) => ReactNode> = {
  forms: ({ exerciseId }) => <FormValidation exerciseId={exerciseId} />,
  login: () => <PracticeLogin />,
  store: () => <ShoppingCart />,
  dropdowns: () => <Dropdowns />,
  waits: () => <WaitsFixture />,
  toast: () => <ToastFixture />,
  table: () => <TableFixture />,
  alerts: () => <AlertsFixture />,
  modal: () => <ModalFixture />,
  drag: () => <DragFixture />,
  shadow: () => <NestedShadow />,
  frames: () => <FramesFixture />,
  progress: () => <ProgressFixture />,
  pages: () => <PaginationFixture />,
  cookies: () => <CookiesFixture />,
  suggest: () => <AutocompleteFixture />,
  dynamic: () => <DynamicButtonFixture />,
  dates: () => <DatesFixture />,
  ranges: () => <RangesFixture />,
  mouse: () => <MouseFixture />,
  windows: () => <WindowsFixture />,
  hidden: () => <HiddenFixture />,
  uploads: () => <UploadsFixture />,
  downloads: () => <DownloadsFixture />,
  files: () => <FilesRoundTripFixture />,
  'http-checks': () => <HttpChecksFixture />,
  'data-entry': () => <DataEntryFixture />,
  'list-box': () => <ListBoxFixture />,
  search: () => <SearchFixture />,
  svg: () => <SvgFixture />,
  locators: () => <LocatorsFixture />,
  'labels-links': () => <LabelsLinksFixture />,
  visitors: () => <VisitorsFixture />,
  'practice-links': () => <PracticeLinksFixture />,
  controls: () => <ControlsFixture />,
  menus: () => <MenusFixture />,
  accordion: () => <AccordionFixture />,
  buttons: () => <ButtonsFixture />,
  'text-fields': () => <TextFieldsFixture />,
  checkboxes: () => <CheckboxesFixture />,
  radio: () => <RadioFixture />,
  'complex-form': () => <ComplexFormFixture />,
  'dom-relationships': () => <DomRelationshipsFixture />,
  keyboard: () => <KeyboardFixture />,
  scroll: () => <ScrollFixture />,
  components: () => <ComponentsFixture />,
  screenshots: () => <ScreenshotsFixture />,
  javascript: () => <JavascriptFixture />,
  responsive: () => <ResponsiveFixture />,
  localization: () => <LocalizationFixture />,
  infinite: () => <InfiniteFixture />,
  failures: () => <FailuresFixture />,
  workflows: () => <WorkflowsFixture />,
}

export function TopicFixture({ topic, exerciseId, resetKey }: Props) {
  const render = MAP[topic.id]
  return (
    <div key={`${topic.id}-${exerciseId}-${resetKey}`} className="fixture-wrap">
      {render ? render({ exerciseId, topic }) : <GenericFixture topic={topic} />}
    </div>
  )
}

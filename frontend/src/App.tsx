import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, TOPICS, exerciseCount, getTopic, type CategoryId } from './data/topics'
import { TopicFixture } from './fixtures'
import { LOCALES, MESSAGES, type Locale } from './i18n/messages'
import { publicUrl } from './publicUrl'
import './App.css'

const CATEGORY_LABEL: Record<CategoryId, string> = {
  forms: 'Forms',
  actions: 'Actions',
  dynamic: 'Dynamic',
  data: 'Data',
}

function readHash(): string | null {
  const raw = window.location.hash.replace(/^#/, '').trim()
  return raw || null
}

function topicMatches(item: (typeof TOPICS)[number], query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const category = CATEGORIES.find((entry) => entry.id === item.category)
  const haystack = [
    item.id,
    item.title,
    item.instructions,
    item.category,
    CATEGORY_LABEL[item.category],
    category?.label ?? '',
    ...item.exercises.flatMap((exercise) => [exercise.id, exercise.title, exercise.steps]),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(q)
}

export default function App() {
  const [topicId, setTopicId] = useState<string | null>(() => readHash())
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [query, setQuery] = useState('')
  const [locale, setLocale] = useState<Locale>('en')
  const [exerciseId, setExerciseId] = useState<string | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerSearchRef = useRef<HTMLDivElement>(null)

  const t = MESSAGES[locale]
  const localeMeta = LOCALES.find((l) => l.code === locale)!
  const topic = getTopic(topicId)
  const activeExercise =
    topic?.exercises.find((e) => e.id === exerciseId) ?? topic?.exercises[0] ?? null

  useEffect(() => {
    const onHash = () => {
      setTopicId(readHash())
      setExerciseId(null)
      setResetKey(0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = localeMeta.dir
    document.title = t.brand
  }, [locale, localeMeta.dir, t.brand])

  useEffect(() => {
    if (topic && !exerciseId) setExerciseId(topic.exercises[0]?.id ?? null)
  }, [topic, exerciseId])

  const filtered = useMemo(() => {
    return TOPICS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      return topicMatches(item, query)
    })
  }, [category, query])

  const headerMatches = useMemo(() => {
    if (!query.trim()) return []
    return TOPICS.filter((item) => topicMatches(item, query)).slice(0, 8)
  }, [query])

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!headerSearchRef.current?.contains(event.target as Node)) setSearchOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const openSearchResult = (id: string) => {
    setQuery('')
    setSearchOpen(false)
    openTopic(id)
  }

  const openTopic = (id: string | null) => {
    window.location.hash = id ?? ''
    setTopicId(id)
  }

  const refreshPage = () => {
    window.location.assign(publicUrl('/'))
  }

  return (
    <div className="app">
      <header className="topbar">
        <button type="button" className="brand" aria-label="Universal Testing Platform" onClick={refreshPage}>
          <img
            className="brand-logo"
            src={publicUrl('/universal-testing-platform.png')}
            alt="Universal Testing Platform"
            width={310}
            height={36}
          />
        </button>
        <div className="topbar-actions">
          <div className="header-search" ref={headerSearchRef}>
            <input
              id="header-search"
              type="search"
              placeholder={t.findTopic}
              aria-label={t.findTopic}
              aria-expanded={searchOpen && query.trim().length > 0}
              aria-controls="header-search-results"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setSearchOpen(true)
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearchOpen(false)
                  return
                }
                if (e.key === 'Enter' && headerMatches[0]) {
                  e.preventDefault()
                  openSearchResult(headerMatches[0].id)
                }
              }}
            />
            {searchOpen && query.trim() ? (
              <ul id="header-search-results" role="listbox" aria-label={t.findTopic}>
                {headerMatches.map((item) => (
                  <li key={item.id} role="option">
                    <button type="button" onClick={() => openSearchResult(item.id)}>
                      <span>{item.title}</span>
                      <span className={`chip cat-${item.category}`}>{CATEGORY_LABEL[item.category]}</span>
                    </button>
                  </li>
                ))}
                {headerMatches.length === 0 ? <li className="header-search-empty">{t.noMatches}</li> : null}
              </ul>
            ) : null}
          </div>
          <select
            id="language"
            aria-label={t.language}
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
          >
            {LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      {topicId && !topic ? (
        <main className="lab" id="not-found">
          <section className="empty-panel">
            <h1>{t.notFound}</h1>
            <p className="lede">
              {t.notFoundLede} <code>#{topicId}</code>
            </p>
            <button type="button" className="btn primary" onClick={() => openTopic(null)}>
              {t.allExercises}
            </button>
          </section>
        </main>
      ) : !topic ? (
        <main className="home">
          <section className="intro">
            <h1>{t.homeTitle}</h1>
            <p className="lede">{t.tagline}</p>
            <p className="stats">
              <span>
                {filtered.length === TOPICS.length ? TOPICS.length : `${filtered.length}/${TOPICS.length}`}{' '}
                {t.topicsLabel}
              </span>
              <span>
                {exerciseCount()} {t.exercisesLabel}
              </span>
            </p>
          </section>

          <div className="toolbar">
            <div className="tabs" role="tablist" aria-label={t.categories}>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={category === c.id}
                  className={category === c.id ? 'active' : undefined}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <input
              id="search"
              type="search"
              placeholder={t.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t.search}
            />
          </div>

          <ul className="topic-list">
            {filtered.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    openTopic(item.id)
                  }}
                >
                  <span className="topic-title">{item.title}</span>
                  <span className="topic-meta">
                    <span className={`chip cat-${item.category}`}>{CATEGORY_LABEL[item.category]}</span>
                    <span className="topic-count">
                      {item.exercises.length}{' '}
                      {item.exercises.length === 1 ? t.exerciseLabel : t.exercisesLabel}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            {filtered.length === 0 && <li className="empty">{t.noMatches}</li>}
          </ul>
        </main>
      ) : (
        <main className="lab">
          <p className="crumbs">
            <button type="button" className="linkish" onClick={() => openTopic(null)}>
              {t.allExercises}
            </button>
            <span aria-hidden="true"> / </span>
            <span>{topic.title}</span>
          </p>

          <header className="lab-head">
            <span className={`chip cat-${topic.category}`}>{CATEGORY_LABEL[topic.category]}</span>
            <h1 id="lab-title">{topic.title}</h1>
            <p id="instructions" className="lede">
              {topic.instructions}
            </p>
          </header>

          {topic.exercises.length > 1 && (
            <div className="tabs exercise-tabs" id="exercise-links" role="tablist" aria-label="Exercises">
              {topic.exercises.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  role="tab"
                  aria-selected={activeExercise?.id === ex.id}
                  className={activeExercise?.id === ex.id ? 'active' : undefined}
                  onClick={() => setExerciseId(ex.id)}
                >
                  {ex.title}
                </button>
              ))}
            </div>
          )}

          {activeExercise && (
            <section className="exercise" id="exercise" aria-label={activeExercise.title}>
              <p id="exercise-steps">{activeExercise.steps}</p>
              <p className="expected" id="expected">
                <strong id="expected-label">{t.expected}: </strong>
                <span id="expected-result">{activeExercise.expected}</span>
              </p>
              <TopicFixture topic={topic} exerciseId={activeExercise.id} resetKey={resetKey} />
              <button type="button" className="btn" id="reset" onClick={() => setResetKey((k) => k + 1)}>
                {t.reset}
              </button>
            </section>
          )}

          <nav className="more-topics" aria-label={t.practiceTopics}>
            {TOPICS.filter((item) => item.category === topic.category && item.id !== topic.id).map(
              (item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    openTopic(item.id)
                  }}
                >
                  {item.title}
                </a>
              ),
            )}
          </nav>
        </main>
      )}

      <footer className="site-footer">
        <p>{t.disclaimer}</p>
      </footer>
    </div>
  )
}

# Recon map: DFT Automation Practice (web)

Scope: Full practice hub + all 45 topic labs (exercise fixtures as Selenium/Playwright targets). Rebuild into UTP as an automation practice lab, not the testing-platform dashboard.
For: UTP learners and automation engineers needing a local, ownable practice target.
Date: 2026-12-18

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | live practice site | https://dftautomationpractice.celestialheart16.chatgpt.site/ | public SPA, hash routes |
| 2 | hub screenshot | replica/screens/S01-hub.png | home: categories, chips, roadmap |
| 3 | form validation lab | replica/screens/s02-form-validation.png | lab shell + exercise chips |
| 4 | practice login lab | (session capture) | demo user learner / practice123 |

## Core loop

Pick a topic → open the lab → run an exercise against a live fixture → assert the expected result (as automation practice).

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Hub / home | `/` or `#` | browse 45 topics by category, search, see counts | header, language select, category filters, search, topic chips, roadmap card, stats | empty search, filtered category, 45/45 filled, es/ar locales, RTL (ar) |
| S02 | Topic lab | `#forms`, `#login`, … | practice one topic with N exercises | back button, title, instructions, exercise chip nav, expected-result callout, fixture panel, reset | exercise selected, validation error, success, reset |
| S03 | Form validation fixture | `#forms` | required/invalid/valid/multi-step form | name/email/notes, submit, reset | empty invalid, invalid email, valid success |
| S04 | Practice login fixture | `#login` | auth states for automation | username/password, sign in, signed-in panel, sign out | invalid error, signed in as learner, signed out, session expiry |
| S05 | Shopping cart fixture | `#store` | cart math and order submit | product add, qty, total ₹, submit order | empty ₹0, ₹230, ₹130, order submitted |
| S06 | Generic control labs | `#dropdowns` … | one pattern per topic | selects, tables, dialogs, waits, etc. | topic-specific |

## Flows

```
F01 Open a topic from the hub
    S01 -> click chip or sidebar -> S02
    happy path clicks: 1
    edge: search with no matches, category filter, language switch mid-flow

F02 Complete form validation happy path
    S02(#forms) -> blank submit (error) -> fill valid -> success
    happy path clicks: ~4
    edge: reset clears success; multi-step exercise

F03 Practice login
    S02(#login) -> bad creds -> error -> learner/practice123 -> signed in -> sign out
    happy path clicks: ~5
    edge: role-based actions, session expiry

F04 Shopping cart totals
    S02(#store) -> add 2 notebooks + 1 pen -> ₹230 -> remove notebook -> ₹130 -> submit
    happy path clicks: ~6
    edge: empty cart disables submit
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| App header | brand + language | default | all |
| Category filter | all / forms / actions / dynamic / data | pressed, released | S01 |
| Topic chip | 4 category colors | default, hover, focus | S01 |
| Search field | single | empty, filled, no results | S01 |
| Stats pair | topics + exercises | filled | S01 sidebar |
| Roadmap card | checklist | static | S01 |
| Lab sidebar | grouped topic links | current | S02 |
| Exercise chips | 4 pastel accents | current | S02 |
| Expected callout | info | default | S02 |
| Primary button | solid navy | default, disabled, hover | fixtures |
| Text / password inputs | labeled | required, invalid, valid | forms, login |
| Reset exercise | secondary | default | S02 |

## Inferred data model

```
Category   id, name, colorRole, sort
           evidence: S01 sidebar + chip colors
           confidence: high

Topic      id (hash slug), category_id, title, instructions, exerciseCount
           evidence: 45 hash routes (#forms … #http-checks)
           confidence: high

Exercise   id, topic_id, title, steps, expectedResult, accent
           evidence: S02 exercise chips + expected callout
           confidence: high

Locale     code (en|es|ar), dir (ltr|rtl), strings
           evidence: language combobox
           confidence: high

CartLine   productId, name, unitPriceInr, qty   (client-only demo)
LoginSession username, role, signedInAt        (client-only demo)
```

Relationships: Category 1-n Topic, Topic 1-n Exercise. No server persistence on the original (client SPA).

## Feature matrix

See `features.csv`. Must: hub + lab shell + core fixtures; should: remaining interactive topics; could: full i18n parity for every string; skip: original branding/name.

## Out of scope (cannot or should not be cloned)

- Original name, logo, and “DFT” / Celestial Heart branding (rebrand as UTP Practice)
- Any server-side Selenium Grid / Jenkins the roadmap only *mentions*
- Scraping or copying their JS bundles

## Size

Screens ~6 patterns (1 hub + 1 lab shell + many fixtures), flows 4+, entities 5. Hard parts: 45 fixtures, i18n+RTL, waits/shadow DOM/iframe realism. Size: L (hub + shell first; fixtures iteratively).

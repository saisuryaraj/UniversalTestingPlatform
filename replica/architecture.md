# Architecture: UTP Practice Lab

Replaces the P0 dashboard UI with a client-side automation practice SPA. Backend/CLI of UTP remain for later; this slice does not need them.

## Stack

| layer | choice | why |
| --- | --- | --- |
| web app | React + TypeScript (Vite) already in repo | keep UTP frontend toolchain |
| routing | hash slugs (`#login`, `#forms`) | parity with practice targets |
| styling | CSS variables (tokens) | match pastel lab look without Tailwind install |
| i18n | small in-app dictionaries en/es/ar | mirrors language combobox + RTL |
| data | static `topics.ts` + client fixture state | original is a static SPA |
| persistence | none (sessionStorage optional for login/cookies labs) | demo only |

## Build order

1. Shell: header, hub, lab layout, hash routing, i18n
2. Vertical slice: Form validation + Practice login + Shopping cart
3. Remaining fixtures by category
4. Keep `features.csv` clone column updated

## Routes

- `#` / empty → Hub (S01)
- `#:topicId` → Lab (S02) for each topic id in the registry

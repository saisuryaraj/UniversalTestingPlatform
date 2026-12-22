# UTP practice lab

Client-side automation practice SPA. The FastAPI backend and CLI stay available for later platform work; this lab does not need them.

## Stack

| Layer | Choice |
| --- | --- |
| Web app | React + TypeScript (Vite) |
| Routing | Hash slugs (`#login`, `#forms`) |
| Styling | CSS variables |
| i18n | English, Spanish, Arabic with RTL |
| Data | Static topic registry and in-browser fixture state |

## Routes

- `#` or empty hash: topic hub
- `#topicId`: lab for that topic

## Local run

```powershell
cd frontend
npm install
npm run dev
```

Open http://127.0.0.1:5173

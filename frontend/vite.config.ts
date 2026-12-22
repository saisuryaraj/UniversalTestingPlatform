import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const repoBase = '/UniversalTestingPlatform/'

function stripBase(url: string | undefined, base: string): string {
  if (!url) return ''
  const path = url.split('?')[0]
  const prefix = base === '/' ? '' : base.replace(/\/$/, '')
  if (prefix && path.startsWith(prefix)) {
    return path.slice(prefix.length) || '/'
  }
  return path
}

function practiceStatus(base: string): Plugin {
  const handle = (url: string | undefined, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b: string) => void }) => {
    const path = stripBase(url, base)
    if (path.startsWith('/does-not-exist.png')) {
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end('Not found')
      return true
    }
    const match = path.match(/^\/practice\/status\/(\d+)/)
    if (!match) return false
    const code = Number(match[1])
    res.statusCode = code
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end(`Status ${code}`)
    return true
  }
  return {
    name: 'practice-status',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!handle(req.url, res)) next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!handle(req.url, res)) next()
      })
    },
  }
}

export default defineConfig(() => {
  const base = process.env.GITHUB_PAGES === 'true' ? repoBase : '/'
  return {
    base,
    plugins: [react(), practiceStatus(base)],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
        },
      },
    },
  }
})

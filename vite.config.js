import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function localApiProxyPlugin(env) {
  const witvaultKey = env.WITVAULT_API_KEY || env.VITE_PUBLIC_API_KEY || ''
  const web3formsKey = env.WEB3FORMS_ACCESS_KEY || env.VITE_WEB3FORMS_ACCESS_KEY || ''

  const registerMiddleware = (middlewares) => {
    middlewares.use('/api/witvault', async (req, res, next) => {
      if (req.method !== 'GET') return next()
      if (!witvaultKey) {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'WITVAULT_API_KEY is not configured in .env' }))
        return
      }
      try {
        const upstream = await fetch(
          `https://witvault-backend.onrender.com/api/apikeys/public/${encodeURIComponent(witvaultKey)}`,
          { headers: { Accept: 'application/json' } }
        )
        const text = await upstream.text()
        res.statusCode = upstream.status
        res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json')
        res.end(text)
      } catch {
        res.statusCode = 502
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Failed to reach upstream WitVault service' }))
      }
    })

    middlewares.use('/api/contact', (req, res, next) => {
      if (req.method !== 'POST') return next()
      if (!web3formsKey) {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ success: false, message: 'WEB3FORMS_ACCESS_KEY is not configured in .env' }))
        return
      }

      let rawBody = ''
      req.on('data', (chunk) => {
        rawBody += chunk
      })
      req.on('end', async () => {
        try {
          const parsed = JSON.parse(rawBody || '{}')
          const { access_key: _ignored, ...safeFields } = parsed
          const upstream = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              ...safeFields,
              access_key: web3formsKey,
            }),
          })
          const text = await upstream.text()
          res.statusCode = upstream.status
          res.setHeader('Content-Type', 'application/json')
          res.end(text)
        } catch {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Failed to forward form submission' }))
        }
      })
    })
  }

  return {
    name: 'local-api-proxy',
    configureServer(server) {
      registerMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      registerMiddleware(server.middlewares)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localApiProxyPlugin(env)],
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react/jsx-dev-runtime', '@vercel/analytics/react', 'papaparse', 'xlsx'],
    },
  }
})

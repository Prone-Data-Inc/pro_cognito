// Serves the /api/*.js Vercel functions during `npm run dev`, so no Vercel CLI is needed.
const ROUTES = new Set(['send-code', 'register'])

export default function devApi() {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const route = req.url.split('?')[0].slice(1)
        if (!ROUTES.has(route)) return next()
        try {
          let raw = ''
          for await (const chunk of req) raw += chunk
          req.body = raw ? JSON.parse(raw) : {}
          res.status = (code) => ((res.statusCode = code), res)
          res.json = (data) => {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
          }
          const { default: handler } = await server.ssrLoadModule(`/api/${route}.js`)
          await handler(req, res)
        } catch (error) {
          console.error(error)
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Server error' }))
        }
      })
    },
  }
}

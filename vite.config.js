import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import devApi from './dev-api.js'

export default defineConfig(({ mode }) => {
  // Expose .env values (including server-only ones) to the local API handlers.
  // Vite restarts in the same process when .env changes, and loadEnv prefers variables that already exist,
  // so first remove the ones added last time or the old values would win.
  for (const key of globalThis.dotenvKeys ?? []) delete process.env[key]
  const env = loadEnv(mode, process.cwd(), '')
  globalThis.dotenvKeys = Object.keys(env).filter((key) => !(key in process.env))
  Object.assign(process.env, env)

  return { plugins: [react(), devApi()] }
})

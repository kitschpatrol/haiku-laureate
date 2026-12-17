import { defineConfig } from 'vitest/config'

// Takes precedence over vite.config.ts, so the Cloudflare plugin there only
// applies to the Worker build and the tests run in plain Node
export default defineConfig({})

import { bindings, defineConfig, triggers } from 'cf/config'

export default defineConfig({
	worker: {
		compatibilityDate: '2026-12-17',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint: 'cloudflare/worker.ts',
		env: {
			// eslint-disable-next-line ts/naming-convention -- Binding name must match the Worker's env key
			FLICKR_API_KEY: bindings.secret(),
		},
		name: 'haiku-laureate',
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.fetch({
				pattern: 'frontiernerds.com/api/haiku-laureate*',
			}),
		],
	},
})

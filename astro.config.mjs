// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://pygo-docs.vercel.app',
	integrations: [
		starlight({
			title: 'PyGo',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/PyGo-Labs/pygo-framework' },
				{ icon: 'x.com', label: 'Twitter', href: 'https://twitter.com/pygo_framework' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/pygo' },
			],
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				'es': {
					label: 'Español',
					lang: 'es',
				},
			},
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Welcome', slug: 'guides/welcome' },
						{ label: 'Getting Started', slug: 'guides/getting-started' },
						{ label: 'Installation', slug: 'guides/installation' },
						{ label: 'Architecture', slug: 'guides/architecture' },
						{ label: 'Core Concepts', slug: 'guides/core-concepts' },
					],
				},
				{
					label: 'API Reference',
					items: [
						{ label: 'CLI Reference', slug: 'reference/cli' },
						{ label: 'Configuration', slug: 'reference/configuration' },
						{ label: 'Runtime API', slug: 'reference/runtime-api' },
					],
				},
				{
					label: 'Resources',
					items: [
						{ label: 'GitHub Repository', link: 'https://github.com/PyGo-Labs/pygo-framework' },
						{ label: 'Report an Issue', link: 'https://github.com/PyGo-Labs/pygo-framework/issues' },
					],
				},
			],
			customCss: ['./src/styles/global.css'],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	publicDir: './public',
});

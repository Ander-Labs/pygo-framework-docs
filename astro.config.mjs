// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'PyGo Framework',
			logo: {
				src: 'favicon.svg',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Ander-Labs/pygo-framework' },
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
					label: 'Features',
					items: [
						{ label: 'Enum Types', slug: 'features/enum' },
						{ label: 'ForeignKey & JOINs', slug: 'features/foreignkey' },
						{ label: 'Array[T]', slug: 'features/array' },
						{ label: 'Map[K]V', slug: 'features/map' },
						{ label: 'Optional', slug: 'features/optional' },
						{ label: 'UUID, Email, DateTime', slug: 'features/scalars' },
					],
				},
				{
					label: 'API Reference',
					items: [
						{ label: 'CLI Reference', slug: 'reference/cli' },
						{ label: 'Configuration', slug: 'reference/configuration' },
						{ label: 'Runtime API', slug: 'reference/runtime-api' },
						{ label: 'Transpiler API', slug: 'reference/transpiler-api' },
					],
				},
				{
					label: 'Resources',
					items: [
						{ label: 'GitHub Repository', link: 'https://github.com/Ander-Labs/pygo-framework' },
						{ label: 'Report an Issue', link: 'https://github.com/Ander-Labs/pygo-framework/issues' },
						{ label: 'PyGo Framework', link: 'https://github.com/Ander-Labs/pygo-framework' },
					],
				},
			],
			customCss: ['./src/styles/global.css'],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});

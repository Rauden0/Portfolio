import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import UnoCSS from 'unocss/vite';

const base = '/Portfolio';

export default defineConfig(({ mode }) => ({
	plugins: [
		UnoCSS(),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter({ fallback: '404.html' }),
			alias: {
				$lib: './src/lib',
				'@data': './src/lib/data',
				'@components': './src/lib/components',
				'@md': './src/lib/md',
				'@stores': './src/lib/stores',
				'@utils': './src/lib/utils'
			},
			paths: {
				base: mode === 'production' ? base : '',
				relative: false
			}
		})
	]
}));

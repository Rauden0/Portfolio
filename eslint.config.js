import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
	{ ignores: ['build/', '.svelte-kit/', 'node_modules/'] },
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } }
	},
	{
		files: ['**/*.svelte'],
		languageOptions: { parserOptions: { parser: ts.parser } }
	},
	{
		// TypeScript already reports undefined names, and no-undef does not know its types.
		files: ['**/*.ts', '**/*.svelte'],
		rules: { 'no-undef': 'off' }
	},
	{
		files: ['**/*.svelte'],
		rules: {
			// Links are prefixed with `base` from $lib/utils/base, which already uses resolve().
			'svelte/no-navigation-without-resolve': 'off',
			// Does not understand reactive `$:` blocks and reports state that the template reads.
			'no-useless-assignment': 'off'
		}
	}
);

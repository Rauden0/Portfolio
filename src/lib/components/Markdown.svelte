<script lang="ts" context="module">
	import { gfmHeadingId } from 'marked-gfm-heading-id';
	import { marked } from 'marked';

	marked.use(gfmHeadingId());
	marked.use({ mangle: false });
</script>

<script lang="ts">
	import Prism from 'prismjs';
	import 'prismjs/components/prism-typescript';
	import 'prismjs/themes/prism-tomorrow.css';
	import { afterUpdate } from 'svelte';

	let container: HTMLDivElement;

	/** Markdown from src/lib/data only: it is rendered without sanitizing. */
	export let content: string;

	$: html = marked.parse(content);

	afterUpdate(() => Prism.highlightAllUnder(container));
</script>

<div bind:this={container} class="markdown-container">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html html}
</div>

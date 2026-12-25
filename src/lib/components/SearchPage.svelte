<script lang="ts">
	import { createEventDispatcher, onMount } from 'svelte';
	import CommonPage from './CommonPage.svelte';
	import Input from './Input/Input.svelte';
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { base } from '$lib/utils/base';

	export let title = 'Title';
	export let search = '';
	let searchInput: Input;

	const dispatch = createEventDispatcher();

	let mounted = false;

	$: {
		dispatch('search', { search: search.trim().toLowerCase() });
	}

	$: {
		if (browser && mounted) {
			let searchParams = new URLSearchParams(window.location.search);

			if (search) {
				searchParams.set('q', search);
			} else {
				searchParams.delete('q');
			}

			const params = searchParams.toString();
			const url = `${window.location.pathname}${params ? `?${params}` : ''}`;

			const state = window.history.state;

			window.history.replaceState(state, '', url);

			if (page.url.pathname.startsWith(`${base}/search`)) {
				if (searchInput) {
					searchInput.focus();
				}
			}
		}
	}

	onMount(() => {
		let searchParams = new URLSearchParams(window.location.search);

		search = searchParams.get('q') ?? '';
		mounted = true;
	});
</script>

<CommonPage {title}>
	<div class="w-100% row">
		<Input bind:this={searchInput} bind:value={search} placeholder="Search..." />
	</div>
	<div class="w-100% col flex-1">
		<slot />
	</div>
</CommonPage>

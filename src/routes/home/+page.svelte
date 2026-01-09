<script lang="ts">
	import { pushState } from '$app/navigation';
	import { page } from '$app/state';

	import Header from '$lib/components/layout/header.svelte';
	import Footer from '$lib/components/layout/footer.svelte';
	import Modal from '$lib/components/layout/modal.svelte';

	import Logo from '$lib/assets/logo.svg?component';

	import MovieIcon from 'phosphor-icons-svelte/IconFilmSlateDuotone.svelte';
	import SeriesIcon from 'phosphor-icons-svelte/IconTelevisionDuotone.svelte';
	import BookIcon from 'phosphor-icons-svelte/IconBookDuotone.svelte';
	import GameIcon from 'phosphor-icons-svelte/IconGameControllerDuotone.svelte';
	import PlusCircle from 'phosphor-icons-svelte/IconPlusCircleDuotone.svelte';
	import { resolve } from '$app/paths';

	const LISTS = [
		{
			movies: [
				{
					title: 'Estrelas Além do Tempo',
					rank: 1
				},
				{
					title: 'A Chegada',
					rank: 2
				},
				{
					title: 'Interestelar',
					rank: 3
				}
			],
			series: [
				{
					title: 'Dark',
					rank: 1
				},
				{
					title: 'Stranger Things',
					rank: 2
				},
				{
					title: 'The Witcher',
					rank: 3
				}
			],
			books: [
				{
					title: '1984',
					rank: 1
				},
				{
					title: 'Brave New World',
					rank: 2
				},
				{
					title: 'Fahrenheit 451',
					rank: 3
				}
			],
			games: [
				{
					title: 'The Legend of Zelda: Breath of the Wild',
					rank: 1
				},
				{
					title: 'God of War',
					rank: 2
				},
				{
					title: 'Red Dead Redemption 2',
					rank: 3
				}
			]
		}
	];

	const ICONS = {
		movies: MovieIcon,
		series: SeriesIcon,
		books: BookIcon,
		games: GameIcon
	};

	function showModal(content: 'movie' | 'series' | 'book' | 'game', slug: string) {
		switch (content) {
			case 'movie':
				pushState(resolve(`/movie/${slug}`), {
					showModal: true
				});
				break;
			case 'series':
				pushState(resolve(`/series/${slug}`), {
					showModal: true
				});
				break;
			// case 'book':
			// 	pushState(resolve(`/book/${slug}`), {
			// 		showModal: true
			// 	});
			// 	break;
			// case 'game':
			// 	pushState(resolve(`/game/${slug}`), {
			// 		showModal: true
			// 	});
			// 	break;
		}
	}
</script>

<Header />

<main
	class="flex min-h-[calc(100vh-72px)] flex-col gap-12 bg-[radial-gradient(ellipse_50.00%_50.00%_at_50.00%_50.00%,rgba(93,10,144,0.25)_0%,rgba(19.96,18.28,18.28,0.25)_100%)] px-6 py-12 lg:px-16 xl:px-32"
>
	<Logo class="mx-auto w-56 text-foreground" />
	<ul class="flex flex-col items-start justify-center gap-6 md:flex-row">
		{#each LISTS as list (list)}
			{#each Object.entries(list) as [category, items] (category)}
				<div class="flex w-full flex-col items-center justify-center gap-6">
					<div class="flex w-full items-center justify-center gap-4">
						<svelte:component
							this={ICONS[category as keyof typeof ICONS]}
							class="h-6 w-6 text-foreground"
						/>
						<span class="font-display text-2xl font-bold">Meus {category}</span>
					</div>
					<ul class="flex w-full flex-col items-center justify-center gap-3">
						{#each items as item (item.title)}
							<button
								class="flex w-full flex-row items-center justify-center rounded-xl border border-border bg-card px-6 py-3 transition-colors hover:bg-popover/50"
								onclick={() =>
									showModal(
										'movie',
										item.title.replace(/\s+/g, '-').toLowerCase()
									)}
							>
								<span class="mr-4 font-display text-lg font-black"
									>{item.rank}º</span
								>
								<p class="w-full text-center font-body font-medium">{item.title}</p>
							</button>
						{/each}
						<button
							class="flex w-full flex-row items-center justify-center rounded-xl border border-border bg-card bg-[radial-gradient(ellipse_50.05%_2312.44%_at_50.05%_50.98%,#2C0742_0%,#1B0A25_39%,#1A1A1A_100%)] px-6 py-3 text-primary-foreground transition-transform hover:scale-[1.02]"
						>
							<PlusCircle class="h-4 w-4" />
						</button>
					</ul>
				</div>
			{/each}
		{/each}
	</ul>
</main>

<Footer />

{#if page.state.showModal}
	<Modal close={() => history.back()} />
{/if}

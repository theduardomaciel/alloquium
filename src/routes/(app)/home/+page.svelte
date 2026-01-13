<script lang="ts">
	import { pushState } from '$app/navigation';
	import { page } from '$app/state';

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

<div
	class="pointer-events-none absolute top-0 left-0 -z-10 h-full w-full bg-radial-(--home-gradient) opacity-20 select-none"
></div>

<main
	class="z-10 flex min-h-[calc(100vh-150px)] flex-col items-center justify-center gap-12 pb-12 lg:py-12"
>
	<Logo class="container mx-auto h-20 w-full text-foreground md:h-32" />
	<ul
		class="container flex w-full snap-x snap-mandatory grid-cols-2 flex-row items-start justify-start gap-6 gap-y-12 overflow-x-auto scroll-smooth [scrollbar-width:none] max-sm:max-w-400 max-sm:px-8 md:grid md:snap-none md:overflow-x-visible lg:flex [&::-webkit-scrollbar]:hidden"
	>
		{#each LISTS as list (list)}
			{#each Object.entries(list) as [category, items] (category)}
				<div
					class="flex w-[calc(100vw-4rem)] shrink-0 snap-center flex-col items-center justify-center gap-6 md:w-full md:shrink"
				>
					<div class="flex w-full items-center justify-center gap-4">
						<svelte:component
							this={ICONS[category as keyof typeof ICONS]}
							class="h-6 w-6 text-foreground"
						/>
						<span class="line-clamp-1 font-display text-2xl font-bold"
							>Meus {category}</span
						>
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
								<p class="line-clamp-1 w-full text-center font-body font-medium">
									{item.title}
								</p>
							</button>
						{/each}
						<button
							class="flex w-full flex-row items-center justify-center rounded-xl border border-border bg-accent px-6 py-3 text-accent-foreground transition-transform hover:scale-[1.02]"
						>
							<PlusCircle class="h-4 w-4" />
						</button>
					</ul>
				</div>
			{/each}
		{/each}
	</ul>
</main>

{#if page.state.showModal}
	<Modal close={() => history.back()} />
{/if}

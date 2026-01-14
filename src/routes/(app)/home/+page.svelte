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
	import Stars from '$lib/components/rating-stars.svelte';

	import ClockCounterwise from 'phosphor-icons-svelte/IconClockCounterClockwiseDuotone.svelte';
	import ArrowSquareOut from 'phosphor-icons-svelte/IconArrowSquareOutDuotone.svelte';
	import Button from '$lib/components/ui/button/button.svelte';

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

	const TAGS = ['Ficção Científica', 'Drama', 'Aventura', 'Suspense', 'Fantasia'];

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

{#snippet review()}
	<div
		class="relative grid max-h-[80vh] w-full max-w-[80vw] grid-cols-1 flex-row gap-12 overflow-y-auto scroll-smooth rounded-2xl bg-background py-12 shadow-lg md:grid-cols-[1fr_24rem] md:px-12"
	>
		<div class="z-50 flex h-full w-full min-w-0 flex-1 grow flex-col justify-between gap-6">
			<header class="z-30 flex w-full flex-col items-start justify-start gap-4">
				<img
					src="https://lightbox-prod.imgix.net/images/assets/TITLE_TREATMENT_mac_sh_175379_B9EB456C-8B9C-4879-91597F882A2CE439.png"
					class="w-full px-6 md:max-w-lg md:px-0"
					alt="A Murder At The End of The World"
				/>
				<div
					class="flex w-full flex-row items-center justify-start gap-4 overflow-x-auto scroll-smooth px-6 pr-0 [scrollbar-width:none] md:px-0 [&::-webkit-scrollbar]:hidden"
				>
					<span>2023</span>
					<div class="flex h-1 min-w-1 rounded-full bg-foreground"></div>
					<ul class="flex flex-row items-center justify-start gap-4">
						{#each TAGS as tag (tag)}
							<li class="text-nowrap">{tag}</li>
						{/each}
					</ul>
				</div>
			</header>
			<div class="flex flex-col items-start justify-start gap-2 px-6 text-foreground md:px-0">
				<h6 class="font-body text-lg font-semibold">Sua Resenha</h6>
				<p class="font-sans text-base">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed mollis dolor eget
					scelerisque egestas. Interdum et malesuada fames ac ante ipsum primis in
					faucibus. Fusce eget metus commodo, venenatis nunc nec, luctus ipsum...
				</p>
				<Stars rating={4} maxStars={5} />
			</div>
			<div class="flex flex-col items-start justify-start gap-2 px-6 text-foreground md:px-0">
				<div
					class="flex w-full flex-row items-center justify-start gap-3 rounded-md bg-popover px-5 py-4"
				>
					<ClockCounterwise class="mr-2 inline h-5 min-w-5 text-foreground/70" />
					<p class="font-display leading-[110%]">
						Assistido pela última vez em março de 2023
					</p>
				</div>
				<div
					class="flex w-full flex-row items-center justify-start gap-3 rounded-md bg-popover px-5 py-4"
				>
					<ClockCounterwise class="mr-2 inline h-5 min-w-5 text-foreground/70" />
					<p class="font-display leading-[110%]">
						Já foi reassistido <strong>5 vezes</strong>
					</p>
				</div>
				<Button
					class="h-12 w-full justify-between font-display font-semibold"
					size="lg"
					variant="default"
				>
					Ver página
					<ArrowSquareOut class="h-4 w-4" />
				</Button>
			</div>
		</div>
		<img
			src="https://a.ltrbxd.com/resized/film-poster/1/0/8/9/5/2/7/1089527-a-murder-at-the-end-of-the-world-0-2000-0-3000-crop.jpg?v=d7b894a484"
			alt="A Murder At The End Of The World"
			class="relative z-0 hidden h-full min-w-0 rounded-lg object-contain opacity-100 md:block"
		/>
	</div>
{/snippet}

{#if page.state.showModal}
	<Modal close={() => history.back()} customContent={review} />
{/if}

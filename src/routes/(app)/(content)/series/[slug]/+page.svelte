<script lang="ts">
	import { Rating } from '$lib/data';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	import Rate0 from '$lib/assets/rating/AdvisoryL.svg?component';
	import Rate6 from '$lib/assets/rating/Advisory6.svg?component';
	import Rate12 from '$lib/assets/rating/Advisory12.svg?component';
	import Rate16 from '$lib/assets/rating/Advisory16.svg?component';
	import Rate18 from '$lib/assets/rating/Advisory18.svg?component';

	import ClockCounterwise from 'phosphor-icons-svelte/IconClockCounterClockwiseDuotone.svelte';
	import ArrowRight from 'phosphor-icons-svelte/IconArrowRightFill.svelte';
	import FilmSlate from 'phosphor-icons-svelte/IconFilmSlateDuotone.svelte';
	import ShareNetwork from 'phosphor-icons-svelte/IconShareNetworkDuotone.svelte';

	import { Button } from '$lib/components/ui/button';
	import Card from '$lib/components/card.svelte';

	const ratingMap: Record<
		string,
		{
			icon: typeof Rate0;
			alt: string;
		}
	> = {
		[Rating.Rate0]: {
			icon: Rate0,
			alt: 'Livre para todos os públicos'
		},
		[Rating.Rate6]: {
			icon: Rate6,
			alt: 'Não recomendado para menores de 6 anos'
		},
		[Rating.Rate12]: {
			icon: Rate12,
			alt: 'Não recomendado para menores de 12 anos'
		},
		[Rating.Rate16]: {
			icon: Rate16,
			alt: 'Não recomendado para menores de 16 anos'
		},
		[Rating.Rate18]: {
			icon: Rate18,
			alt: 'Não recomendado para menores de 18 anos'
		}
	};

	const countryMap: Record<
		string,
		{
			icon: string;
			name: string;
		}
	> = {
		US: {
			icon: '🇺🇸',
			name: 'United States'
		},
		BR: {
			icon: '🇧🇷',
			name: 'Brazil'
		},
		UK: {
			icon: '🇬🇧',
			name: 'United Kingdom'
		},
		CA: {
			icon: '🇨🇦',
			name: 'Canada'
		},
		FR: {
			icon: '🇫🇷',
			name: 'France'
		},
		DE: {
			icon: '🇩🇪',
			name: 'Germany'
		},
		JP: {
			icon: '🇯🇵',
			name: 'Japan'
		},
		IN: {
			icon: '🇮🇳',
			name: 'India'
		}
	};
</script>

<main
	class="z-10 container flex min-h-[calc(100vh-150px)] flex-col items-center justify-center gap-6 pb-12 lg:py-12"
>
	<section class="flex flex-col items-start justify-start gap-4">
		<img
			src={data.series.titleUrl}
			alt={data.series.title}
			class="w-full font-display text-4xl font-bold md:max-w-lg"
		/>
		<div
			class="flex w-full flex-row flex-wrap items-center justify-start gap-3 text-sm text-foreground"
		>
			{#if data.series.rating}
				{@const ratingInfo = ratingMap[data.series.rating]}
				<ratingInfo.icon class="h-4 w-4" />
			{/if}
			<span class="font-body">
				Série de {data.series.releasedAt.split('-')[0]} &bull; {data.series.episodesCount} episódios
			</span>
			<span class="font-sans">
				Dirigido por
				{#each Object.values(data.series.directors) as director, index (director.name)}
					<a
						href={director.url}
						target="_blank"
						rel="noopener noreferrer"
						class="underline-offset-4 hover:underline"
						>{director.name}{index < Object.values(data.series.directors).length - 1
							? ','
							: ''}</a
					>
				{/each}
			</span>
		</div>
		<div class="flex flex-col items-start justify-start gap-2 font-sans">
			<h6 class="text-sm font-bold uppercase">SINOPSE</h6>
			<p class="max-w-3xl text-foreground/80">{data.series.description}</p>
		</div>
		<div class="flex flex-col items-start justify-start gap-2">
			<h6 class="font-sans text-sm font-bold uppercase">Gêneros</h6>
			<ul class="flex w-full flex-row flex-wrap items-center justify-start gap-3">
				{#each data.series.genres as genre (genre)}
					<span
						class="inline-block rounded-sm border border-border bg-card px-4 py-1.5 font-display text-sm font-medium text-foreground"
						>{genre}</span
					>
				{/each}
			</ul>
		</div>
		<div class="flex flex-col items-start justify-start gap-2">
			<h6 class="font-sans text-sm font-bold uppercase">País de Origem</h6>
			<ul class="flex w-full flex-row flex-wrap items-center justify-start gap-3">
				{#each data.series.countries as country (country)}
					<span
						class="inline-block rounded-sm border border-border bg-card px-4 py-1.5 font-display text-sm font-medium text-foreground"
						><span class="mr-2">{countryMap[country].icon}</span>
						{countryMap[country].name}</span
					>
				{/each}
			</ul>
		</div>
		<div class="flex w-full flex-col items-start justify-start gap-4">
			<div
				class="flex w-full flex-row items-center justify-start gap-3 rounded-md bg-card px-5 py-4"
			>
				<ClockCounterwise class="mr-2 inline h-5 min-w-5 text-foreground/70" />
				<p class="font-display leading-[110%]">
					Assistido pela última vez em março de 2023
				</p>
			</div>
			<div class="flex w-full flex-row items-center justify-between gap-3">
				<div
					class="flex w-full flex-row items-center justify-start gap-3 rounded-md bg-card px-5 py-3"
				>
					<ClockCounterwise class="mr-2 inline h-5 min-w-5 text-foreground/70" />
					<p class="font-display leading-[110%]">
						Já foi reassistido <strong>5 vezes</strong>
					</p>
				</div>
				<button
					class="rounded-md bg-card px-6 py-4 outline outline-border transition-colors duration-75 hover:bg-popover"
				>
					-
				</button>
				<button
					class="rounded-md bg-card px-6 py-4 outline outline-border transition-colors duration-75 hover:bg-popover"
				>
					+
				</button>
			</div>
			<div class="flex w-full flex-row items-center justify-between gap-4">
				<Button
					class="h-12 flex-1 justify-between font-display font-semibold"
					size="lg"
					variant="default"
				>
					Ver sua resenha
					<ArrowRight class="h-4 w-4" />
				</Button>
				<Button class="h-12 w-12" size="icon-lg" variant="default">
					<ShareNetwork class="h-4 w-4" />
				</Button>
			</div>
		</div>
	</section>
	<Card
		header={{
			title: 'Detalhes da Série',
			icon: ArrowRight,
			href: '#'
		}}
		items={[
			{ label: 'Episódios', value: { label: data.series.episodesCount.toString() } },
			{
				label: 'Tempo total assistido',
				value: { label: `${data.series.viewingTime.total} minutos` }
			},
			{
				label: 'Média por episódio',
				value: { label: `${data.series.viewingTime.averagePerEpisode} minutos` }
			}
		]}
	/>

	<Card
		header={{
			title: 'Assistir trailer',
			titleIcon: FilmSlate,
			icon: ArrowRight,
			href: 'https://www.youtube.com/watch?v=tjYQlN6L18M'
		}}
		description="Disponível para streaming em"
		items={[
			{
				label: 'Hulu',
				image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Hulu_logo_%282017%29.svg/2560px-Hulu_logo_%282017%29.svg.png',
				value: { label: 'Assistir', url: 'https://www.hulu.com/' }
			},
			{
				label: 'Disney+',
				image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg',
				value: { label: 'Assistir', url: 'https://www.disneyplus.com/' }
			}
		]}
	/>
</main>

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
	import Heart from 'phosphor-icons-svelte/IconHeartDuotone.svelte';

	import { Button } from '$lib/components/ui/button';
	import Card from '$lib/components/card.svelte';
	import Ranking from '$lib/components/ranking.svelte';
	import RatingStars from '$lib/components/rating-stars.svelte';
	import Avatar from '$lib/components/ui/avatar/avatar.svelte';
	import { AvatarImage } from '$lib/components/ui/avatar';
	import AvatarFallback from '$lib/components/ui/avatar/avatar-fallback.svelte';
	import RankingLabel from '$lib/components/ranking-label.svelte';
	import { cn } from '$lib/utils';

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

{#snippet cards()}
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

	<Card
		header={{
			title: 'Avaliação da Crítica'
		}}
		items={[
			{
				label: 'IMDb',
				icon: 'imdb',
				value: { label: '7.8' }
			},
			{
				label: 'Rotten Tomatoes',
				icon: 'rotten-tomatoes',
				value: { label: '85%' }
			}
		]}
	/>

	<Card
		header={{
			title: 'Tempo de Exibição'
		}}
		items={[
			{
				label: 'Média por episódio',
				value: { label: '42m' }
			},
			{
				label: 'Total',
				value: { label: '7h45m' }
			}
		]}
	/>
{/snippet}

<div class="pointer-events-none absolute top-0 left-0 -z-10 h-128 w-full select-none">
	<img
		src="https://a.ltrbxd.com/resized/sm/upload/aj/5c/su/0p/a%20murder-1200-1200-675-675-crop-000000.jpg?v=4b8ac763e9"
		alt=""
		class="z-10 h-full w-full object-cover"
	/>
	<div
		class="absolute top-0 left-0 z-20 h-full w-full bg-linear-to-b from-background/35 to-background"
	></div>
</div>

<main
	class="z-10 container flex min-h-[calc(100vh-150px)] flex-col items-start justify-center gap-6 pt-24 pb-12 md:flex-row md:gap-14 lg:pt-64"
>
	<!-- Streaming and ratings -->
	<section class="hidden w-1/3 flex-col items-start justify-start gap-6 md:flex">
		<img src={data.series.posterUrl} class="hidden rounded-lg md:block" alt="Series poster" />
		{@render cards()}
	</section>

	<!-- #region Basic info + Cards -->
	<div class="flex flex-col items-start justify-start gap-6 md:gap-9">
		<section class="flex flex-col items-start justify-start gap-4">
			<img
				src={data.series.titleUrl}
				alt={data.series.title}
				class="w-full font-display text-4xl font-bold md:max-w-lg lg:max-w-xl"
			/>
			<div
				class="flex w-full flex-col flex-wrap items-start justify-start gap-3 text-sm text-nowrap text-foreground md:flex-row md:items-center md:text-base"
			>
				<div class="flex flex-row items-center justify-start gap-3">
					{#if data.series.rating}
						{@const ratingInfo = ratingMap[data.series.rating]}
						<ratingInfo.icon class="h-4 w-4" />
					{/if}
					<span class="font-body">
						Série de {data.series.releasedAt.split('-')[0]}
					</span>
				</div>
				<div class="hidden h-1 min-w-1 rounded-full bg-foreground md:block"></div>
				<span class="flex flex-row flex-wrap gap-1 font-sans">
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
			<div class="grid w-full grid-cols-6 flex-row items-start justify-between gap-4 md:flex">
				<div
					class="col-span-4 flex w-full flex-col items-start justify-start gap-2 font-sans"
				>
					<h6 class="text-sm font-bold uppercase">SINOPSE</h6>
					<p class="w-full text-base text-foreground/80">{data.series.description}</p>
				</div>

				<div class="relative col-span-2 block object-cover">
					<img
						src={data.series.posterUrl}
						alt={data.series.title}
						class={cn('rounded-md object-cover md:hidden', {
							'mb-12': data.series.description && data.series.description.length > 300
						})}
					/>
					{#if data.series.description && data.series.description.length > 300}
						<Ranking class="absolute -bottom-6 left-1/2 -translate-x-1/2" />
					{/if}
				</div>
			</div>
			{#if data.series.description && data.series.description.length <= 300}
				<div class="flex w-full flex-row items-center justify-between lg:hidden">
					<h6 class="font-sans text-sm font-bold uppercase">Seu Rank</h6>
					<Ranking direction="horizontal" size="medium" />
				</div>
			{/if}
			<div class="flex flex-row flex-wrap items-center justify-between gap-6">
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
						class="flex h-14 w-full flex-row items-center justify-start gap-3 rounded-md bg-card px-5"
					>
						<ClockCounterwise class="mr-2 inline h-5 min-w-5 text-foreground/70" />
						<p class="font-display leading-[110%]">
							Já foi reassistido <strong>5 vezes</strong>
						</p>
					</div>
					<button
						class="aspect-square h-14 rounded-md bg-card px-2 text-2xl outline outline-border transition-colors duration-75 hover:bg-popover"
					>
						-
					</button>
					<button
						class="aspect-square h-14 rounded-md bg-card px-2 text-2xl outline outline-border transition-colors duration-75 hover:bg-popover"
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
		<!-- #endregion -->

		<!-- Streaming and ratings -->
		<section class="flex w-full flex-col items-start justify-start gap-6 md:hidden">
			{@render cards()}
		</section>

		<!-- User reviews -->
		<div class="flex w-full flex-col items-start justify-start gap-6 font-sans">
			<h6 class="w-full border-b border-border pb-2 text-sm font-bold uppercase">
				AVALIAÇÕES
			</h6>
			<ul class="flex w-full flex-col items-start justify-start gap-8">
				{#each data.series.userReviews as review (review.id)}
					{@const daysAgo = Math.floor(
						(new Date().getTime() - new Date(review.reviewDate).getTime()) /
							(1000 * 60 * 60 * 24)
					)}
					<div class="flex flex-row items-start justify-between gap-4">
						<!-- User image -->
						<div class="relative">
							<Avatar class="h-11 w-11 rounded-lg">
								<AvatarImage src={review.user.imageUrl} alt={review.user.name} />
								<AvatarFallback class="rounded-lg"
									>{review.user.name.charAt(0)}</AvatarFallback
								>
							</Avatar>
							<RankingLabel
								class="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-50"
								size="small"
								label={`${review.rank}º`}
							/>
						</div>
						<div class="flex flex-col items-start justify-start gap-3">
							<div class="flex flex-col items-start justify-start gap-1">
								<p>Avaliação por {review.user.name}</p>
								<RatingStars rating={review.rating} size="small" />
							</div>
							<p class="max-w-3xl text-foreground/80">{review.comment}</p>
							<div class="flex w-full flex-row items-center justify-between gap-4">
								<div class="flex flex-row items-center justify-start gap-3 text-sm">
									<button
										class="flex flex-row items-center justify-start gap-2 font-body font-bold opacity-50 transition-transform duration-75 hover:scale-105 hover:opacity-100"
									>
										<Heart class="h-4 w-4 text-foreground" />
										Curtir
									</button>
									<span>{review.likes} curtidas</span>
								</div>
								<span class="text-sm">há {daysAgo} dias</span>
							</div>
						</div>
					</div>
				{/each}
			</ul>
		</div>
	</div>

	<!-- Ranking -->
	<section class="relative hidden max-w-1/3 items-start justify-center lg:flex">
		<Ranking
			class="absolute -top-12 left-1/2 -translate-x-1/2 md:static md:translate-x-0"
			direction="vertical"
			size="large"
		/>
	</section>
</main>

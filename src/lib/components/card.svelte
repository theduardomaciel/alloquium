<script lang="ts">
	import { cn } from '$lib/utils';
	import type { Component } from 'svelte';
	import type { ClassValue, SVGAttributes } from 'svelte/elements';

	import RottenTomatoesIcon from '$lib/assets/icons/rotten-tomatoes.svg?component';
	import IMDbIcon from '$lib/assets/icons/imdb.svg?component';

	type $$ComponentProps = {
		class?: ClassValue;
	};

	interface CardProps {
		header: {
			title: string;
			titleIcon?: Component<$$ComponentProps, {}, ''>;
			icon?: Component<$$ComponentProps, {}, ''>;
			href?: string;
		};
		description?: string;
		items?: Array<{
			label: string;
			image?: string;
			icon?: string;
			value: {
				label: string;
				url?: string;
			};
		}>;
	}

	const iconsMap: Record<
		string,
		{
			icon: Component<SVGAttributes<SVGSVGElement>>;
		}
	> = {
		'rotten-tomatoes': {
			icon: RottenTomatoesIcon
		},
		imdb: {
			icon: IMDbIcon
		}
	};

	let { header, description, items }: CardProps = $props();
</script>

{#snippet headerContent()}
	<span class="flex flex-row items-center justify-start">
		{#if header.titleIcon}
			<header.titleIcon class="mr-4 h-6 w-6 text-foreground" />
		{/if}
		<h5 class="font-display text-lg font-bold text-foreground">
			{header.title}
		</h5>
	</span>
	{#if header.icon}
		<header.icon class="h-6 w-6 text-foreground" />
	{/if}
{/snippet}

<div
	class="flex w-full flex-col items-start justify-start overflow-hidden rounded-xl border border-border"
>
	<header
		class="flex w-full flex-row items-center justify-between border-b border-border bg-card"
	>
		{#if header.href}
			<a
				class={cn(
					'flex w-full flex-row items-center justify-between gap-3 px-6 py-4 transition-colors duration-200',
					{
						'hover:bg-popover': header.href
					}
				)}
				href={header.href ?? '#'}
			>
				{@render headerContent()}
			</a>
		{:else}
			<div class={cn('flex w-full flex-row items-center justify-between gap-3 px-6 py-4')}>
				{@render headerContent()}
			</div>
		{/if}
	</header>
	{#if description}
		<p class="w-full px-6 pt-6 font-sans text-base text-foreground">{description}</p>
	{/if}
	{#if items && items.length > 0}
		<ul class="flex w-full flex-col items-start justify-start gap-4 p-6">
			{#each items as item}
				<li class="flex w-full flex-row items-center justify-between">
					<div class="flex flex-row items-center justify-start gap-4">
						{#if item.image}
							<img
								src={item.image}
								alt={item.label}
								class="h-9 w-9 rounded-md border border-border bg-black object-contain p-1"
							/>
						{:else if item.icon && iconsMap[item.icon]}
							{@const iconComponent = iconsMap[item.icon]}
							<iconComponent.icon class="h-5 w-5" />
						{/if}
						<span class="font-body text-base font-bold text-foreground">
							{item.label}
						</span>
					</div>
					{#if item.value.url}
						<a
							href={item.value.url}
							class="rounded-md border border-border bg-card px-4 py-1 font-display text-sm font-medium text-foreground transition-colors duration-75 hover:bg-popover"
							>{item.value.label}</a
						>
					{:else}
						<span class="font-sans text-base font-normal text-foreground">
							{item.value.label}
						</span>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</div>

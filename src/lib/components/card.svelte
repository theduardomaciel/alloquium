<script lang="ts">
	import { cn } from '$lib/utils';
	import type { Component } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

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
			icon?: Component<$$ComponentProps, {}, ''>;
			value: {
				label: string;
				url?: string;
			};
		}>;
	}

	let { header, description, items }: CardProps = $props();
</script>

<div
	class="flex w-full flex-col items-start justify-start overflow-hidden rounded-xl border border-border"
>
	<header
		class="flex w-full flex-row items-center justify-between border-b border-border bg-card"
	>
		<a
			class={cn(
				'flex w-full flex-row items-center justify-between gap-3 px-6 py-4 transition-colors duration-200',
				{
					'hover:bg-popover': header.href
				}
			)}
			href={header.href ?? '#'}
		>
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
		</a>
	</header>
	{#if description}
		<p class="w-full px-6 pt-4 pb-2 font-sans text-base text-foreground">{description}</p>
	{/if}
	{#if items && items.length > 0}
		<ul class="flex w-full flex-col items-start justify-start divide-y divide-border">
			{#each items as item}
				<li class="flex w-full flex-row items-center justify-between px-6 py-4">
					<div class="flex flex-row items-center justify-start gap-4">
						{#if item.image}
							<img
								src={item.image}
								alt={item.label}
								class="h-9 w-9 rounded-md border border-border bg-black object-contain p-1"
							/>
						{:else if item.icon}
							<item.icon class="h-4 w-4" />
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
						<span class="font-display text-sm font-semibold text-foreground">
							{item.value.label}
						</span>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</div>

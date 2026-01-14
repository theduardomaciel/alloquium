<script lang="ts">
	import StarIconOutlined from 'phosphor-icons-svelte/IconStarRegular.svelte';
	import StarIconFilled from 'phosphor-icons-svelte/IconStarFill.svelte';
	import StartHalfIcon from 'phosphor-icons-svelte/IconStarHalfFill.svelte';
	import { cn } from '$lib/utils';

	let { rating = 0, maxStars = 5, size = 'default' } = $props();

	const fullStars = Math.floor(rating);
	const hasHalfStar = rating % 1 >= 0.5;
</script>

<div class="flex flex-row items-center justify-start gap-2">
	{#each Array(maxStars) as _, index (index)}
		{#if index < fullStars}
			<StarIconFilled
				class={cn('h-4 w-4 text-yellow-400', {
					'h-5 w-5': size === 'large',
					'h-3 w-3': size === 'small'
				})}
			/>
		{:else if index === fullStars && hasHalfStar}
			<StartHalfIcon
				class={cn('h-4 w-4 text-yellow-400', {
					'h-5 w-5': size === 'large',
					'h-3 w-3': size === 'small'
				})}
			/>
		{:else}
			<StarIconOutlined
				class={cn('h-4 w-4 text-yellow-400', {
					'h-5 w-5': size === 'large',
					'h-3 w-3': size === 'small'
				})}
			/>
		{/if}
	{/each}
	<span
		class={cn('font-display text-base font-normal', {
			'text-lg': size === 'large',
			'text-sm': size === 'small'
		})}
	>
		{rating} / {maxStars}
	</span>
</div>

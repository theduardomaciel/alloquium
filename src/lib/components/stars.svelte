<script lang="ts">
	import StarIconOutlined from 'phosphor-icons-svelte/IconStarRegular.svelte';
	import StarIconFilled from 'phosphor-icons-svelte/IconStarFill.svelte';

	let { rating = 0, maxStars = 5 } = $props();
</script>

<div class="flex flex-row items-center justify-start gap-2">
	{#each Array(maxStars) as _, index (index)}
		{#if index < rating}
			<StarIconFilled class="h-4 w-4 text-yellow-400" />
		{:else}
			<StarIconOutlined class="h-4 w-4 text-yellow-400" />
		{/if}
	{/each}
	<span class="font-display text-base font-normal">
		{rating} / {maxStars}
	</span>
</div>

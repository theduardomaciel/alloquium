<script>
	import { cn } from '$lib/utils';
	import TrophyIcon from 'phosphor-icons-svelte/IconTrophyDuotone.svelte';

	let { label, class: className = '', size = 'default' } = $props();
</script>

<div
	class={cn('flex -rotate-2 flex-row items-center justify-center gap-4', className, {
		'gap-2': size === 'small'
	})}
>
	<TrophyIcon
		class={cn('inline h-9 w-9', {
			'h-3 w-3': size === 'small'
		})}
	/>
	<span
		class={cn('font-display leading-none font-black', {
			'text-5xl': size === 'default',
			'text-sm': size === 'small'
		})}>{label}</span
	>
</div>

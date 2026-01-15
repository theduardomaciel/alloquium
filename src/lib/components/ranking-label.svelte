<script>
	import { cn } from '$lib/utils';
	import TrophyIcon from 'phosphor-icons-svelte/IconTrophyDuotone.svelte';

	let { label, class: className = '', size = 'large' } = $props();
</script>

<div
	class={cn('flex -rotate-2 flex-row items-center justify-center', className, {
		'gap-2': size === 'small',
		'gap-3': size === 'medium',
		'gap-6': size === 'large'
	})}
>
	<TrophyIcon
		class={cn('inline h-9 w-9', {
			'h-3 w-3': size === 'small',
			'h-6 w-6': size === 'medium',
			'h-24 w-24': size === 'large'
		})}
	/>
	<span
		class={cn('font-display leading-none font-black', {
			'text-9xl': size === 'large',
			'text-3xl': size === 'medium',
			'text-sm': size === 'small'
		})}>{label}</span
	>
</div>

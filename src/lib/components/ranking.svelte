<script>
	import { cn } from '$lib/utils';
	import CaretUpIcon from 'phosphor-icons-svelte/IconCaretUpDuotone.svelte';
	import RankingLabel from './ranking-label.svelte';

	let { class: className = '', direction = 'vertical', size = 'large' } = $props();
</script>

<div
	class={cn('flex flex-col items-center justify-center text-foreground', className, {
		'flex-row': direction === 'horizontal',
		'flex-col': direction === 'vertical',
		'space-y-1 space-x-3': size === 'medium',
		'space-y-2 space-x-4': size === 'large'
	})}
>
	<button>
		<CaretUpIcon
			class={cn('opacity-50 drop-shadow-lg drop-shadow-white/20', {
				'h-6 w-6': size === 'medium',
				'h-24 w-24': size === 'large'
			})}
		/>
	</button>
	<RankingLabel label="1º" {size} />
	<button>
		<CaretUpIcon
			class={cn('rotate-180', {
				'h-6 w-6': size === 'medium',
				'h-24 w-24': size === 'large'
			})}
		/>
	</button>
</div>

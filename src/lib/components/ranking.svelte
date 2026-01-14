<script>
	import { cn } from '$lib/utils';
	import CaretUpIcon from 'phosphor-icons-svelte/IconCaretUpDuotone.svelte';
	import RankingLabel from './ranking-label.svelte';

	let { class: className = '' } = $props();
</script>

<div class={cn('flex flex-col items-center justify-center text-foreground', className)}>
	<button>
		<CaretUpIcon class="h-9 w-9 drop-shadow-lg drop-shadow-white/50" />
	</button>
	<RankingLabel label="1º" />
	<button>
		<CaretUpIcon class="h-9 w-9 rotate-180" />
	</button>
</div>

<script lang="ts">
	import { Input } from '$lib/components/ui/input/index.js';
	import { cn } from '$lib/utils';

	import IconMagnifyingGlassDuotone from 'phosphor-icons-svelte/IconMagnifyingGlassDuotone.svelte';

	let { className } = $$props;
</script>

<div class="relative flex">
	<IconMagnifyingGlassDuotone class="absolute top-1/2 left-4 -translate-y-1/2" />
	<Input
		type="text"
		placeholder="Pesquisar conteúdo"
		class={cn('rounded-full border-foreground pl-11 text-sm', className)}
		variant="outline"
	/>
</div>

<script lang="ts">
	import { Input } from '$lib/components/ui/input/index.js';
	import IconMagnifyingGlassDuotone from 'phosphor-icons-svelte/IconMagnifyingGlassDuotone.svelte';
</script>

<header class="flex flex-row items-center justify-between gap-4 border-b p-4">
	<div class="relative flex w-full">
		<IconMagnifyingGlassDuotone class="absolute top-1/2 left-4 -translate-y-1/2" />
		<Input
			type="text"
			placeholder="Pesquisar conteúdo"
			class="rounded-full pl-11 text-sm"
			variant="outline"
		/>
	</div>
	<img
		src="https://i.imgur.com/5Hsj4tJ.jpeg"
		alt="User profile"
		class="h-9 rounded-sm shadow-primary"
	/>
</header>

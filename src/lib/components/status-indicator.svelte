<script lang="ts">
	import ExternalLinkIcon from '$lib/assets/icons/external-link.svg?component';
</script>

<a
	href="https://github.com/"
	class="flex flex-row items-center justify-center gap-4 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-card/50 hover:text-foreground"
>
	<div class="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500"></div>
	<slot></slot>
	<ExternalLinkIcon class="h-1.5 w-1.5" />
</a>

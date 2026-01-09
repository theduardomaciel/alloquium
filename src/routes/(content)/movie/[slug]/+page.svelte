<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1 class="text-3xl font-bold underline">Title: {data.title} and Content: {data.content}</h1>

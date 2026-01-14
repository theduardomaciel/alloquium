<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<main
	class="z-10 flex min-h-[calc(100vh-150px)] flex-col items-center justify-center gap-12 pb-12 lg:py-12"
>
	<h1 class="text-center text-4xl font-bold">Movie: {data.movie.title}</h1>
	<p class="max-w-2xl text-center text-lg text-gray-700">
		{data.movie.description}
	</p>
</main>

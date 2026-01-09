<script>
	import { resolve } from '$app/paths';
</script>

<main
	class="flex h-screen w-full flex-1 flex-col items-center justify-center gap-4 bg-linear-to-b from-purple-900 via-black to-black px-6 py-12 text-white"
>
	<h1 class="text-4xl">Landing Page</h1>

	<a class="text-2xl underline" href={resolve('/home')}>Home</a>
</main>

<script>
	import Header from '$lib/components/layout/header.svelte';
	import Footer from '$lib/components/layout/footer.svelte';

	let { children } = $props();
</script>

<div class="relative">
	<Header />
	{@render children?.()}
</div>
<Footer />

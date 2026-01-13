<script>
	import Header from '$lib/components/layout/header.svelte';
	import Footer from '$lib/components/layout/footer.svelte';
</script>

<div class="relative">
	<Header />
	<slot />
</div>
<Footer />

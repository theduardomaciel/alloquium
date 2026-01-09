<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import type { Snippet } from 'svelte';

	type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

	interface Props {
		close: () => void;
		title?: string;
		size?: ModalSize;
		showClose?: boolean;
		closeOnEscape?: boolean;
		closeOnClickOutside?: boolean;
		children?: Snippet;
	}

	let {
		close,
		title = '',
		size = 'md',
		showClose = true,
		closeOnEscape = true,
		closeOnClickOutside = true,
		children
	}: Props = $props();

	const sizes: Record<ModalSize, string> = {
		sm: 'max-w-sm',
		md: 'max-w-2xl',
		lg: 'max-w-4xl',
		xl: 'max-w-6xl',
		full: 'max-w-full mx-4'
	};

	function handleKeydown(event: KeyboardEvent): void {
		if (closeOnEscape && event.key === 'Escape') {
			close();
		}
	}

	function handleBackdropClick(event: MouseEvent): void {
		if (closeOnClickOutside && event.target === event.currentTarget) {
			close();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class="fixed inset-0 z-1000 flex items-center justify-center bg-black/50 p-4"
	transition:fade={{ duration: 200 }}
	onclick={handleBackdropClick}
	role="presentation"
>
	<div
		class="flex max-h-[90vh] w-full flex-col overflow-hidden rounded-lg bg-white shadow-2xl dark:bg-gray-800 {sizes[
			size
		]}"
		transition:fly={{ y: -50, duration: 300 }}
		role="dialog"
		aria-modal="true"
		aria-labelledby={title ? 'modal-title' : undefined}
	>
		{#if title || showClose}
			<div
				class="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-700"
			>
				{#if title}
					<h2
						id="modal-title"
						class="m-0 text-2xl font-semibold text-gray-900 dark:text-gray-50"
					>
						{title}
					</h2>
				{/if}
				{#if showClose}
					<button
						type="button"
						class="flex h-8 w-8 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-3xl leading-none text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-50"
						onclick={close}
						aria-label="Fechar modal"
					>
						&times;
					</button>
				{/if}
			</div>
		{/if}

		<div class="flex-1 overflow-y-auto p-6">
			{@render children?.()}
		</div>
	</div>
</div>

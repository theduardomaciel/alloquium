<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import * as Avatar from '$lib/components/ui/avatar/index.js';

	import HouseSimpleIcon from 'phosphor-icons-svelte/IconHouseSimpleDuotone.svelte';
	import UsersThreeIcon from 'phosphor-icons-svelte/IconUsersThreeDuotone.svelte';
	import ListIcon from 'phosphor-icons-svelte/IconListDuotone.svelte';

	import Profile from '../profile.svelte';
	import SearchBar from '../search-bar.svelte';
	import { cn } from '$lib/utils';

	interface Item {
		id: number;
		name: string;
		href: string;
		icon: typeof HouseSimpleIcon;
		disabled?: boolean;
	}

	const items: Item[] = [
		{
			id: 1,
			name: 'Início',
			href: resolve('/home'),
			icon: HouseSimpleIcon
		},
		{
			id: 2,
			name: 'Amigos',
			href: resolve('/friends'),
			icon: UsersThreeIcon
		}
	];

	// Determine if a given href is active based on the current page path.
	const isActive = (path: string) => page.url.pathname === path;
	console.log(page.url.pathname);

	let isMenuOpen = $state(false);

	function onclick() {
		isMenuOpen = !isMenuOpen;
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<header
	class={cn(
		'container flex w-full flex-col items-center justify-start gap-4 border-b border-b-transparent pt-9 pb-6 md:flex-row-reverse md:justify-between lg:py-12',
		{
			'border-b-border bg-background/65': isMenuOpen
		}
	)}
	class:expanded={isMenuOpen}
>
	<div class="flex flex-row items-center justify-between gap-6 max-md:w-full">
		<button
			class="flex rounded-full bg-card px-4 py-2.5 hover:bg-popover/50 md:hidden"
			aria-expanded={isMenuOpen}
			{onclick}
		>
			<ListIcon class="mr-2 inline-block align-middle" />
			<span class="font-regular font-display leading-none">Menu</span>
		</button>
		<Profile>
			<Avatar.Root class="h-9 w-9 rounded-sm shadow-primary">
				<Avatar.Image src="https://i.imgur.com/5Hsj4tJ.jpeg" alt="@meninocoiso" />
				<Avatar.Fallback>EM</Avatar.Fallback>
			</Avatar.Root>
		</Profile>
	</div>
	<div class="expanded-section flex w-full flex-col gap-4 md:flex-row">
		<!-- Expanded section -->
		<ul class="mr-auto flex flex-row items-center justify-start gap-2 md:gap-16">
			{#each items as item (item.id)}
				<li>
					<a
						href={item.disabled ? undefined : item.href}
						class={cn(
							'relative inline-block font-sans leading-0 font-bold text-muted-foreground transition-colors duration-100 disabled:cursor-not-allowed disabled:opacity-50 max-sm:rounded-md max-sm:px-4 max-sm:py-3 max-sm:not-disabled:hover:bg-muted md:not-disabled:hover:text-foreground',
							{
								'text-foreground! max-sm:bg-muted':
									!item.disabled && isActive(item.href),
								'cursor-not-allowed opacity-50': item.disabled
							}
						)}
						aria-disabled={item.disabled}
						aria-current={!item.disabled && isActive(item.href) ? 'page' : undefined}
						onclick={item.disabled ? (e) => e.preventDefault() : undefined}
					>
						<item.icon class="mr-2 inline-block align-middle" />
						{item.name}
						<span
							class="absolute top-6 left-1/2 h-0.5 w-1/3 rounded-full bg-foreground opacity-0 transition-opacity duration-100"
							class:md:opacity-100={!item.disabled && isActive(item.href)}
						></span>
					</a>
				</li>
			{/each}
		</ul>
		<SearchBar className={'min-w-32'} />
	</div>
</header>

<style>
	header {
		--collapsed-height: 98px;
		--expanded-height: 1000px;
		min-height: var(--collapsed-height);
		max-height: var(--collapsed-height);
		overflow: hidden;
		transition:
			max-height 400ms cubic-bezier(0.4, 0, 0.2, 1),
			background-color 220ms ease,
			border-color 220ms ease,
			backdrop-filter 220ms ease;
		will-change: max-height;
	}
	header.expanded {
		max-height: var(--expanded-height);
		background-color: rgba(0, 0, 0, 0.04); /* or your token */
		border-color: var(--border, rgba(0, 0, 0, 0.12));
		backdrop-filter: blur(8px);
	}
	.expanded-section {
		opacity: 1;
		transform: translateY(0);
		transition:
			opacity 400ms cubic-bezier(0.4, 0, 0.2, 1),
			transform 400ms cubic-bezier(0.4, 0, 0.2, 1);
	}

	@media (max-width: 768px) {
		header:not(.expanded) .expanded-section {
			opacity: 0;
			pointer-events: none;
			transform: translateY(-0.5rem);
		}
	}
</style>

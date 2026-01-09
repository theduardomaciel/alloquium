<script lang="ts">
	import { resolve } from '$app/paths';
	import { Input } from '$lib/components/ui/input/index.js';
	import * as Avatar from '$lib/components/ui/avatar/index.js';

	import IconMagnifyingGlassDuotone from 'phosphor-icons-svelte/IconMagnifyingGlassDuotone.svelte';
	import HouseSimpleIcon from 'phosphor-icons-svelte/IconHouseSimpleDuotone.svelte';
	import UsersThreeIcon from 'phosphor-icons-svelte/IconUsersThreeDuotone.svelte';
	import Profile from '../profile.svelte';

	const items = [
		{
			id: 1,
			name: 'Início',
			href: resolve('/home'),
			icon: HouseSimpleIcon
		},
		{
			id: 2,
			name: 'Amigos',
			href: resolve('/home'),
			icon: UsersThreeIcon,
			disabled: true
		}
	];
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<header class="flex flex-row items-center justify-between gap-4 px-4 py-12 lg:px-16 xl:px-32">
	<ul class="flex flex-row items-center">
		{#each items as item (item.id)}
			<li class="mx-4 inline-block">
				<a
					href={item.href}
					class="font-sans leading-0 font-bold text-foreground disabled:cursor-not-allowed disabled:opacity-50"
					aria-disabled={item.disabled}
				>
					<svelte:component this={item.icon} class="mr-2 inline-block align-middle" />
					{item.name}
				</a>
			</li>
		{/each}
	</ul>
	<div class="flex flex-row items-center gap-6">
		<div class="relative flex">
			<IconMagnifyingGlassDuotone class="absolute top-1/2 left-4 -translate-y-1/2" />
			<Input
				type="text"
				placeholder="Pesquisar conteúdo"
				class="rounded-full border-foreground pl-11 text-sm"
				variant="outline"
			/>
		</div>
		<Profile>
			<Avatar.Root class="h-9 w-9 rounded-sm shadow-primary">
				<Avatar.Image src="https://i.imgur.com/5Hsj4tJ.jpeg" alt="@meninocoiso" />
				<Avatar.Fallback>EM</Avatar.Fallback>
			</Avatar.Root>
		</Profile>
	</div>
</header>

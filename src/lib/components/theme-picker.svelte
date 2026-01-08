<script lang="ts">
	import { resetMode, setMode, userPrefersMode } from 'mode-watcher';

	import * as Select from '$lib/components/ui/select/index.js';

	import LightThemeIcon from 'phosphor-icons-svelte/IconSunDuotone.svelte';
	import DarkThemeIcon from 'phosphor-icons-svelte/IconMoonDuotone.svelte';
	import SystemThemeIcon from 'phosphor-icons-svelte/IconDesktopDuotone.svelte';

	const themeIcons = {
		light: LightThemeIcon,
		dark: DarkThemeIcon,
		system: SystemThemeIcon
	};

	const getThemeIcon = (theme: 'light' | 'dark' | 'system') => {
		return themeIcons[theme];
	};
</script>

<Select.Root type="single" bind:value={userPrefersMode.current} class="relative">
	<Select.Trigger class="w-40" placeholder="Select Theme">
		<svelte:component this={getThemeIcon(userPrefersMode.current)} class="mr-2 inline-block" />
		{userPrefersMode.current === 'light'
			? 'Light'
			: userPrefersMode.current === 'dark'
				? 'Dark'
				: 'System'}
	</Select.Trigger>
	<Select.Content>
		<Select.Item onclick={() => setMode('light')} value="light">Light</Select.Item>
		<Select.Item onclick={() => setMode('dark')} value="dark">Dark</Select.Item>
		<Select.Item onclick={() => resetMode()} value="system">System</Select.Item>
	</Select.Content>
</Select.Root>

<script lang="ts">
	import ThemePicker from '$lib/components/theme-picker.svelte';
	import StatusIndicator from '$lib/components/status-indicator.svelte';

	import LogoHorizontal from '$lib/assets/logo-horizontal.svg?component';

	import GitHubIcon from '$lib/assets/icons/github.svg?component';
	import DiscordIcon from '$lib/assets/icons/discord.svg?component';
	import InstagramIcon from '$lib/assets/icons/instagram.svg?component';

	interface SocialLink {
		icon: typeof GitHubIcon;
		href: string;
		label: string;
		class: string;
	}

	const socialLinks: SocialLink[] = [
		{ icon: GitHubIcon, href: 'github.com', label: 'GitHub', class: 'size-4.5' },
		{ icon: DiscordIcon, href: 'discord.com', label: 'Discord', class: 'h-4 w-5' },
		{ icon: InstagramIcon, href: 'instagram.com', label: 'Instagram', class: 'size-4.5' }
	];
</script>

<footer
	class="flex w-full flex-row flex-wrap items-start justify-between gap-9 px-6 py-12 text-sm md:px-12 md:py-12 lg:px-16 xl:px-32 xl:py-20"
>
	<div class="flex flex-row items-start gap-9">
		<div class="mr-auto flex flex-col items-start gap-3">
			<div class="flex w-full items-center justify-start gap-5">
				<!-- Branding -->
				<LogoHorizontal class="h-8 w-40 text-foreground" />

				<!-- Divider -->
				<div
					class="flex h-4 w-px shrink-0 items-center justify-center rounded-sm bg-foreground"
				></div>

				<!-- Social -->
				<div class="flex shrink-0 items-center gap-5">
					{#each socialLinks as link (link.label)}
						<a
							href={`https://${link.href}`}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={link.label}
							class="shrink-0 text-muted-foreground transition-opacity hover:opacity-80"
						>
							<link.icon class={link.class} />
						</a>
					{/each}
				</div>
			</div>
			<p class="font-body leading-normal font-normal text-muted-foreground">
				Copyright @ 2026 alloquium. Todos os direitos reservados.
			</p>
		</div>
	</div>

	<div class="flex flex-row flex-wrap items-end justify-end gap-6">
		<!-- Theme Picker -->
		<ThemePicker />

		<!-- Status -->
		<StatusIndicator>Serviço Online</StatusIndicator>
	</div>
</footer>

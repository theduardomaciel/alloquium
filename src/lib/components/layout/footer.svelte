<script lang="ts">
	import ThemePicker from '$lib/components/theme-picker.svelte';
	import StatusIndicator from '$lib/components/status-indicator.svelte';

	import LogoHorizontal from '$lib/assets/logo-horizontal.svg?component';

	import GitHubIcon from '$lib/assets/icons/github.svg?component';
	import DiscordIcon from '$lib/assets/icons/discord.svg?component';
	import InstagramIcon from '$lib/assets/icons/instagram.svg?component';
	import { resolve } from '$app/paths';

	interface SocialLink {
		icon: typeof GitHubIcon;
		href: string;
		label: string;
		size: string;
	}

	interface FooterLink {
		href: string;
		label: string;
	}

	const socialLinks: SocialLink[] = [
		{ icon: GitHubIcon, href: 'github.com', label: 'GitHub', size: 'size-4.5' },
		{ icon: DiscordIcon, href: 'discord.com', label: 'Discord', size: 'h-4 w-5' },
		{ icon: InstagramIcon, href: 'instagram.com', label: 'Instagram', size: 'size-4.5' }
	];

	const contactLinks: FooterLink[] = [
		{ href: '', label: 'Central de Ajuda' },
		{ href: 'mailto:notemailye@support', label: 'Fale Conosco' }
	];

	const legalLinks: FooterLink[] = [
		{ href: resolve('/privacy'), label: 'Política de Privacidade' },
		{ href: resolve('/terms'), label: 'Termos de Serviço' }
	];

	const footerSections = [
		{ title: 'CONTATO', links: contactLinks },
		{ title: 'LEGAL', links: legalLinks }
	];
</script>

<footer class="px-6 py-6 text-sm md:px-12 md:py-12 lg:px-16 xl:px-32 xl:py-20">
	<div class="flex w-full flex-col items-start gap-9">
		<div class="flex w-full flex-row flex-wrap items-start gap-9">
			<div class="mr-auto flex flex-col items-start gap-2">
				<div class="flex w-full flex-wrap items-center justify-start gap-5">
					<!-- Branding -->
					<LogoHorizontal class="h-9 text-foreground" />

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
								class="shrink-0 transition-opacity hover:opacity-80"
							>
								<link.icon class={link.size} />
							</a>
						{/each}
					</div>
				</div>
				<p class="font-body leading-normal font-normal text-muted-foreground">
					Copyright @ 2026 alloquium. Todos os direitos reservados.
				</p>
			</div>
			<div class="flex flex-row flex-wrap items-center gap-16">
				{#each footerSections as section (section.title)}
					<div class="flex shrink-0 flex-col items-start gap-4">
						<p
							class="font-display text-base leading-normal font-semibold text-foreground"
						>
							{section.title}
						</p>
						<div
							class="flex flex-col items-start gap-4 font-body text-base font-medium text-foreground"
						>
							{#each section.links as link (link.href)}
								<div class="flex shrink-0 flex-col justify-center">
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a href={link.href} class="leading-normal hover:underline"
										>{link.label}</a
									>
								</div>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="flex w-full flex-row flex-wrap items-center justify-start gap-6">
			<!-- Theme Picker -->
			<ThemePicker />

			<!-- Status -->
			<StatusIndicator>Serviço Online</StatusIndicator>
		</div>
	</div>
</footer>

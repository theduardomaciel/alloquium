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
		size: string;
	}

	interface FooterLink {
		href: string;
		label: string;
	}

	const socialLinks: SocialLink[] = [
		{ icon: GitHubIcon, href: 'https://github.com', label: 'GitHub', size: 'size-4.5' },
		{ icon: DiscordIcon, href: 'https://discord.com', label: 'Discord', size: 'h-4 w-5' },
		{ icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram', size: 'size-4.5' }
	];

	const contactLinks: FooterLink[] = [
		{ href: '/help', label: 'Central de Ajuda' },
		{ href: '/contact', label: 'Fale Conosco' }
	];

	const legalLinks: FooterLink[] = [
		{ href: '/privacy', label: 'Política de Privacidade' },
		{ href: '/terms', label: 'Termos de Serviço' }
	];

	const footerSections = [
		{ title: 'CONTATO', links: contactLinks },
		{ title: 'LEGAL', links: legalLinks }
	];
</script>

<footer class="p-6">
	<div class="flex w-full flex-col items-start gap-9">
		<div class="flex w-full flex-col items-start">
			<div class="flex w-full flex-col items-start gap-4">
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
								href={link.href}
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
				<div
					class="flex w-full flex-col justify-center font-body text-base font-normal text-foreground"
				>
					<p class="leading-normal">
						Copyright @ 2026 alloquium. Todos os direitos reservados.
					</p>
				</div>
			</div>
		</div>

		<div class="flex w-full flex-col items-start gap-6">
			{#each footerSections as section (section.title)}
				<div class="flex shrink-0 flex-col items-start gap-6">
					<p class="font-display text-base leading-normal font-bold text-foreground">
						{section.title}
					</p>
					<div
						class="flex flex-col items-start gap-5 font-body text-base font-medium text-foreground"
					>
						{#each section.links as link (link.href)}
							<div class="flex shrink-0 flex-col justify-center">
								<a href={link.href} class="leading-normal hover:underline"
									>{link.label}</a
								>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<div class="flex w-full flex-col items-center justify-center gap-9">
			<!-- Theme Picker -->
			<ThemePicker />

			<!-- Status -->
			<StatusIndicator>Serviço Online</StatusIndicator>
		</div>
	</div>
</footer>

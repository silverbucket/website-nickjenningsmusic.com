<script lang="ts">
	const navLinks = [
		{ label: 'About', href: '#about' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Documentary', href: '#documentary' },
		{ label: 'Archive', href: '#archive' },
		{ label: 'Contact', href: '#contact' }
	];
</script>

<header class="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-cream/10">
	<div
		class="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-3 flex items-center justify-between gap-x-3 sm:gap-x-6"
	>
		<a
			href="#top"
			class="inline-flex items-center gap-2.5 text-cream hover:text-gold transition-colors duration-200 shrink-0"
			aria-label="Nick Jennings — Back to top"
		>
			<svg
				viewBox="-44 -44 88 88"
				class="w-6 h-6 shrink-0"
				xmlns="http://www.w3.org/2000/svg"
				aria-hidden="true"
			>
				<circle cx="0" cy="0" r="38" fill="none" stroke="#cfa766" stroke-width="2" opacity="0.7" />
				<circle cx="0" cy="0" r="28" fill="none" stroke="#cfa766" stroke-width="1" opacity="0.4" />
				<circle cx="0" cy="0" r="15" fill="none" stroke="#cfa766" stroke-width="1.5" opacity="0.75" />
				<circle cx="0" cy="0" r="3" fill="#cfa766" opacity="0.75" />
			</svg>
			<span class="hidden sm:inline font-display text-sm tracking-tight">Nick Jennings</span>
		</a>

		<nav aria-label="Primary navigation" class="min-w-0">
			<ul class="flex flex-wrap items-center justify-end gap-x-3 sm:gap-x-6 gap-y-1">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							class="text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-cream/75 hover:text-gold transition-colors duration-200 py-1 inline-block"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

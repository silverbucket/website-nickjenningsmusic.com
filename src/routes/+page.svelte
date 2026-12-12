<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import ProjectSection from '$lib/components/ProjectSection.svelte';
	import PastProjectCard from '$lib/components/PastProjectCard.svelte';
	import CardImage from '$lib/components/CardImage.svelte';
	import ScrollReveal from '$lib/components/ScrollReveal.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import LinkPill from '$lib/components/LinkPill.svelte';
	import {
		currentProjects,
		pastProjectsWithPhotos,
		earlierArchiveProjects,
		collaborations,
		musicOfSenegal,
		albumAppearances,
		getNickRole,
		getProjectEra
	} from '$lib/data/projects';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Nick Jennings',
		jobTitle: 'Musician',
		memberOf: currentProjects
			.filter((project) => project.members?.some((member) => member.name === 'Nick Jennings'))
			.map((project) => ({
				'@type': 'MusicGroup',
				name: project.name,
				sameAs: project.links.map((link) => link.url)
			})),
		subjectOf: currentProjects.flatMap((project) =>
			project.links
				.filter((link) => ['Spotify', 'Bandcamp', 'YouTube', 'Instagram'].includes(link.label))
				.map((link) => ({ '@type': 'WebPage', name: `${project.name} on ${link.label}`, url: link.url }))
		),
		description:
			'Multi-instrumentalist based in Prague, Czech Republic, playing drums, bass, banjo, guitar and synths across a wide range of projects.',
		url: 'https://nickjenningsmusic.com/',
		image: 'https://nickjenningsmusic.com/images/nick-jennings.jpg',
		email: 'info@nickjenningsmusic.com',
		homeLocation: {
			'@type': 'Place',
			name: 'Prague, Czech Republic'
		},
		sameAs: ['https://www.discogs.com/artist/3471762-Nick-Jennings-2']
	};
</script>

<svelte:head>
	<meta
		name="description"
		content="Nick Jennings is a multi-instrumentalist based in Prague, Czech Republic. Drums, bass, banjo, guitar and synths across old-time folk, post-punk, dark country, and electronica."
	/>
	<meta property="og:title" content="Nick Jennings — Music" />
	<meta
		property="og:description"
		content="Multi-instrumentalist based in Prague. Old-time folk, post-punk, dark country, electronica and more."
	/>
	<meta property="og:type" content="music.musician" />
	<meta property="og:image" content="https://nickjenningsmusic.com/images/nick-jennings.jpg" />
	<meta property="og:url" content="https://nickjenningsmusic.com/" />
	<meta property="og:site_name" content="Nick Jennings Music" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Nick Jennings — Music" />
	<meta name="twitter:description" content="Multi-instrumentalist based in Prague. Old-time folk, post-punk, dark country, electronica and more." />
	<meta name="twitter:image" content="https://nickjenningsmusic.com/images/nick-jennings.jpg" />
	<link rel="canonical" href="https://nickjenningsmusic.com/" />
	<!-- Static JSON-LD built from local data; closing tag escaped so the markup parser doesn't end the block early. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags, no-useless-escape -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>`}
</svelte:head>

<Navbar />

<Hero />

<main id="main-content" class="scroll-mt-20">
	<section
		id="about"
		class="scroll-mt-20 py-14 md:py-20 lg:py-24 px-6 md:px-12 lg:px-24 max-w-3xl mx-auto text-center"
		aria-label="About"
		typeof="Person"
	>
		<ScrollReveal>
			<p class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-6">
				About
			</p>
			<meta property="name" content="Nick Jennings" />
			<p class="text-cream/85 text-lg md:text-xl leading-relaxed font-display">
				Originally from Northern California, I'm a multi-instrumentalist working across old-time
				folk, bluegrass, dark country, post-punk, and experimental electronica.
			</p>
			<p class="mt-4 text-cream/80 leading-relaxed md:text-lg md:leading-relaxed" property="description">
				Together with my wife Eliška, I front Table Mountain String Band alongside other groups
				and collaborations around Prague.
			</p>
			<dl
				class="mt-10 pt-8 border-t border-gold/15 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 text-left"
				aria-label="Liner notes"
			>
				<div>
					<dt class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Based in
					</dt>
					<dd class="text-sm text-cream/80 leading-relaxed">
						<span property="homeLocation" typeof="Place"
							><span property="name">Prague, Czech Republic</span></span
						>
					</dd>
				</div>
				<div>
					<dt class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Instruments
					</dt>
					<dd class="text-sm text-cream/80 leading-relaxed">
						Clawhammer banjo, upright bass, drums, guitar, resonator, synths
					</dd>
				</div>
				<div>
					<dt class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Active since
					</dt>
					<dd class="text-sm text-cream/80 leading-relaxed">
						Late 1990s — SF Bay Area &amp; Prague
					</dd>
				</div>
				<div>
					<dt class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Touring
					</dt>
					<dd class="text-sm text-cream/80 leading-relaxed">
						14 countries across Europe &amp; North America
					</dd>
				</div>
				<div class="sm:col-span-2">
					<dt class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Selected stages &amp; collaborations
					</dt>
					<dd class="text-sm text-cream/80 leading-relaxed">
						Performed with Jarda Svoboda and Joe Vickers; shared bills with The Plastic People of
						the Universe, Psí vojáci, Slim Cessna's Auto Club, Traband, Frog Eyes, O'Death,
						Division Men, and others.
					</dd>
				</div>
			</dl>
		</ScrollReveal>
		<div class="flex justify-center mt-16" aria-hidden="true">
			<div class="w-12 h-px bg-gold/20"></div>
		</div>
	</section>

	<section id="projects" class="scroll-mt-20" aria-labelledby="projects-heading">
		<div class="pt-12 md:pt-16 pb-4 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
			<ScrollReveal>
				<h2
					id="projects-heading"
					class="font-display text-2xl md:text-3xl tracking-tight text-center mb-8 md:mb-10"
				>
					Current Projects
				</h2>
				<nav
					aria-label="Jump to current project"
					class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-w-5xl mx-auto"
				>
					{#each currentProjects as project (project.id)}
						{@const role = getNickRole(project)}
						<a
							href="#project-{project.id}"
							class="group flex flex-col justify-between border border-cream/10 rounded-sm px-4 py-3 bg-surface-elevated/60 hover:border-gold/40 transition-colors duration-200"
						>
							<span class="font-display text-base text-cream group-hover:text-gold transition-colors duration-200">
								{project.name}
							</span>
							<span class="mt-1 text-xs text-muted leading-snug">
								{project.genre}{#if role} · {role}{/if}
							</span>
						</a>
					{/each}
				</nav>
			</ScrollReveal>
		</div>

		{#each currentProjects as project, i (project.id)}
			<ProjectSection {project} reversed={i % 2 !== 0} />
			{#if i < currentProjects.length - 1}
				<div class="flex justify-center" aria-hidden="true">
					<div class="w-12 h-px bg-gold/20"></div>
				</div>
			{/if}
		{/each}
	</section>

	<div class="flex justify-center" aria-hidden="true">
		<div class="w-12 h-px bg-gold/20"></div>
	</div>

	<section
		id="documentary"
		class="scroll-mt-20 py-16 md:py-24 lg:py-28 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
		aria-labelledby="documentary-heading"
	>
		<ScrollReveal>
			<h2
				id="documentary-heading"
				class="font-display text-2xl md:text-3xl tracking-tight text-center mb-10 md:mb-14"
			>
				Documentary &amp; Field Work
			</h2>
		</ScrollReveal>
		<article
			class="border border-cream/10 rounded-sm bg-surface-elevated/60 p-6 md:p-10 lg:p-12"
			aria-labelledby="mos-heading"
			typeof="Organization"
		>
			<div class="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-10 lg:gap-14 items-center">
				<div class="lg:col-span-3 overflow-hidden rounded-sm">
					<ScrollReveal>
						<img
							src={musicOfSenegal.image}
							width="1127"
							height="870"
							alt={musicOfSenegal.imageAlt}
							property="image"
							loading="lazy"
							class="w-full aspect-[3/2] object-cover brightness-[0.96] transition-all duration-700 hover:brightness-100 hover:scale-[1.02]"
						/>
					</ScrollReveal>
				</div>
				<div class="lg:col-span-2">
					<ScrollReveal delay={150}>
						<p class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-3">
							Music Documentary <span class="text-cream/70">· {musicOfSenegal.role}</span>
						</p>
						<h3
							id="mos-heading"
							class="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight"
							property="name"
						>
							{musicOfSenegal.name}
						</h3>
						<p class="mt-4 text-cream/80 leading-relaxed" property="description">
							{musicOfSenegal.description}
						</p>
						{#if musicOfSenegal.links.length > 0}
							<nav class="mt-8 flex flex-wrap gap-3" aria-label="Music of Senegal links">
								{#each musicOfSenegal.links as link (link.url)}
									<LinkPill label={link.label} url={link.url} />
								{/each}
							</nav>
						{/if}
					</ScrollReveal>
				</div>
			</div>
		</article>
	</section>

	<section
		class="py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
		aria-labelledby="collabs-heading"
	>
		<ScrollReveal>
			<div class="flex justify-center mb-12 md:mb-16" aria-hidden="true">
				<div class="w-12 h-px bg-gold/20"></div>
			</div>
			<h2
				id="collabs-heading"
				class="font-display text-2xl md:text-3xl tracking-tight text-center mb-10 md:mb-14"
			>
				Collaborations
			</h2>
		</ScrollReveal>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each collaborations as collab, i (collab.name)}
				<ScrollReveal delay={i * 100}>
					<article
						class="group h-full overflow-hidden border border-cream/5 rounded-sm bg-surface-elevated/50 transition-colors duration-300 hover:border-gold/20"
						typeof="MusicGroup"
					>
						{#if collab.image}
							<CardImage
								src={collab.image}
								width={collab.imageWidth}
								height={collab.imageHeight}
								alt={collab.imageAlt || collab.name}
							/>
						{/if}
						<div class="p-6 md:p-8">
							<p
								class="text-[10px] tracking-widest-plus uppercase text-gold mb-2"
								property="genre"
							>
								{collab.genre}
							</p>
							<h3 class="font-display text-xl md:text-2xl tracking-tight" property="name">
								{collab.name}
							</h3>
							{#if collab.description}
								<p class="mt-3 text-sm text-cream/75 leading-relaxed" property="description">
									{collab.description}
								</p>
							{/if}
							{#if collab.links.length > 0}
								<nav class="mt-5 flex flex-wrap gap-2" aria-label="{collab.name} links">
									{#each collab.links as link (link.url)}
										<LinkPill label={link.label} url={link.url} />
									{/each}
								</nav>
							{/if}
						</div>
					</article>
				</ScrollReveal>
			{/each}
		</div>
	</section>

	<section
		id="archive"
		class="scroll-mt-20 py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
		aria-labelledby="earlier-heading"
	>
		<ScrollReveal>
			<div class="flex justify-center mb-12 md:mb-16" aria-hidden="true">
				<div class="w-12 h-px bg-gold/20"></div>
			</div>
			<h2
				id="earlier-heading"
				class="font-display text-2xl md:text-3xl tracking-tight text-center mb-10 md:mb-14"
			>
				Past Projects
			</h2>
		</ScrollReveal>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each pastProjectsWithPhotos as project, i (project.id)}
				<ScrollReveal delay={i * 100}>
					<PastProjectCard {project} />
				</ScrollReveal>
			{/each}
		</div>

		{#if earlierArchiveProjects.length > 0}
			<ScrollReveal>
				<div class="mt-12 md:mt-16 pt-10 border-t border-cream/10">
					<h3 class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-6">
						Earlier Archive
					</h3>
					<ul class="divide-y divide-cream/10" aria-label="Earlier archive projects">
						{#each earlierArchiveProjects as project (project.id)}
							{@const era = getProjectEra(project)}
							{@const role = getNickRole(project)}
							<li
								class="py-5 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8"
								typeof="MusicGroup"
							>
								<div class="md:w-32 shrink-0 text-xs tracking-wider uppercase text-muted">
									{era ?? 'Archive'}
								</div>
								<div class="min-w-0 flex-1">
									<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
										<h4 class="font-display text-lg md:text-xl tracking-tight" property="name">
											{project.name}
										</h4>
										<span class="text-[10px] tracking-widest-plus uppercase text-gold">
											<span property="genre">{project.genre}</span>
											{#if role}
												<span class="text-cream/65"> · {role}</span>
											{/if}
										</span>
									</div>
									{#if project.description}
										<p class="mt-1.5 text-sm text-cream/75 leading-relaxed" property="description">
											{project.description}
										</p>
									{/if}
									{#if project.albums && project.albums.length > 0}
										<p class="mt-1.5 text-xs text-muted italic">
											{project.albums.map((a) => `${a.title} (${a.year})`).join(' · ')}
										</p>
									{/if}
								</div>
								{#if project.links.length > 0}
									<nav
										class="mt-2 md:mt-0 shrink-0 flex flex-wrap gap-2"
										aria-label="{project.name} links"
									>
										{#each project.links as link (link.url)}
											<LinkPill label={link.label} url={link.url} />
										{/each}
									</nav>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			</ScrollReveal>
		{/if}
	</section>

	<section
		class="py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
		aria-labelledby="appearances-heading"
	>
		<ScrollReveal>
			<div class="flex justify-center mb-12 md:mb-16" aria-hidden="true">
				<div class="w-12 h-px bg-gold/20"></div>
			</div>
			<h2
				id="appearances-heading"
				class="font-display text-2xl md:text-3xl tracking-tight text-center mb-10 md:mb-14"
			>
				Album Appearances
			</h2>
		</ScrollReveal>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each albumAppearances as appearance, i (appearance.artist + appearance.album)}
				<ScrollReveal delay={i * 100}>
					<article
						class="group h-full flex gap-5 md:gap-6 border border-cream/5 rounded-sm p-6 md:p-8 bg-surface-elevated/50 transition-colors duration-300 hover:border-gold/20"
					>
						{#if appearance.image}
							<div class="shrink-0 self-start w-24 md:w-32 aspect-square overflow-hidden rounded-sm">
								<img
									src={appearance.image}
									width={appearance.imageWidth}
									height={appearance.imageHeight}
									alt={appearance.imageAlt || appearance.album}
									loading="lazy"
									decoding="async"
									class="w-full h-full object-cover brightness-[0.96] transition-all duration-700 group-hover:brightness-100"
								/>
							</div>
						{/if}
						<div class="min-w-0">
							<p class="text-[10px] tracking-widest-plus uppercase text-gold mb-2">
								{appearance.genre}
							</p>
							<h3 class="font-display text-xl md:text-2xl tracking-tight">
								{appearance.artist}
							</h3>
							<p class="mt-3 text-sm text-cream/75 leading-relaxed">
								<em>{appearance.album}</em> ({appearance.year}) — {appearance.role}
							</p>
							<nav class="mt-5 flex flex-wrap gap-2" aria-label="{appearance.artist} links">
								<LinkPill label="Bandcamp" url={appearance.url} />
							</nav>
						</div>
					</article>
				</ScrollReveal>
			{/each}
		</div>
		<ScrollReveal>
			<div
				class="mt-8 md:mt-10 border border-cream/10 rounded-sm px-6 py-5 bg-surface-elevated/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
			>
				<div>
					<p class="text-[10px] tracking-widest-plus uppercase text-gold mb-1">
						Full Recorded Credits
					</p>
					<p class="text-sm text-cream/75 leading-relaxed">
						Browse additional releases, guest spots, and session credits on Discogs.
					</p>
				</div>
				<div class="shrink-0">
					<LinkPill
						label="Discogs"
						url="https://www.discogs.com/artist/3471762-Nick-Jennings-2"
					/>
				</div>
			</div>
		</ScrollReveal>
	</section>

	<section
		id="contact"
		class="scroll-mt-20 py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-24 max-w-3xl mx-auto"
		aria-labelledby="contact-heading"
	>
		<ScrollReveal>
			<div class="flex justify-center mb-12 md:mb-16" aria-hidden="true">
				<div class="w-12 h-px bg-gold/20"></div>
			</div>
			<div class="flex flex-col items-center text-center">
				<div class="w-64 sm:w-72 md:w-80 aspect-[4/3] rounded-sm overflow-hidden mb-8 border border-cream/10">
					<img
						src="/images/nick-jennings.jpg"
						width="1080"
						height="1080"
						alt="Nick Jennings playing banjo on a Prague tram floor with a boxer dog"
						loading="lazy"
						class="w-full h-full object-cover object-bottom"
					/>
				</div>
				<h2 id="contact-heading" class="font-display text-2xl md:text-3xl tracking-tight">
					Get in Touch
				</h2>
				<p class="mt-4 text-cream/75 leading-relaxed max-w-md">
					I'd love to hear from you — open to show bookings, session work (banjo, upright bass,
					drums, synths), collaborations, or just saying hello.
				</p>
				<a
					href="mailto:info@nickjenningsmusic.com"
					class="mt-6 inline-block text-gold hover:text-gold-light transition-colors duration-300 tracking-wide text-sm"
					aria-label="Send email to info@nickjenningsmusic.com"
				>
					info@nickjenningsmusic.com
				</a>
			</div>
		</ScrollReveal>
	</section>
</main>

<Footer />

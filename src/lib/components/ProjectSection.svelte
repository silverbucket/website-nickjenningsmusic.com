<script lang="ts">
	import { getNickRole, type ImagePosition, type MusicProject } from '$lib/data/projects';
	import LinkPill from './LinkPill.svelte';
	import ScrollReveal from './ScrollReveal.svelte';

	let { project, reversed = false }: { project: MusicProject; reversed?: boolean } = $props();

	const objectPositionClass: Record<ImagePosition, string> = {
		center: 'object-center',
		left: 'object-left',
		right: 'object-right',
		top: 'object-top',
		bottom: 'object-bottom'
	};

	const imagePosition = $derived(objectPositionClass[project.imagePosition ?? 'center']);
	const nickRole = $derived(getNickRole(project));
	const hasRichContent = $derived(!!project.description || !!project.members || !!project.albums);
</script>

<section
	id="project-{project.id}"
	class="scroll-mt-20 py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
	aria-labelledby="project-{project.id}-heading"
	typeof="MusicGroup"
>
	{#if hasRichContent && project.image}
		<!-- Full layout: image + text -->
		<div class="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-10 lg:gap-16 items-center">
			<div
				class="lg:col-span-3 overflow-hidden rounded-sm {reversed ? 'lg:order-2' : 'lg:order-1'}"
			>
				<ScrollReveal>
					<img
						src={project.image}
						width={project.imageWidth}
						height={project.imageHeight}
						alt={project.imageAlt || project.name}
						property="image"
						loading="lazy"
						class="w-full aspect-[3/2] object-cover {imagePosition} brightness-[0.96] transition-all duration-700 hover:brightness-100 hover:scale-[1.02]"
					/>
				</ScrollReveal>
			</div>
			<div class="{reversed ? 'lg:order-1' : 'lg:order-2'} lg:col-span-2">
				<ScrollReveal delay={150}>
					<p class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-3">
						<span property="genre">{project.genre}</span>
						{#if nickRole}
							<span class="text-cream/70"> · {nickRole}</span>
						{/if}
					</p>
					<h3
						id="project-{project.id}-heading"
						class="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight"
						property="name"
					>
						{project.name}
					</h3>
					{#if project.description}
						<p class="mt-4 text-cream/80 leading-relaxed" property="description">
							{project.description}
						</p>
					{/if}
					{#if project.members}
						<ul class="mt-6 space-y-1" aria-label="Band members">
							{#each project.members as member (member.name)}
								{@const isNick = member.name === 'Nick Jennings'}
								<li class="text-sm" typeof="Person" property="member">
									<span class={isNick ? 'text-gold font-medium' : 'text-cream/90'} property="name"
										>{member.name}</span
									>
									<span class={isNick ? 'text-cream/85' : 'text-muted'}>
										— <span property="roleName">{member.role}</span></span
									>
								</li>
							{/each}
						</ul>
					{/if}
					{#if project.albums}
						<div class="mt-6">
							<p class="text-[10px] tracking-widest uppercase text-muted mb-2">Releases</p>
							<ul class="space-y-1" aria-label="Releases">
								{#each project.albums as album (album.title)}
									<li class="text-sm" typeof="MusicAlbum" property="album">
										<span class="text-cream/85 italic" property="name">{album.title}</span>
										<span class="text-muted text-xs ml-1"
											>(<time property="datePublished">{album.year}</time>)</span
										>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
					{#if project.links.length > 0}
						<nav class="mt-8 flex flex-wrap gap-3" aria-label="{project.name} links">
							{#each project.links as link (link.url)}
								<LinkPill label={link.label} url={link.url} />
							{/each}
						</nav>
					{/if}
				</ScrollReveal>
			</div>
		</div>
	{:else if hasRichContent}
		<!-- Rich content but no image -->
		<div class="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-10 lg:gap-16 items-start">
			<div class="lg:col-span-3 {reversed ? 'lg:order-2' : 'lg:order-1'}">
				<ScrollReveal>
					<p class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-3">
						<span property="genre">{project.genre}</span>
						{#if nickRole}
							<span class="text-cream/70"> · {nickRole}</span>
						{/if}
					</p>
					<h3
						id="project-{project.id}-heading"
						class="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight"
						property="name"
					>
						{project.name}
					</h3>
					{#if project.description}
						<p class="mt-4 text-cream/80 leading-relaxed" property="description">
							{project.description}
						</p>
					{/if}
					{#if project.members}
						<ul class="mt-6 space-y-1" aria-label="Band members">
							{#each project.members as member (member.name)}
								{@const isNick = member.name === 'Nick Jennings'}
								<li class="text-sm" typeof="Person" property="member">
									<span class={isNick ? 'text-gold font-medium' : 'text-cream/90'} property="name"
										>{member.name}</span
									>
									<span class={isNick ? 'text-cream/85' : 'text-muted'}>
										— <span property="roleName">{member.role}</span></span
									>
								</li>
							{/each}
						</ul>
					{/if}
				</ScrollReveal>
			</div>
			<div class="{reversed ? 'lg:order-1' : 'lg:order-2'} lg:col-span-2">
				<ScrollReveal delay={150}>
					{#if project.albums}
						<p class="text-[10px] tracking-widest uppercase text-muted mb-2">Releases</p>
						<ul class="space-y-1" aria-label="Releases">
							{#each project.albums as album (album.title)}
								<li class="text-sm" typeof="MusicAlbum" property="album">
									<span class="text-cream/85 italic" property="name">{album.title}</span>
									<span class="text-muted text-xs ml-1"
										>(<time property="datePublished">{album.year}</time>)</span
									>
								</li>
							{/each}
						</ul>
					{/if}
					{#if project.links.length > 0}
						<nav class="mt-8 flex flex-wrap gap-3" aria-label="{project.name} links">
							{#each project.links as link (link.url)}
								<LinkPill label={link.label} url={link.url} />
							{/each}
						</nav>
					{/if}
				</ScrollReveal>
			</div>
		</div>
	{:else}
		<!-- Compact layout: genre + name + links -->
		<ScrollReveal>
			<div class="text-center max-w-xl mx-auto">
				<p class="text-[10px] md:text-xs tracking-widest-plus uppercase text-gold mb-3">
					<span property="genre">{project.genre}</span>
					{#if nickRole}
						<span class="text-cream/70"> · {nickRole}</span>
					{/if}
				</p>
				<h3
					id="project-{project.id}-heading"
					class="font-display text-2xl md:text-3xl lg:text-4xl tracking-tight"
					property="name"
				>
					{project.name}
				</h3>
				{#if project.links.length > 0}
					<nav class="mt-6 flex flex-wrap justify-center gap-3" aria-label="{project.name} links">
						{#each project.links as link (link.url)}
							<LinkPill label={link.label} url={link.url} />
						{/each}
					</nav>
				{/if}
			</div>
		</ScrollReveal>
	{/if}
</section>

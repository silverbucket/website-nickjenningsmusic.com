<script lang="ts">
	import { getNickRole, getProjectEra, type MusicProject } from '$lib/data/projects';
	import CardImage from './CardImage.svelte';
	import LinkPill from './LinkPill.svelte';

	let { project }: { project: MusicProject } = $props();

	const era = $derived(getProjectEra(project));
	const nickRole = $derived(getNickRole(project));
</script>

<article
	class="group h-full overflow-hidden border border-cream/5 rounded-sm bg-surface-elevated/50 transition-colors duration-300 hover:border-gold/20"
	typeof="MusicGroup"
>
	{#if project.image}
		<CardImage
			src={project.image}
			width={project.imageWidth}
			height={project.imageHeight}
			alt={project.imageAlt || project.name}
		/>
	{/if}
	<div class="p-6 md:p-8">
		<p class="text-[10px] tracking-widest-plus uppercase text-gold mb-2">
			<span property="genre">{project.genre}</span>
			{#if era}
				<span class="text-cream/65"> · {era}</span>
			{/if}
		</p>
		<h3 class="font-display text-xl md:text-2xl tracking-tight" property="name">
			{project.name}
		</h3>
		{#if project.description}
			<p class="mt-3 text-sm text-cream/75 leading-relaxed" property="description">
				{project.description}
			</p>
		{/if}
		{#if nickRole}
			<p class="mt-3 text-xs text-muted">
				Played {nickRole.toLowerCase()}
			</p>
		{/if}
		{#if project.albums && project.albums.length > 0}
			<p class="mt-3 text-xs text-muted italic">
				{project.albums.map((a) => `${a.title} (${a.year})`).join(' · ')}
			</p>
		{/if}
		{#if project.links.length > 0}
			<nav class="mt-5 flex flex-wrap gap-2" aria-label="{project.name} links">
				{#each project.links as link (link.url)}
					<LinkPill label={link.label} url={link.url} />
				{/each}
			</nav>
		{/if}
	</div>
</article>

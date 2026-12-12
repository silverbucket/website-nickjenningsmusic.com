<script lang="ts">
	let { src, width, height, alt }: { src?: string; width?: number; height?: number; alt: string } =
		$props();
</script>

<div class="aspect-[3/2] overflow-hidden bg-surface">
	{#if src}
		<img
			{src}
			{width}
			{height}
			{alt}
			property="image"
			loading="lazy"
			decoding="async"
			class="w-full h-full object-cover brightness-[0.96] transition-all duration-700 group-hover:brightness-100 group-hover:scale-[1.02]"
		/>
	{:else}
		<svg
			viewBox="0 0 120 80"
			class="w-full h-full text-cream/10"
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
		>
			<g fill="none" stroke="currentColor" stroke-width="0.4">
				<circle cx="60" cy="40" r="26" />
				<circle cx="60" cy="40" r="20" />
				<circle cx="60" cy="40" r="14" />
				<circle cx="60" cy="40" r="3" />
			</g>
		</svg>
	{/if}
</div>

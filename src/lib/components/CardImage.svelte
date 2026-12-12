<script lang="ts">
	let { src, width, height, alt }: { src: string; width?: number; height?: number; alt: string } =
		$props();
</script>

<div class="aspect-[3/2] overflow-hidden bg-surface">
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
</div>

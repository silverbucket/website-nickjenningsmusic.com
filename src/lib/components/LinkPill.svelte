<script lang="ts">
	const SOCIAL_LABELS = new Set(['Instagram', 'Facebook', 'TikTok']);

	let {
		label,
		url,
		variant
	}: { label: string; url: string; variant?: 'primary' | 'secondary' } = $props();

	const isSecondary = $derived(
		variant ? variant === 'secondary' : SOCIAL_LABELS.has(label)
	);
</script>

<a
	href={url}
	target="_blank"
	rel="noopener noreferrer"
	class="inline-flex items-center min-h-[44px] md:min-h-0 text-xs tracking-widest uppercase rounded-full transition-all duration-300 {isSecondary
		? 'border border-cream/20 text-cream/75 px-4 py-2.5 md:px-3.5 md:py-1.5 hover:border-gold/50 hover:text-gold'
		: 'border border-gold/50 text-gold px-5 py-3 md:px-4 md:py-2 hover:bg-gold hover:text-surface hover:border-gold'}"
>
	{label}
</a>

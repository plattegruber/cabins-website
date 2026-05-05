<script lang="ts">
	import { scrollToSection } from '$lib/scroll.svelte';

	const listenLinks = [
		['Spotify', '#'],
		['Apple Music', '#'],
		['Bandcamp', '#'],
		['YouTube', '#']
	] as const;
	const elsewhereLinks = [
		['Instagram', '#'],
		['TikTok', '#'],
		['Bluesky', '#']
	] as const;
	const siteLinks = [
		['Music', 'music'],
		['Shows', 'shows'],
		['Notes', 'notes'],
		['Contact', 'contact']
	] as const;
</script>

<footer
	class="relative overflow-hidden border-t border-bone/10 bg-ink px-6 pt-24 pb-8 md:px-12 lg:px-16"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0"
		style="background: radial-gradient(circle at 50% 100%, rgba(255,61,36,0.18) 0%, rgba(232,90,43,0.10) 30%, transparent 55%);"
	></div>

	<div
		class="relative grid items-start gap-12 border-b border-bone/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-16"
	>
		<div>
			<h3
				class="m-0 font-display text-[clamp(72px,12vw,220px)] leading-[0.86] tracking-[-0.03em] text-red uppercase"
				style="text-shadow: 0 0 60px rgba(255,61,36,0.35);"
			>Cabins</h3>
			<p class="m-0 mt-5 max-w-[320px] font-serif text-lg leading-[1.45] text-dust italic">
				shelter from the noise. acoustic songs for pop punk hearts. recorded mostly alone, in the
				midwest.
			</p>
		</div>

		<div>
			<div
				class="mb-5 font-display-alt text-[11px] font-bold tracking-[0.28em] text-red uppercase"
			>Listen</div>
			{#each listenLinks as [label, href] (label)}
				<!-- svelte-ignore a11y_invalid_attribute -->
				<a
					{href}
					onclick={(e) => e.preventDefault()}
					class="block py-2 font-sans text-[15px] text-bone no-underline transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:text-red"
				>{label}</a>
			{/each}
		</div>

		<div>
			<div
				class="mb-5 font-display-alt text-[11px] font-bold tracking-[0.28em] text-red uppercase"
			>Elsewhere</div>
			{#each elsewhereLinks as [label, href] (label)}
				<!-- svelte-ignore a11y_invalid_attribute -->
				<a
					{href}
					onclick={(e) => e.preventDefault()}
					class="block py-2 font-sans text-[15px] text-bone no-underline transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:text-red"
				>{label}</a>
			{/each}
		</div>

		<div>
			<div
				class="mb-5 font-display-alt text-[11px] font-bold tracking-[0.28em] text-red uppercase"
			>The Site</div>
			{#each siteLinks as [label, id] (id)}
				<a
					href={`#${id}`}
					onclick={(e) => {
						e.preventDefault();
						scrollToSection(id);
					}}
					class="block py-2 font-sans text-[15px] text-bone no-underline transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:text-red"
				>{label}</a>
			{/each}
		</div>
	</div>

	<div
		class="relative flex flex-wrap items-center justify-between gap-4 pt-7 font-mono text-[11px] tracking-[0.08em] text-fog uppercase"
	>
		<span>© 2026 Cabins Music · all rights reserved</span>
		<span>made in the midwest · ≈ 4am</span>
	</div>
</footer>

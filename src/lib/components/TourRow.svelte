<script lang="ts">
	type Show = {
		d: string;
		dd: string;
		y: string;
		dow: string;
		time: string;
		v: string;
		c: string;
		sup: string;
		sold: boolean;
		featured: boolean;
	};
	const { show }: { show: Show } = $props();
</script>

<div
	class={[
		'group relative grid items-start gap-6 border-b border-bone/10 py-8 transition-[padding-left] duration-[240ms] ease-[var(--ease-out-cabins)] md:grid-cols-[180px_1fr_auto] md:items-center md:gap-12',
		!show.sold && 'hover:pl-4'
	]}
>
	{#if show.featured}
		<span
			class="absolute -left-2 top-6 rounded-lg border border-amber bg-ink px-2.5 py-[3px] font-display-alt text-[10px] font-bold tracking-[0.32em] text-amber uppercase"
		>
			Next show
		</span>
	{/if}

	<div>
		<div class="flex items-baseline gap-3">
			<span
				class="font-display text-4xl leading-[0.9] tracking-[-0.02em] uppercase"
				class:text-fog={show.sold}
				class:text-red={!show.sold}
			>{show.d}</span>
			<span
				class="font-display text-6xl leading-[0.9] tracking-[-0.03em]"
				class:text-fog={show.sold}
				class:text-bone={!show.sold}
			>{show.dd}</span>
		</div>
		<div
			class="mt-2 font-mono text-[11px] font-medium tracking-[0.16em] text-dust uppercase"
		>{show.y} · {show.dow} · {show.time}</div>
	</div>

	<div>
		<h3
			class={[
				'm-0 font-display-alt text-2xl font-semibold tracking-[0.005em] uppercase md:text-3xl',
				show.sold ? 'text-fog line-through' : 'text-bone'
			]}
			style:text-decoration-color="var(--color-red)"
			style:text-decoration-thickness="1.5px"
		>
			{show.v}
		</h3>
		<p class="m-0 mt-1.5 font-sans text-sm text-dust">
			{show.c}{#if show.sup}<span class="ml-2 font-serif text-[15px] text-cream italic">· {show.sup}</span>{/if}
		</p>
	</div>

	{#if show.sold}
		<span
			class="inline-flex cursor-default items-center gap-2 border-[1.5px] border-bone/10 px-5 py-3.5 font-display-alt text-xs font-bold tracking-[0.22em] text-fog uppercase no-underline"
		>
			Sold Out
		</span>
	{:else}
		<!-- svelte-ignore a11y_invalid_attribute -->
		<a
			href="#"
			onclick={(e) => e.preventDefault()}
			class="inline-flex cursor-pointer items-center gap-2 border-[1.5px] border-bone/[0.18] bg-transparent px-5 py-3.5 font-display-alt text-xs font-bold tracking-[0.22em] text-bone uppercase no-underline transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:border-red hover:bg-red hover:text-ink"
		>
			Tickets
			<span class="inline-block transition-transform duration-150 ease-out group-hover:translate-x-1">→</span>
		</a>
	{/if}
</div>

<script lang="ts">
	type Props = {
		track: { n: string; t: string; d: string; released: string; note: string; tag: string };
		index: number;
		playing: boolean;
		onPlay: () => void;
	};
	const { track, index, playing, onPlay }: Props = $props();

	// Each card has its own stage-light: red, ember, amber across tracks 01/02/03.
	const accentVar = $derived(
		index === 0 ? 'var(--color-red)' : index === 1 ? 'var(--color-ember)' : 'var(--color-amber)'
	);
	const glowRgba = $derived(
		index === 0
			? 'rgba(255,61,36,0.22)'
			: index === 1
				? 'rgba(232,90,43,0.22)'
				: 'rgba(217,122,43,0.22)'
	);

	const cardBg = $derived(playing ? 'bg-ink-soft' : 'bg-ink');
	const titleClr = $derived(playing ? 'text-red' : 'text-bone');
	const playBtn = $derived(
		playing
			? 'border-red bg-red shadow-[0_0_32px_rgba(255,61,36,0.55)]'
			: 'border-bone/[0.18] bg-ink/60 group-hover:border-red'
	);
	const glowOpacity = $derived(playing ? 'opacity-100' : 'opacity-0 group-hover:opacity-55');
</script>

<button
	type="button"
	onclick={onPlay}
	class={[
		'group relative flex min-h-[380px] cursor-pointer flex-col overflow-hidden p-7 text-left transition-colors duration-[240ms] ease-[var(--ease-out-cabins)]',
		cardBg
	]}
	aria-pressed={playing}
>
	<span
		aria-hidden="true"
		class={[
			'pointer-events-none absolute inset-0 transition-opacity duration-[440ms] ease-[var(--ease-out-cabins)]',
			glowOpacity
		]}
		style="background: radial-gradient(circle at 70% 30%, {glowRgba}, transparent 55%);"
	></span>

	<div class="relative mb-auto flex items-center gap-3">
		<span class="m-0 font-mono text-[11px] font-semibold tracking-[0.16em]" style:color={accentVar}>
			{track.n}
		</span>
		<span class="m-0 font-mono text-[11px] font-semibold tracking-[0.16em] text-dust">
			· {track.released}
		</span>
		<span
			class="ml-auto font-display-alt text-[10px] font-bold tracking-[0.3em] text-dust uppercase"
		>
			{track.tag}
		</span>
	</div>

	<!-- Big play button -->
	<span
		aria-hidden="true"
		class={[
			'absolute top-6 right-6 grid h-14 w-14 place-items-center rounded-full border-[1.5px] transition-all duration-[240ms] ease-[var(--ease-out-cabins)]',
			playBtn
		]}
	>
		{#if playing}
			<span class="flex h-[18px] items-end gap-[3px]">
				<span class="w-[3px] bg-ink [animation:cabins-eq-0_0.7s_ease-in-out_infinite_alternate]"
				></span>
				<span class="w-[3px] bg-ink [animation:cabins-eq-1_0.8s_ease-in-out_infinite_alternate]"
				></span>
				<span class="w-[3px] bg-ink [animation:cabins-eq-2_0.9s_ease-in-out_infinite_alternate]"
				></span>
				<span class="w-[3px] bg-ink [animation:cabins-eq-0_1s_ease-in-out_infinite_alternate]"
				></span>
			</span>
		{:else}
			<span
				class="ml-[3px] h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-bone transition-colors duration-150 group-hover:border-l-red"
			></span>
		{/if}
	</span>

	<h3
		class={[
			'relative m-0 mt-6 mb-3.5 font-display text-[clamp(36px,4.4vw,72px)] leading-[0.88] tracking-[-0.02em] uppercase transition-colors duration-[240ms] ease-[var(--ease-out-cabins)]',
			titleClr
		]}
	>
		{track.t}
	</h3>
	<p class="relative m-0 mb-6 font-serif text-base leading-[1.5] text-cream italic">
		{track.note}
	</p>

	<div
		class="relative flex items-center justify-between border-t border-bone/10 pt-4 font-mono text-[11px] tracking-[0.08em] text-dust uppercase"
	>
		<span>{playing ? 'Now playing' : 'Listen'}</span>
		<span>{track.d}</span>
	</div>
</button>

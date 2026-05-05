<script lang="ts">
	type PlatformName =
		| 'Spotify'
		| 'Apple Music'
		| 'Bandcamp'
		| 'YouTube Music'
		| 'Tidal'
		| 'SoundCloud';

	const platforms: Array<{ name: PlatformName; sub: string; accent: string }> = [
		{ name: 'Spotify', sub: 'Pre-save the EP', accent: '#1DB954' },
		{ name: 'Apple Music', sub: 'Add to library', accent: '#FA243C' },
		{ name: 'Bandcamp', sub: 'Buy + download', accent: '#629AA9' },
		{ name: 'YouTube Music', sub: 'Listen free', accent: '#FF0000' },
		{ name: 'Tidal', sub: 'Lossless', accent: '#FFFFFF' },
		{ name: 'SoundCloud', sub: 'Demos + b-sides', accent: '#FF7700' }
	];
</script>

<section
	class="relative overflow-hidden border-y border-bone/10 bg-ink-soft px-6 py-12 md:px-12 md:py-16 lg:px-16"
	data-screen-label="Listen"
>
	<div class="relative mb-8 flex flex-wrap items-baseline gap-x-6 gap-y-3">
		<span class="hidden h-px w-10 bg-red sm:inline-block"></span>
		<span
			class="font-display-alt text-[11px] font-bold tracking-[0.32em] text-red uppercase"
		>Listen on</span>
		<span class="hidden h-px w-10 bg-red sm:inline-block"></span>
		<p class="m-0 font-serif text-base text-dust italic">
			everywhere you stream music. ↘
		</p>
	</div>

	<div
		class="relative grid grid-cols-2 gap-px border border-bone/10 bg-bone/10 sm:grid-cols-3 lg:grid-cols-6"
	>
		{#each platforms as p (p.name)}
			<!-- svelte-ignore a11y_invalid_attribute -->
			<a
				href="#"
				onclick={(e) => e.preventDefault()}
				class="group relative flex min-h-[140px] cursor-pointer flex-col justify-between gap-2 overflow-hidden bg-ink-soft p-7 no-underline transition-colors duration-[240ms] ease-[var(--ease-out-cabins)] hover:bg-ink"
			>
				<span
					class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:opacity-100"
					style="background: radial-gradient(circle at 80% 20%, {p.accent}33, transparent 55%);"
				></span>

				<div class="relative flex items-center justify-between">
					<span
						class="flex text-bone transition-[color,filter] duration-[240ms] ease-[var(--ease-out-cabins)]"
						style:--accent={p.accent}
					>
						<svg
							viewBox="0 0 24 24"
							class="h-7 w-7 fill-current transition-[color,filter] duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:[color:var(--accent)] group-hover:[filter:drop-shadow(0_0_12px_var(--accent))]"
							aria-hidden="true"
						>
							{#if p.name === 'Spotify'}
								<path
									d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3c-.22.36-.7.48-1.06.26-2.9-1.78-6.55-2.18-10.85-1.2a.77.77 0 1 1-.34-1.5c4.7-1.07 8.74-.6 11.99 1.38.36.22.48.7.26 1.06zm1.47-3.27c-.28.45-.86.59-1.31.31-3.32-2.04-8.38-2.63-12.31-1.44a.96.96 0 1 1-.55-1.84c4.5-1.36 10.07-.7 13.86 1.66.45.28.59.86.31 1.31zm.13-3.4C15.1 8.27 8.4 8.04 4.6 9.2a1.15 1.15 0 1 1-.66-2.2C8.4 5.65 15.78 5.92 20.4 8.6a1.15 1.15 0 1 1-1.16 1.99l-.17.04z"
								/>
							{:else if p.name === 'Apple Music'}
								<path
									d="M19.5 5.5c0-1.1-.9-2-2-2h-11c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2v-13zm-3 1.6v6.7c0 1.1-.4 2.1-1.5 2.4-.3.1-.6.1-.9.1-1.2 0-2.2-.8-2.2-2 0-1.3 1.1-2.1 2.4-2.1.3 0 .6.1.9.2V8.6l-4.7 1V15c0 1.1-.4 2.1-1.5 2.4-.3.1-.6.1-.9.1-1.2 0-2.2-.8-2.2-2 0-1.3 1.1-2.1 2.4-2.1.3 0 .6.1.9.2V7.7c0-.5.3-.9.8-1l5.3-1.1c.6-.1 1.2.3 1.2 1z"
								/>
							{:else if p.name === 'Bandcamp'}
								<path d="M2 18.5L8 5.5h14l-6 13H2z" />
							{:else if p.name === 'YouTube Music'}
								<path
									d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18.4a8.4 8.4 0 1 1 0-16.8 8.4 8.4 0 0 1 0 16.8zM9.6 8v8l7-4-7-4z"
								/>
							{:else if p.name === 'Tidal'}
								<path
									d="M12 7.2L7.6 11.6 3.2 7.2 7.6 2.8 12 7.2zm0 0l4.4-4.4 4.4 4.4-4.4 4.4L12 7.2zm0 8.8l-4.4-4.4L12 7.2l4.4 4.4-4.4 4.4zm0 0l-4.4 4.4L3.2 16l4.4-4.4 4.4 4.4zm0 0l4.4 4.4 4.4-4.4-4.4-4.4-4.4 4.4z"
								/>
							{:else if p.name === 'SoundCloud'}
								<path
									d="M2 16v-3a.5.5 0 0 1 1 0v3a.5.5 0 0 1-1 0zm2 1.5v-6a.5.5 0 0 1 1 0v6a.5.5 0 0 1-1 0zm2 0v-7a.5.5 0 0 1 1 0v7a.5.5 0 0 1-1 0zm2 0V9.5a.5.5 0 0 1 1 0V17.5a.5.5 0 0 1-1 0zm2 0V8a.5.5 0 0 1 1 0V17.5a.5.5 0 0 1-1 0zm2.4 0V7c0-1.1.9-2 2-2 .85 0 1.6.55 1.88 1.32.4-.2.85-.32 1.32-.32 1.66 0 3 1.34 3 3 0 .15-.01.3-.04.45.92.36 1.54 1.25 1.54 2.3 0 1.38-1.12 2.5-2.5 2.5h-7c-.66 0-1.2-.54-1.2-1.2V17.5z"
								/>
							{/if}
						</svg>
					</span>
					<span
						class="font-mono text-sm text-dust transition-all duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red"
					>↗</span>
				</div>

				<div class="relative">
					<h3
						class="m-0 font-display-alt text-[22px] font-semibold tracking-[0.005em] text-bone uppercase"
					>
						{p.name}
					</h3>
					<p class="m-0 font-mono text-[10px] tracking-[0.18em] text-dust uppercase">
						{p.sub}
					</p>
				</div>
			</a>
		{/each}
	</div>
</section>

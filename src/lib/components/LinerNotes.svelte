<script lang="ts">
	const entries = [
		{
			d: 'APR 12, 2026',
			ttl: 'on the way to the basement',
			body: 'started writing what would become spare room in the parking lot of a target. nothing in my head except the chord. my phone died halfway through.',
			tag: 'Writing'
		},
		{
			d: 'MAR 03, 2026',
			ttl: 'the loud band years',
			body: 'someone asked why i don’t scream anymore. i tried to explain it but the answer is just — i wanted to hear myself for a minute. that’s all.',
			tag: 'Note'
		},
		{
			d: 'JAN 28, 2026',
			ttl: 'four songs i can’t stop playing',
			body: 'pinegrove · old friends. julien baker · turn out the lights. the wonder years · cardinals. and a phoebe bridgers cover i can’t name yet.',
			tag: 'Listening'
		}
	];
</script>

<section
	id="notes"
	class="relative border-t border-bone/10 bg-ink px-6 py-24 md:px-12 md:py-32 lg:px-16 lg:py-[140px]"
	data-screen-label="Notes"
>
	<div class="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:gap-8">
		<div>
			<div
				class="mb-4 font-display-alt text-xs font-bold tracking-[0.28em] text-red uppercase"
			>Liner Notes · Journal</div>
			<h2
				class="m-0 font-display text-[clamp(56px,11vw,200px)] leading-[0.84] tracking-[-0.025em] text-bone uppercase"
			>
				Notes from<br />the Room
			</h2>
		</div>
		<p class="m-0 max-w-[360px] font-serif text-lg text-dust italic md:text-right md:text-[22px]">
			thoughts between songs. unedited, mostly written at 2am.
		</p>
	</div>

	<div class="grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each entries as e (e.ttl)}
			<article
				class="group relative flex min-h-[280px] cursor-pointer flex-col overflow-hidden border border-bone/10 bg-ink-soft p-8 transition-[border-color,background-color] duration-[240ms] ease-[var(--ease-out-cabins)] hover:border-red"
			>
				<span
					class="absolute right-0 top-0 border-b border-l border-bone/10 px-3 py-2 font-display-alt text-[10px] font-bold tracking-[0.32em] text-amber uppercase"
				>{e.tag}</span>
				<div
					class="mb-4 font-mono text-[11px] font-medium tracking-[0.16em] text-dust uppercase"
				>{e.d}</div>
				<h3
					class="m-0 mb-4 font-serif text-[28px] leading-[1.15] text-bone italic transition-colors duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:text-red"
				>
					{e.ttl}
				</h3>
				<p class="m-0 font-sans text-[15px] leading-[1.6] text-cream">{e.body}</p>
				<div class="mt-auto pt-6">
					<span
						class="font-display-alt text-[10px] font-bold tracking-[0.32em] text-red uppercase opacity-50 transition-opacity duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:opacity-100"
					>
						Keep reading →
					</span>
				</div>
			</article>
		{/each}
	</div>

	<div class="mt-14 text-center">
		<!-- svelte-ignore a11y_invalid_attribute -->
		<a
			href="#"
			onclick={(e) => e.preventDefault()}
			class="border-b-[1.5px] border-red py-3 font-display-alt text-xs font-bold tracking-[0.22em] text-red uppercase no-underline"
		>
			Read the archive →
		</a>
	</div>
</section>

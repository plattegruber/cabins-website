<script lang="ts">
	const items = [
		{
			k: 'For booking',
			v: 'booking@cabins.music',
			sub: 'Mike Halloran · The Roughage Group'
		},
		{
			k: 'For press / interviews',
			v: 'press@cabins.music',
			sub: 'EPK + photos available on request'
		},
		{
			k: 'For everything else',
			v: 'hi@cabins.music',
			sub: 'i read these. probably can’t reply to all of them. sorry in advance.'
		},
		{
			k: 'Mailing address',
			v: 'PO Box 8814 · St. Louis, MO 63101',
			sub: 'send letters. tapes. anything you want to send.'
		}
	];
</script>

<section
	id="contact"
	class="grid items-start gap-12 border-t border-bone/10 bg-ink px-6 py-24 md:grid-cols-[1fr_1.4fr] md:gap-20 md:px-12 md:py-32 lg:px-16 lg:py-[140px]"
	data-screen-label="Contact"
>
	<div>
		<div class="mb-4 font-display-alt text-xs font-bold tracking-[0.28em] text-red uppercase">
			Contact
		</div>
		<h2
			class="m-0 mb-6 font-display text-[clamp(48px,7vw,120px)] leading-[0.86] tracking-[-0.025em] text-bone uppercase"
		>
			Get in<br />touch.
		</h2>
		<p class="m-0 max-w-[380px] font-serif text-lg leading-[1.45] text-cream italic md:text-[22px]">
			basement-show booking, press, or just to say something — these inboxes are real.
		</p>
	</div>

	<div class="flex flex-col">
		{#each items as it (it.k)}
			<!-- svelte-ignore a11y_invalid_attribute -->
			<a
				href="#"
				onclick={(e) => e.preventDefault()}
				class="group grid cursor-pointer grid-cols-1 items-baseline gap-2 border-b border-bone/10 py-7 no-underline transition-[padding-left] duration-[240ms] ease-[var(--ease-out-cabins)] hover:pl-4 md:grid-cols-[180px_1fr] md:gap-8"
			>
				<div
					class="m-0 font-display-alt text-[11px] font-bold tracking-[0.28em] text-dust uppercase transition-colors duration-150 ease-out group-hover:text-red"
				>
					{it.k}
				</div>
				<div>
					<div
						class="m-0 font-display-alt text-xl font-semibold tracking-[0.005em] text-bone uppercase transition-colors duration-150 ease-out group-hover:text-red md:text-2xl"
					>
						{it.v}<span
							class="ml-3 inline-block -translate-x-2 text-red opacity-0 transition-all duration-[240ms] ease-[var(--ease-out-cabins)] group-hover:translate-x-0 group-hover:opacity-100"
						>↗</span>
					</div>
					<p class="m-0 mt-2 font-serif text-[15px] leading-[1.4] text-dust italic">{it.sub}</p>
				</div>
			</a>
		{/each}
	</div>
</section>

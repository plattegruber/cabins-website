<script lang="ts">
	import { base } from '$app/paths';
</script>

<section
	id="about"
	class="relative grid items-center gap-12 border-t border-paper bg-bone px-6 py-24 text-ink md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-12 md:py-32 lg:px-16 lg:py-[140px]"
	data-screen-label="About"
>
	<!-- Paper grain overlay -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 opacity-50 mix-blend-multiply"
		style="background-image: radial-gradient(rgba(168,158,144,0.18) 1px, transparent 1px); background-size: 4px 4px;"
	></div>

	<div
		class="absolute right-6 top-6 font-mono text-[10px] font-medium tracking-[0.32em] text-fog uppercase md:right-14 md:top-8"
	>Side B · Press</div>

	<!-- Press photo with red gel + paper drop-shadow -->
	<div
		class="relative aspect-[4/5] overflow-hidden border border-paper bg-ink-soft"
		style="box-shadow: 12px 12px 0 var(--color-paper);"
	>
		<div
			class="absolute inset-0 bg-cover bg-[center_25%]"
			style="background-image: url('{base}/assets/photo_red_hoodie.jpg'); filter: grayscale(0.55) contrast(1.2) brightness(0.7);"
		></div>
		<div
			aria-hidden="true"
			class="absolute inset-0 mix-blend-multiply"
			style="background: radial-gradient(circle at 30% 30%, rgba(255,61,36,0.5), rgba(196,40,20,0.18) 45%, transparent 75%);"
		></div>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay"
			style="background-image: radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 3px 3px;"
		></div>
		<span
			class="absolute bottom-4 left-4 border border-bone/[0.18] bg-ink/60 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.22em] text-red uppercase backdrop-blur-md"
		>St. Louis · 2026</span>
	</div>

	<div class="relative">
		<div class="mb-4 font-display-alt text-xs font-bold tracking-[0.28em] text-red uppercase">
			About · Press
		</div>
		<h2
			class="m-0 mb-8 font-display text-[clamp(48px,7.5vw,130px)] leading-[0.86] tracking-[-0.025em] text-ink uppercase"
		>
			<span class="text-red">Quiet</span> Songs<br />From a <span class="text-red">Loud</span><br
			/>Place.
		</h2>
		<p class="m-0 mb-7 max-w-[580px] font-serif text-[22px] leading-[1.35] text-ink italic md:text-[26px]">
			cabins is a solo project. acoustic pop punk songs about growing up, burning out, starting
			over, and trying to feel okay again.
		</p>
		<p class="m-0 mb-4 max-w-[580px] font-sans text-base leading-[1.7] text-fog">
			before this i was the loud one in a midwest punk band you probably never heard of. we toured
			in a van that smelled like fryer oil. somewhere between the last basement show and a long
			winter alone i stopped picking up the phone, picked up an acoustic guitar instead, and started
			writing the songs i used to scream — quieter.
		</p>
		<p class="m-0 max-w-[580px] font-sans text-base leading-[1.7] text-fog">
			cabins is what came of that. shelter from the noise. recorded mostly alone, mostly first
			takes. for the drive home, the spare room, the friend who says they&rsquo;re fine but
			isn&rsquo;t.
		</p>

		<dl
			class="mt-10 grid max-w-[580px] grid-cols-2 gap-6 border-t border-cream pt-8 md:grid-cols-3"
		>
			<div>
				<dt
					class="mb-2 font-display-alt text-[10px] font-bold tracking-[0.32em] text-amber uppercase"
				>Based</dt>
				<dd class="m-0 font-display-alt text-lg font-semibold leading-[1.2] text-ink">
					St. Louis, MO
				</dd>
			</div>
			<div>
				<dt
					class="mb-2 font-display-alt text-[10px] font-bold tracking-[0.32em] text-amber uppercase"
				>Sounds like</dt>
				<dd class="m-0 font-display-alt text-lg font-semibold leading-[1.2] text-ink">
					Acoustic pop punk
				</dd>
			</div>
			<div>
				<dt
					class="mb-2 font-display-alt text-[10px] font-bold tracking-[0.32em] text-amber uppercase"
				>Press kit</dt>
				<dd class="m-0 font-display-alt text-lg font-semibold leading-[1.2]">
					<!-- svelte-ignore a11y_invalid_attribute -->
					<a
						href="#"
						onclick={(e) => e.preventDefault()}
						class="border-b-[1.5px] border-red pb-0.5 text-red no-underline"
					>Download</a>
				</dd>
			</div>
		</dl>
	</div>
</section>

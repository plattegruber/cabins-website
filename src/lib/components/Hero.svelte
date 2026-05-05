<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { scrollToSection } from '$lib/scroll.svelte';

	let scrollY = $state(0);

	onMount(() => {
		const onScroll = () => (scrollY = window.scrollY);
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	const photoTransform = $derived(
		`translate3d(0, ${scrollY * 0.18}px, 0) scale(${1 + scrollY * 0.0002})`
	);
	const wordTransform = $derived(`translateY(${-scrollY * 0.25}px)`);
</script>

<section
	id="home"
	class="relative isolate min-h-screen overflow-hidden bg-ink"
	data-screen-label="Hero"
>
	<!-- Photo background with parallax -->
	<div
		aria-hidden="true"
		class="absolute inset-0 bg-cover bg-[center_30%] opacity-[0.58] will-change-transform"
		style="background-image: url('{base}/assets/photo_red_hoodie.jpg'); filter: grayscale(0.45) contrast(1.18) brightness(0.65); transform: {photoTransform}; transform-origin: center 30%;"
	></div>

	<!-- Red gel light -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 mix-blend-multiply"
		style="background: radial-gradient(circle at 70% 38%, rgba(255,61,36,0.55) 0%, rgba(196,40,20,0.22) 38%, transparent 72%);"
	></div>

	<!-- Mega wordmark -->
	<h1
		class="pointer-events-none absolute inset-x-0 top-[12%] m-0 text-center font-display text-[clamp(120px,32vw,540px)] leading-[0.82] tracking-[-0.035em] text-red uppercase mix-blend-screen will-change-transform"
		style="transform: {wordTransform}; text-shadow: 0 0 80px rgba(255,61,36,0.35);"
	>
		CABINS
	</h1>

	<!-- Inner vignette + grain -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0"
		style="box-shadow: inset 0 0 220px rgba(0,0,0,0.85), inset 0 -120px 120px rgba(0,0,0,0.6);"
	></div>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay"
		style="background-image: radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px); background-size: 3px 3px, 7px 7px; background-position: 0 0, 1px 2px;"
	></div>

	<!-- Bottom row: tagline (left), next-show stamp (right) -->
	<div
		class="absolute inset-x-0 bottom-12 z-[2] flex flex-col items-start gap-8 px-6 sm:px-10 md:bottom-14 md:grid md:grid-cols-2 md:items-end md:gap-8 md:px-12 lg:px-16"
	>
		<div class="max-w-[520px]">
			<div
				class="mb-3.5 flex items-center gap-3 font-display-alt text-[12px] font-bold tracking-[0.28em] text-red uppercase"
			>
				<span
					class="h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_10px_rgba(255,61,36,0.7)] [animation:cabins-pulse_2.4s_ease-in-out_infinite]"
				></span>
				New EP · Out Oct 04
			</div>
			<p
				class="m-0 font-serif text-[clamp(20px,2.4vw,32px)] leading-[1.25] text-bone italic"
			>
				quiet songs from a loud place. acoustic music for the nights when the show is over but the
				feelings aren&rsquo;t.
			</p>
		</div>

		<a
			href="#shows"
			onclick={(e) => {
				e.preventDefault();
				scrollToSection('shows');
			}}
			class="inline-flex cursor-pointer flex-col items-start rounded-lg border-[1.5px] border-red bg-ink/45 px-[18px] py-3.5 font-display-alt text-sm leading-[1.1] font-bold tracking-[0.08em] text-red uppercase no-underline backdrop-blur-md md:justify-self-end md:text-right"
		>
			Next show · Jul 24
			<small
				class="mt-1.5 font-display-alt text-[11px] font-medium tracking-[0.14em] text-bone opacity-85"
			>
				Copper Dollar Ranch · St. Louis
			</small>
		</a>
	</div>

	<!-- Scroll hint -->
	<div
		class="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.32em] text-bone/50 uppercase md:flex"
	>
		<span>Scroll</span>
		<span
			class="h-[30px] w-px"
			style="background: linear-gradient(to bottom, rgba(242,237,230,0.5), transparent);"
		></span>
	</div>
</section>

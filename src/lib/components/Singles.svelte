<script lang="ts">
	import { onDestroy } from 'svelte';
	import { start, stop } from '$lib/audioEngine';
	import SingleCard from './SingleCard.svelte';

	type TrackKey = 'spareRoom' | 'driveHome' | 'stillHere';

	const tracks: Array<{
		key: TrackKey;
		n: string;
		t: string;
		d: string;
		released: string;
		note: string;
		tag: string;
	}> = [
		{
			key: 'spareRoom',
			n: '01',
			t: 'Spare Room',
			d: '3:42',
			released: 'JAN 2026',
			note: 'wrote this one in december in a friend’s spare room. about the year i stopped picking up the phone.',
			tag: 'single'
		},
		{
			key: 'driveHome',
			n: '02',
			t: 'Drive Home',
			d: '2:58',
			released: 'MAR 2026',
			note: 'forty minutes of highway with nothing on the radio. you know the one.',
			tag: 'single'
		},
		{
			key: 'stillHere',
			n: '03',
			t: 'Still Here',
			d: '4:11',
			released: 'JUN 2026',
			note: 'less of a song, more of a note to self. recorded in one take, kept the breath in.',
			tag: 'single'
		}
	];

	let playing = $state<TrackKey | null>(null);

	const onPlay = (key: TrackKey) => {
		if (playing === key) {
			stop();
			playing = null;
		} else {
			start(key);
			playing = key;
		}
	};

	onDestroy(() => stop());
</script>

<section
	id="music"
	class="relative border-t border-bone/10 bg-ink px-6 py-24 md:px-12 md:py-32 lg:px-16 lg:py-[140px]"
	data-screen-label="Music"
>
	<div class="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:gap-8 lg:mb-[72px]">
		<div>
			<div
				class="mb-4 font-display-alt text-xs font-bold tracking-[0.28em] text-red uppercase"
			>Recent · 2026</div>
			<h2
				class="m-0 font-display text-[clamp(56px,11vw,200px)] leading-[0.84] tracking-[-0.025em] text-bone uppercase"
			>
				The<br />Singles
			</h2>
		</div>
		<p class="m-0 max-w-[360px] font-serif text-lg text-dust italic md:text-right md:text-[22px]">
			three songs leading up to the EP. press play, leave it on.
		</p>
	</div>

	<div
		class="grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-2 lg:grid-cols-3"
	>
		{#each tracks as tr, i (tr.key)}
			<SingleCard track={tr} index={i} playing={playing === tr.key} onPlay={() => onPlay(tr.key)} />
		{/each}
	</div>

	<!-- EP tease -->
	<div
		class="relative mt-16 grid items-center gap-8 overflow-hidden border border-bone/10 bg-ink-soft px-7 py-9 md:mt-[72px] md:grid-cols-[1fr_auto] md:gap-12 md:px-12 md:py-11"
	>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0"
			style="background: radial-gradient(circle at 95% 50%, rgba(217,122,43,0.22), transparent 55%), radial-gradient(circle at 5% 50%, rgba(255,61,36,0.10), transparent 50%);"
		></div>
		<div class="relative">
			<div
				class="mb-2.5 font-display-alt text-[11px] font-bold tracking-[0.32em] text-amber uppercase"
			>Coming · OCT 04</div>
			<h3
				class="m-0 mb-2 font-display text-[clamp(36px,5vw,72px)] leading-[0.92] tracking-[-0.02em] text-bone uppercase"
			>
				Shelter From The Noise
			</h3>
			<p class="m-0 max-w-[520px] font-serif text-base text-dust italic md:text-lg leading-[1.4]">
				five songs i wrote between basements and waiting rooms. acoustic, mostly first takes.
				recorded alone.
			</p>
		</div>
		<!-- svelte-ignore a11y_invalid_attribute -->
		<a
			href="#"
			onclick={(e) => e.preventDefault()}
			class="relative inline-flex flex-col items-start rounded-lg border-[1.5px] border-red px-5 py-3.5 font-display-alt text-sm leading-[1.1] font-bold tracking-[0.1em] text-red uppercase no-underline"
		>
			Pre-save · Spotify
			<small
				class="mt-1 font-display-alt text-[11px] font-medium tracking-[0.14em] text-bone opacity-85"
			>or wait, that&rsquo;s fine too</small>
		</a>
	</div>
</section>

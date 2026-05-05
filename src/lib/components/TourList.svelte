<script lang="ts">
	import TourRow from './TourRow.svelte';
	import { scrollToSection } from '$lib/scroll.svelte';

	const shows = [
		{
			id: 's1',
			d: 'JUL',
			dd: '24',
			y: '2026',
			dow: 'THU',
			time: '8:00 PM',
			v: 'Copper Dollar Ranch',
			c: 'St. Louis, MO',
			sup: 'with Annie Bloom',
			sold: false,
			featured: true
		},
		{
			id: 's2',
			d: 'AUG',
			dd: '09',
			y: '2026',
			dow: 'SAT',
			time: '7:30 PM',
			v: 'The Basement',
			c: 'Nashville, TN',
			sup: 'acoustic, just me.',
			sold: true,
			featured: false
		}
	];
</script>

<section
	id="shows"
	class="relative border-t border-bone/10 bg-ink px-6 py-24 md:px-12 md:py-32 lg:px-16 lg:py-[140px]"
	data-screen-label="Tour"
>
	<div class="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:gap-8">
		<div>
			<div
				class="mb-4 font-display-alt text-xs font-bold tracking-[0.28em] text-red uppercase"
			>On Tour · 2026</div>
			<h2
				class="m-0 font-display text-[clamp(56px,11vw,200px)] leading-[0.84] tracking-[-0.025em] text-bone uppercase"
			>
				Shows
			</h2>
		</div>
		<p class="m-0 font-serif text-lg text-dust italic md:text-right md:text-[22px]">
			just me and a guitar.
		</p>
	</div>

	<div>
		{#each shows as s (s.id)}
			<TourRow show={s} />
		{/each}
	</div>

	<div
		class="mt-14 flex flex-wrap items-center justify-between gap-6 border border-bone/10 bg-ink-soft px-6 py-7 md:px-8"
	>
		<p class="m-0 font-serif text-[17px] leading-[1.45] text-cream italic">
			more dates this fall — east coast run + a hometown show in december. mailing list gets them
			first.
		</p>
		<a
			href="#newsletter"
			onclick={(e) => {
				e.preventDefault();
				scrollToSection('newsletter');
			}}
			class="cursor-pointer border-[1.5px] border-bone/[0.18] px-4 py-2.5 font-display-alt text-[11px] font-bold tracking-[0.22em] text-bone uppercase no-underline transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:border-red hover:text-red"
		>
			Get the list
		</a>
	</div>
</section>

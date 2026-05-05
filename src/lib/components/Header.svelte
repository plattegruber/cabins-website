<script lang="ts">
	import { scrollState, scrollToSection } from '$lib/scroll.svelte';

	const items: Array<[string, string]> = [
		['home', 'Home'],
		['music', 'Music'],
		['shows', 'Shows'],
		['notes', 'Notes'],
		['about', 'About'],
		['contact', 'Contact']
	];

	let menuOpen = $state(false);

	const onNav = (id: string) => {
		menuOpen = false;
		scrollToSection(id);
	};
</script>

<header
	class="sticky top-0 z-40 grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-bone/10 bg-ink/72 px-5 py-4 backdrop-blur-xl md:px-10 lg:px-14"
>
	<a
		href="#home"
		onclick={(e) => {
			e.preventDefault();
			onNav('home');
		}}
		class="flex items-center gap-3 no-underline"
	>
		<span
			class="inline-block h-[7px] w-[7px] rounded-full bg-red shadow-[0_0_12px_rgba(255,61,36,0.7)] [animation:cabins-pulse_2.4s_ease-in-out_infinite]"
		></span>
		<span class="font-display text-2xl leading-none tracking-[-0.02em] text-red uppercase">
			CABINS
		</span>
	</a>

	<nav class="hidden justify-center gap-7 lg:flex">
		{#each items as [id, label] (id)}
			{@const isActive = scrollState.active === id}
			<a
				href={`#${id}`}
				onclick={(e) => {
					e.preventDefault();
					onNav(id);
				}}
				class="relative cursor-pointer py-1.5 font-display-alt text-xs font-bold tracking-[0.22em] uppercase transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:text-red"
				class:text-red={isActive}
				class:text-bone={!isActive}
			>
				{label}
				<span
					class="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-red transition-transform duration-[240ms] ease-[var(--ease-out-cabins)]"
					class:scale-x-100={isActive}
					class:scale-x-0={!isActive}
				></span>
			</a>
		{/each}
	</nav>

	<div class="flex items-center gap-3 justify-self-end">
		<button
			type="button"
			onclick={() => (menuOpen = !menuOpen)}
			aria-label="Toggle menu"
			aria-expanded={menuOpen}
			class="flex h-9 w-9 items-center justify-center border border-bone/[0.18] text-bone transition-colors duration-150 hover:border-red hover:text-red lg:hidden"
		>
			<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
				{#if menuOpen}
					<path d="M6 6l12 12M6 18L18 6" stroke-linecap="round" />
				{:else}
					<path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
				{/if}
			</svg>
		</button>

		<button
			type="button"
			onclick={() => onNav('shows')}
			class="cursor-pointer border-0 bg-red px-5 py-2.5 font-display-alt text-xs font-bold tracking-[0.18em] text-ink uppercase transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:bg-red-glow"
		>
			Tickets
		</button>
	</div>
</header>

{#if menuOpen}
	<div
		class="fixed inset-x-0 top-[60px] z-30 border-b border-bone/10 bg-ink/95 backdrop-blur-xl lg:hidden"
	>
		<nav class="flex flex-col px-6 py-4">
			{#each items as [id, label] (id)}
				{@const isActive = scrollState.active === id}
				<a
					href={`#${id}`}
					onclick={(e) => {
						e.preventDefault();
						onNav(id);
					}}
					class="border-b border-bone/10 py-4 font-display-alt text-sm font-bold tracking-[0.22em] uppercase last:border-b-0 hover:text-red"
					class:text-red={isActive}
					class:text-bone={!isActive}
				>
					{label}
				</a>
			{/each}
		</nav>
	</div>
{/if}

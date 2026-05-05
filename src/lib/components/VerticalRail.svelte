<script lang="ts">
	import { scrollState } from '$lib/scroll.svelte';
</script>

<div
	class="pointer-events-none fixed inset-y-0 right-[18px] z-30 hidden flex-col items-center justify-between pt-[90px] pb-[30px] lg:flex"
>
	<div class="flex flex-col gap-2">
		<span class="h-[7px] w-[7px] rounded-full bg-red"></span>
		<span class="h-[7px] w-[7px] rounded-full bg-red"></span>
	</div>
	<div class="relative my-6 flex w-px flex-1 flex-col items-center justify-center bg-bone/10">
		<span
			class="absolute left-1/2 h-[2px] w-3.5 -translate-x-1/2 -translate-y-1/2 bg-red transition-[top] duration-[80ms] ease-linear"
			style:top="{scrollState.progress * 100}%"
		></span>
	</div>
	<span
		class="t-vertical font-display-alt text-[11px] font-bold tracking-[0.32em] text-red uppercase"
	>
		Cabins · Music
	</span>
</div>

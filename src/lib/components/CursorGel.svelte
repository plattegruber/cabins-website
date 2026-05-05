<script lang="ts">
	import { onMount } from 'svelte';

	let el: HTMLDivElement | null = null;
	const target = { x: -9999, y: -9999 };
	const pos = { x: -9999, y: -9999 };
	let visible = false;

	onMount(() => {
		// Skip on touch-primary devices
		if (window.matchMedia?.('(pointer: coarse)').matches) return;

		const onMove = (e: MouseEvent) => {
			target.x = e.clientX;
			target.y = e.clientY;
			if (!visible) {
				pos.x = e.clientX;
				pos.y = e.clientY;
				visible = true;
			}
		};
		const onLeave = () => {
			visible = false;
			if (el) el.style.opacity = '0';
		};

		window.addEventListener('mousemove', onMove);
		window.addEventListener('mouseleave', onLeave);

		let raf = 0;
		const tick = () => {
			if (el && visible) {
				// Slow lerp — tape-deck not spring.
				pos.x += (target.x - pos.x) * 0.08;
				pos.y += (target.y - pos.y) * 0.08;
				el.style.transform = `translate3d(${pos.x - 320}px, ${pos.y - 320}px, 0)`;
				el.style.opacity = '1';
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);

		return () => {
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('mouseleave', onLeave);
			cancelAnimationFrame(raf);
		};
	});
</script>

<div
	bind:this={el}
	aria-hidden="true"
	class="pointer-events-none fixed top-0 left-0 z-[1] h-[640px] w-[640px] opacity-0 mix-blend-screen transition-opacity duration-[600ms] ease-[var(--ease-out-cabins)] will-change-[transform,opacity]"
	style="background: radial-gradient(circle, rgba(255,61,36,0.18) 0%, rgba(255,61,36,0.08) 30%, transparent 65%);"
></div>

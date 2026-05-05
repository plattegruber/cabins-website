// Shared reactive store for scroll progress + active section detection.
// Uses Svelte 5 runes via .svelte.ts so consumers reactively read the values.

const SECTION_IDS = ['home', 'music', 'shows', 'notes', 'about', 'newsletter', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

class ScrollState {
	progress = $state(0);
	active = $state<SectionId>('home');
	#raf = 0;

	mount() {
		if (typeof window === 'undefined') return () => {};
		const onScroll = () => {
			cancelAnimationFrame(this.#raf);
			this.#raf = requestAnimationFrame(() => this.#update());
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		this.#update();
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(this.#raf);
		};
	}

	#update() {
		const h = document.documentElement;
		const max = h.scrollHeight - h.clientHeight;
		this.progress = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
		let cur: SectionId = 'home';
		for (const id of SECTION_IDS) {
			const el = document.getElementById(id);
			if (!el) continue;
			const top = el.getBoundingClientRect().top;
			if (top - 100 <= 0) {
				// match the original quirk: skip newsletter for active marker
				if (id !== 'newsletter') cur = id;
			}
		}
		this.active = cur;
	}
}

export const scrollState = new ScrollState();

export function scrollToSection(id: string) {
	if (id === 'home') {
		window.scrollTo({ top: 0, behavior: 'smooth' });
		return;
	}
	const el = document.getElementById(id);
	if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' });
}

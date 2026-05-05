<script lang="ts">
	type SocialKey = 'instagram' | 'tiktok' | 'youtube' | 'bluesky' | 'bandcamp';

	const socials: Array<{ key: SocialKey; label: string; href: string }> = [
		{ key: 'instagram', label: 'Instagram', href: '#' },
		{ key: 'tiktok', label: 'TikTok', href: '#' },
		{ key: 'youtube', label: 'YouTube', href: '#' },
		{ key: 'bluesky', label: 'Bluesky', href: '#' },
		{ key: 'bandcamp', label: 'Bandcamp', href: '#' }
	];
</script>

<div
	class="pointer-events-none fixed inset-y-0 left-[18px] z-30 hidden flex-col items-center justify-center gap-3.5 lg:flex"
>
	<div class="pointer-events-auto flex flex-col gap-2.5">
		{#each socials as s (s.key)}
			<a
				href={s.href}
				onclick={(e) => e.preventDefault()}
				aria-label={s.label}
				class="group relative grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-bone/[0.18] bg-ink/50 text-bone no-underline backdrop-blur transition-all duration-[180ms] ease-[var(--ease-out-cabins)] hover:border-red hover:bg-red hover:text-ink"
			>
				<svg
					class="h-3.5 w-3.5 fill-current"
					viewBox="0 0 24 24"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
				>
					{#if s.key === 'instagram'}
						<path
							d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.17-.42-.37-1.06-.42-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.06-.37 2.23-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5 0-4.74.07-1.07.05-1.65.22-2.04.37-.51.2-.88.44-1.26.82-.38.38-.62.75-.82 1.26-.15.39-.32.97-.37 2.04C2.7 9.8 2.7 10.16 2.7 12s0 3.5.07 4.74c.05 1.07.22 1.65.37 2.04.2.51.44.88.82 1.26.38.38.75.62 1.26.82.39.15.97.32 2.04.37 1.24.07 1.6.07 4.74.07s3.5 0 4.74-.07c1.07-.05 1.65-.22 2.04-.37.51-.2.88-.44 1.26-.82.38-.38.62-.75.82-1.26.15-.39.32-.97.37-2.04.07-1.24.07-1.6.07-4.74s0-3.5-.07-4.74c-.05-1.07-.22-1.65-.37-2.04-.2-.51-.44-.88-.82-1.26-.38-.38-.75-.62-1.26-.82-.39-.15-.97-.32-2.04-.37C15.5 4 15.16 4 12 4zm0 3.05a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3zm5.16-2.05a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32z"
						/>
					{:else if s.key === 'tiktok'}
						<path
							d="M16.5 5.5c-1.07-.7-1.7-1.85-1.85-3.1V2H12v12.7c0 1.4-1.13 2.55-2.55 2.55-1.4 0-2.55-1.15-2.55-2.55 0-1.4 1.15-2.55 2.55-2.55.27 0 .53.04.78.12V9.6c-.26-.04-.52-.05-.78-.05-3.05 0-5.5 2.45-5.5 5.5s2.45 5.5 5.5 5.5 5.5-2.45 5.5-5.5V8.65c1.18.84 2.6 1.34 4.15 1.34V7.34c-1.05 0-2-.32-2.6-.84z"
						/>
					{:else if s.key === 'youtube'}
						<path
							d="M23.5 6.5a3 3 0 0 0-2.1-2.12C19.5 4 12 4 12 4s-7.5 0-9.4.38A3 3 0 0 0 .5 6.5C.13 8.4.13 12 .13 12s0 3.6.37 5.5a3 3 0 0 0 2.1 2.12C4.5 20 12 20 12 20s7.5 0 9.4-.38a3 3 0 0 0 2.1-2.12c.37-1.9.37-5.5.37-5.5s0-3.6-.37-5.5zM9.75 15.5v-7l6.25 3.5-6.25 3.5z"
						/>
					{:else if s.key === 'bluesky'}
						<path
							d="M6 3c2 0 5 2.5 6 6 1-3.5 4-6 6-6 2 0 3 1.5 3 4 0 2-1 3-3 3.5 1.5.3 3 1 3 3.5 0 3-3 7-6 7-2 0-3-2-3-4 0 2-1 4-3 4-3 0-6-4-6-7 0-2.5 1.5-3.2 3-3.5C4 10 3 9 3 7c0-2.5 1-4 3-4z"
						/>
					{:else}
						<path d="M0 18.5L6 5.5h18l-6 13H0z" />
					{/if}
				</svg>
				<span
					class="pointer-events-none absolute top-1/2 left-[calc(100%+10px)] -translate-y-1/2 border border-red bg-ink px-2 py-1 font-display-alt text-[10px] font-bold tracking-[0.22em] whitespace-nowrap text-red uppercase opacity-0 transition-opacity duration-[180ms] ease-[var(--ease-out-cabins)] group-hover:opacity-100"
				>
					{s.label}
				</span>
			</a>
		{/each}
	</div>
</div>

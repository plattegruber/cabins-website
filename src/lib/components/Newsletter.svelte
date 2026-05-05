<script lang="ts">
	type State = 'idle' | 'error' | 'submitting' | 'done';

	let email = $state('');
	let formState: State = $state('idle');
	let error = $state('');
	let focused = $state(false);

	const validate = (v: string) => {
		if (!v) return 'an email would help.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'that doesn’t look like an email.';
		return '';
	};

	const onSubmit = (e: SubmitEvent) => {
		e.preventDefault();
		const err = validate(email);
		if (err) {
			error = err;
			formState = 'error';
			return;
		}
		error = '';
		formState = 'submitting';
		setTimeout(() => (formState = 'done'), 900);
	};

	const onInput = (e: Event) => {
		email = (e.currentTarget as HTMLInputElement).value;
		if (formState === 'error') {
			formState = 'idle';
			error = '';
		}
	};

	const borderClass = $derived.by(() => {
		if (formState === 'error') return 'border-red';
		if (focused) return 'border-red';
		return 'border-bone/[0.18]';
	});
</script>

<section
	id="newsletter"
	class="relative overflow-hidden border-t border-bone/10 bg-ink px-6 py-32 text-center md:px-12 md:py-40 lg:px-16 lg:py-[160px]"
	data-screen-label="Newsletter"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -inset-[15%]"
		style="background: radial-gradient(circle at 50% 60%, rgba(255,61,36,0.32), transparent 55%);"
	></div>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
		style="background-image: radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 3px 3px;"
	></div>

	<div
		class="relative mb-5 inline-flex items-center gap-3 font-display-alt text-xs font-bold tracking-[0.32em] text-red uppercase"
	>
		<span
			class="h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_10px_rgba(255,61,36,0.7)] [animation:cabins-pulse_2.4s_ease-in-out_infinite]"
		></span>
		Mailing List
	</div>

	<h2
		class="relative m-0 mb-5 font-display text-[clamp(44px,8vw,140px)] leading-[0.84] tracking-[-0.025em] text-bone uppercase"
	>
		Write when<br />there&rsquo;s something
	</h2>
	<p
		class="relative m-0 mx-auto mb-10 max-w-[540px] font-serif text-lg leading-[1.45] text-cream italic md:text-[22px]"
	>
		i&rsquo;ll write when there&rsquo;s something. probably not often. no marketing, just notes from
		the room.
	</p>

	{#if formState === 'done'}
		<p
			class="relative m-0 mx-auto max-w-[480px] font-serif text-2xl text-red italic md:text-[26px]"
		>
			thanks. talk soon.<br />
			<span
				class="mt-4 block font-mono text-[11px] not-italic tracking-[0.18em] text-dust uppercase"
			>Check your inbox in a sec.</span>
		</p>
	{:else}
		<form
			onsubmit={onSubmit}
			class="relative mx-auto flex max-w-[560px] justify-center gap-0 border-[1.5px] bg-ink-soft transition-colors duration-150 ease-[var(--ease-out-cabins)] {borderClass}"
		>
			<input
				type="email"
				placeholder="you@somewhere.com"
				value={email}
				oninput={onInput}
				onfocus={() => (focused = true)}
				onblur={() => (focused = false)}
				disabled={formState === 'submitting'}
				aria-invalid={formState === 'error'}
				aria-describedby="newsletter-err"
				class="flex-1 border-0 bg-transparent p-5 font-sans text-base text-bone outline-0 placeholder:text-dust/70"
			/>
			<button
				type="submit"
				disabled={formState === 'submitting'}
				class="inline-flex min-w-[140px] cursor-pointer items-center justify-center gap-2 border-0 bg-red px-7 font-display-alt text-xs font-bold tracking-[0.22em] text-ink uppercase transition-colors duration-150 ease-[var(--ease-out-cabins)] hover:bg-red-glow"
			>
				{formState === 'submitting' ? '…sending' : 'Subscribe'}
			</button>
		</form>
		<div
			id="newsletter-err"
			role={formState === 'error' ? 'alert' : undefined}
			class="relative mt-3.5 min-h-[22px] font-serif text-[15px] text-red italic"
		>
			{formState === 'error' ? error : ''}
		</div>
	{/if}

	<div
		class="relative mt-6 flex flex-wrap justify-center gap-7 font-mono text-[11px] tracking-[0.18em] text-dust uppercase"
	>
		<span>· no spam</span>
		<span>· unsubscribe anytime</span>
		<span>· maybe four emails a year</span>
	</div>
</section>

<script lang="ts">
	import { onMount } from 'svelte';
	import { scrollState } from '$lib/scroll.svelte';

	import CursorGel from '$lib/components/CursorGel.svelte';
	import Header from '$lib/components/Header.svelte';
	import VerticalRail from '$lib/components/VerticalRail.svelte';
	import SocialRail from '$lib/components/SocialRail.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import ListenStrip from '$lib/components/ListenStrip.svelte';
	import Singles from '$lib/components/Singles.svelte';
	import LyricPull from '$lib/components/LyricPull.svelte';
	import TourList from '$lib/components/TourList.svelte';
	import LinerNotes from '$lib/components/LinerNotes.svelte';
	import About from '$lib/components/About.svelte';
	import Newsletter from '$lib/components/Newsletter.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';

	onMount(() => scrollState.mount());
</script>

<svelte:head>
	<title>Cabins — quiet songs from a loud place</title>
	<meta name="description" content="Cabins — quiet songs from a loud place. Acoustic music for the nights when the show is over but the feelings aren't." />
</svelte:head>

<div id="top">
	<CursorGel />
	<Header />
	<VerticalRail />
	<SocialRail />
	<Hero />
	<ListenStrip />
	<Singles />
	<LyricPull />
	<TourList />
	<LinerNotes />
	<About />
	<Newsletter />
	<Contact />
	<Footer />
</div>

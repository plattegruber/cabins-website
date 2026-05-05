<script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

<svelte:head>
	<title>Cabins — quiet songs from a loud place</title>
</svelte:head>

{@render children()}

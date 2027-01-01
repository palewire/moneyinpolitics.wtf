<script>
  import { onMount } from 'svelte';

  import CardList from './CardList.svelte';

  let { displayAll = true } = $props();
  let dictionary = $state.raw(null);

  // The search box and cards are added in the browser, once the words arrive.
  onMount(async () => {
    const response = await fetch('/api/dictionary.json');
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    dictionary = await response.json();
  });
</script>

<section id="card-container" class="card-container"
  >{#if dictionary}<CardList {dictionary} {displayAll} />{/if}</section>

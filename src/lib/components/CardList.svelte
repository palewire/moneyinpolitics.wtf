<script>
  import AboutCard from './AboutCard.svelte';
  import RequestCard from './RequestCard.svelte';
  import Card from './Card.svelte';

  /** @type {{ dictionary: Array<any>, displayAll?: boolean }} */
  let { dictionary, displayAll = true } = $props();

  // Sort alphabetically
  const sortByName = (a, b) => {
    const aName = a.word.toLowerCase();
    const bName = b.word.toLowerCase();
    if (aName < bName) {
      return -1;
    }
    if (aName > bName) {
      return 1;
    }
    return 0;
  };
  const items = $derived([...dictionary].sort(sortByName));

  // The parts of the page that are hidden while someone is searching
  const cardList = Array.from(document.getElementsByClassName('card--detail'));

  let val = $state('');
  const filtered = $derived(
    items.filter((x) => x.word.toLowerCase().includes(val.toLowerCase())),
  );
  // Word and About pages show the list only during a search, including one with
  // no results, so the request card can appear.
  const hide = $derived(!val && !displayAll);
  $effect(() => {
    const searching = Boolean(val);
    cardList.forEach((e) => e.classList.toggle('display-none', searching));
  });
</script>

<div class="search">
  <input bind:value={val} type="text" placeholder="Search a word...">
</div>

<section class="card-list {hide ? 'display-none': ''}">
  {#each filtered as obj, idx}
    <Card word={obj.word} type={obj.type} definitionList={obj.definition_list}></Card>
    {#if idx == 9 && !val}
      <AboutCard></AboutCard>
    {/if}
  {/each}
  {#if val && filtered.length == 0}
    <RequestCard word={val}></RequestCard>
  {/if}
</section>

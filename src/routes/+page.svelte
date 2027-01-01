<script>
  import Cards from '../lib/components/Cards.svelte';
  import Head from '../lib/components/Head.svelte';
  import Masthead from '../lib/components/Masthead.svelte';

  let { data } = $props();
  const meta = $derived(data.meta);
</script>

<Head
  title={meta.seo_headline}
  description={meta.seo_description}
  path="/"
  siteName={meta.site_name}
  locale={meta.locale}
  image={meta.social_image}
/>

<article><Masthead {meta} /><Cards /></article>

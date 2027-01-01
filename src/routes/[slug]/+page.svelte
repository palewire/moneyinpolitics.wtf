<script>
  import { onMount } from 'svelte';

  import Cards from '../../lib/components/Cards.svelte';
  import Head from '../../lib/components/Head.svelte';
  import Masthead from '../../lib/components/Masthead.svelte';

  let { data } = $props();
  const meta = $derived(data.meta);

  const repo = 'https://github.com/palewire/moneyinpolitics.wtf';
  const flagUrl = $derived(
    `${repo}/issues/new?assignees=palewire&labels=bug&template=flag-an-error.yaml&title=Error%20with%20${data.word}&word=${data.word}`,
  );

  // The share button only appears in browsers that can share.
  let canShare = $state(false);
  onMount(() => {
    canShare = !!navigator.share;
  });
  const share = () => navigator.share({ url: window.location.href });
</script>

<Head
  title={data.word}
  description={data.description}
  path="/{data.slug}/"
  siteName={meta.site_name}
  locale={meta.site_name}
  image={meta.social_image}
/>

<article class="word-detail"
  ><Masthead {meta} /><Cards displayAll={false} /><div class="card card--detail card--big"
    ><div class="card--headline"><div class="word">{data.word}</div><span class="card--type">{data.type}</span></div
    ><div class="card--body"
      ><div class="card--definition-list"
        ><div class="card--definition"
          >{#each data.definitions as definition, i}<div class="card--definition-text"><sup>{i + 1}</sup> {@html definition.html}</div
            >{#each definition.uses as use}<div class="card--definition-in-use"
                ><q>{@html use.html}</q>{#if use.url && use.source}{' — '}<a href={use.url}>{use.source}</a>{:else if use.source}{' — '}{use.source}{/if}</div
              >{/each}{/each}</div
      ></div
    ></div
    ><div class="card--actions"
      ><div class="card--actions-border"
        ><div class="card--supplemental"
          ><div class="card--action-item card--flag"
            ><a aria-label="Flag" href={flagUrl}
              ><svg width="15" height="15" viewBox="0 0 24 24"><path d="M14.4,6L14,4H5V21H7V14H12.6L13,16H20V6H14.4Z" fill="currentColor" /></svg> Flag</a
          ></div
          ><div id="card--share" class={['card--action-item card--share', !canShare && 'display-none']}
            ><!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_missing_attribute --><a aria-label="Share" onclick={share}
              ><svg width="15" height="15" viewBox="0 0 24 24"><path d="M21,12L14,5V9C7,10 4,15 3,20C5.5,16.5 9,14.9 14,14.9V19L21,12Z" fill="currentColor" /></svg> Share</a
          ></div
        ></div
      ></div
    ></div
  ></div
  ><div class="footnotes"><a href="{repo}/commits/main/_data/dictionary/{data.slug}.yaml">Changelog</a></div
  ><div class="card card--detail card--about"
    ><div class="card--headline"><a href="/about/">About</a></div
    ><div class="card--body"
      ><div class="card--definition-list"
        ><div class="card--definition"><div class="card--definition-text">Who’s behind this site — and how you can contribute.</div></div
      ></div
    ></div
    ><div class="card--actions"
      ><div class="card--actions-border"><div class="card--action-item card--expand"><a href="/about/">Learn more</a></div></div
    ></div
  ></div
></article>

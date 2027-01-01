<script>
  import Cards from '../../lib/components/Cards.svelte';
  import Head from '../../lib/components/Head.svelte';
  import Masthead from '../../lib/components/Masthead.svelte';

  let { data } = $props();
  const meta = $derived(data.meta);

  const repo = 'https://github.com/palewire/moneyinpolitics.wtf';
  const issue = `${repo}/issues/new?assignees=palewire`;
</script>

<Head
  title="About - MONEYINPOLITICS.wtf"
  socialTitle={meta.seo_headline}
  description={meta.seo_description}
  path="/about/"
  siteName={meta.site_name}
  locale={meta.locale}
  image={meta.social_image}
/>

<article
  ><Masthead {meta} /><Cards displayAll={false} /><div class="card card--detail card--big card--explainer"
    ><div class="card--headline"><div class="word">About this site</div></div
    ><div class="card--body"
      ><div class="card--definition-list"
        ><div class="card--definition"
          ><a href="/">MONEYINPOLITICS.wtf</a> is a free resource created by and for data journalists. Anyone is able to <a href="{issue}&labels=enhancement&template=request-a-word.yaml&title=Request+a+word">request a definition</a>, <a href="{issue}&labels=bug&template=flag-an-error.yaml&title=Flag+an+error">flag an error</a> or <a href="{issue}&labels=enhancement&template=add-a-word.yaml&title=Add+a+word">draft an entry</a>. All of the code that powers the site is available as <a href="{repo}/">open source</a>. Learn more about how you can contribute by reading our <a href="{repo}/blob/main/CONTRIBUTING.md">guide</a> to the site’s design.</div
      ></div
    ></div
  ></div
  ><section class="card--detail maintainers"
    ><h3>Maintainers</h3
    ><div class="card-list"
      >{#each meta.byline as person}<div class="card"
          ><div class="card--headline">{person.name}</div
          ><div class="card--body"
            ><div class="card--definition-list"
              ><div class="card--definition"><div class="card--definition-text">{person.title}</div></div
            ></div
          ></div
          ><div class="card--actions"
            ><div class="card--actions-border"
              ><div class="card--action-item card--expand"><a href={person.url}>Bio</a></div
            ></div
          ></div
        ></div>{/each}</div
  ></section
></article>

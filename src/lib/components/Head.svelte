<script>
  let { title, description, path, siteName, locale, image, socialTitle = title } = $props();

  const site = 'https://moneyinpolitics.wtf/';
  // The repeated domain matches what the site has always published here.
  const url = $derived(`${site}moneyinpolitics.wtf${path}`);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="canonical" href={url} />
  <link rel="apple-touch-icon" sizes="180x180" href="{site}assets/images/apple-touch-icon.649674c2.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="{site}assets/images/favicon-32x32.1e988d87.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="{site}assets/images/favicon-16x16.d6ed3972.png" />
  <meta property="og:title" content={socialTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content="{site}{image}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:locale" content={locale} />
  <meta property="twitter:title" content={socialTitle} />
  <meta property="twitter:description" content={description} />
  <meta property="twitter:url" content={url} />
  <meta property="twitter:image" content="{site}{image}" />
  <meta property="twitter:card" content="summary_large_image" />
</svelte:head>

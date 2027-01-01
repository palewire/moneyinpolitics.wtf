<script>
  import { slugify, stripMarkdown } from '../slugify.js';

  /** @type {{ word: string, type: string, definitionList: Array<any> }} */
  let { word, type, definitionList } = $props();

  const truncate = (inputString, maximumLength = 55) => {
    let outputString = '';
    let outputLength = 0;
    const tokenList = inputString.trim().split(' ');
    tokenList.forEach((token) => {
      outputLength += token.length;
      if (outputLength < maximumLength) {
        outputString += ` ${token}`;
      }
    });
    return outputString + ' ...';
  };

  const getShortDefinition = (arr) => {
    if (arr.length > 0) {
      return truncate(stripMarkdown(arr[0].text));
    } else {
      return '';
    }
  };
  const shortDefinition = $derived(getShortDefinition(definitionList));

  const handleShare = function () {
    if (navigator.share) {
      navigator.share({
        url: `https://moneyinpolitics.wtf/${slugify(word)}/`,
      });
    }
  };
</script>

<div class="card card--search">
    <div class="card--headline"><div class="word"><a href="/{ slugify(word) }/">{ word }</a></div> <span class="card--type">{ type }</span></div>
    <div class="card--body">
      <div class="card--definition-list">
        <div class="card--definition">
          <div class="card--definition-text"><sup>1</sup> { shortDefinition }</div>
        </div>
      </div>
    </div>
    <div class="card--actions">
      <div class="card--actions-border">
      <div class="card--action-item card--expand"><a href="/{ slugify(word) }/">Expand</a></div>
      <div class="card--supplemental">
        <div class="card--action-item card--flag"><a aria-label="Flag" href="https://github.com/palewire/moneyinpolitics.wtf/issues/new?assignees=palewire&labels=bug&template=flag-an-error.yaml&title=Error%20with%20{ encodeURIComponent(word) }&word={ encodeURIComponent(word) }"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M14.4,6L14,4H5V21H7V14H12.6L13,16H20V6H14.4Z" fill="currentColor" /></svg></a></div>
        <div class="card--action-item card--share {navigator.share ? '' : 'display-none'}"><!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_missing_attribute --><a aria-label="Share" onclick={handleShare}><svg viewBox="0 0 24 24" width="15" height="15"><path d="M21,12L14,5V9C7,10 4,15 3,20C5.5,16.5 9,14.9 14,14.9V19L21,12Z" fill="currentColor" /></svg></a></div>
      </div>
      </div>
    </div>
</div>

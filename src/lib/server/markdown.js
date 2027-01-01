import markdownit from 'markdown-it';

const md = markdownit();

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Render one line of Markdown to HTML. Spaces at either end are dropped so they
 * don't show up inside the quotation marks around an example.
 */
export const markdown = (value) =>
  md.renderInline(value).replace(/^[ \t\n\f\r]+|[ \t\n\f\r]+$/g, '');

/** Italicize the first mention of `term`, ignoring case. */
export const italicize = (value, term) =>
  value.replace(new RegExp(`(${escapeRegExp(term)})`, 'i'), '_$1_');

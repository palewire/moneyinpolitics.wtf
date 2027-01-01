import markdownit from 'markdown-it';

const md = markdownit();

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Render one line of Markdown to HTML. */
export const markdown = (value) => md.renderInline(value);

/** Italicize the first mention of `term`, ignoring case. */
export const italicize = (value, term) =>
  value.replace(new RegExp(`(${escapeRegExp(term)})`, 'i'), '_$1_');

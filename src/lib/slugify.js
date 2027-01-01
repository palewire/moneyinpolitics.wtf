/** Turn a word into the last part of its URL. */
export const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Replace Markdown links with their link text. */
export const stripMarkdown = (s) =>
  s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');

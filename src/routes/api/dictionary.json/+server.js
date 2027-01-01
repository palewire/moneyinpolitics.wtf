import { dictionary } from '../../../lib/server/data.js';

export const prerender = true;

// One line, with every run of spaces collapsed to one, including spaces inside
// the definitions. This is how the file has always been published.
export const GET = () =>
  new Response(JSON.stringify(dictionary, null, 2).replace(/[ \t\n\f\r]+/g, ' '));

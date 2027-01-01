import { error } from '@sveltejs/kit';

import { pages } from '../../lib/server/data.js';
import { italicize, markdown } from '../../lib/server/markdown.js';
import { stripMarkdown } from '../../lib/slugify.js';

export const entries = () => [...pages.keys()].map((slug) => ({ slug }));

export const load = ({ params }) => {
  const page = pages.get(params.slug);
  if (!page) {
    error(404, 'Not found');
  }
  const { entry, fileName } = page;
  return {
    slug: params.slug,
    fileName,
    word: entry.word,
    type: entry.type,
    description: stripMarkdown(entry.definition_list[0].text),
    definitions: entry.definition_list.map((definition) => ({
      html: markdown(definition.text),
      uses: (definition.in_use || []).map((use) => ({
        html: markdown(italicize(use.text, entry.word)),
        url: use.url,
        source: use.source,
      })),
    })),
  };
};

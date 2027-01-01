// Loads the files in `_data` while the site is being built.
import archieml from 'archieml';
import yaml from 'js-yaml';

import metaSource from '../../../_data/meta.aml?raw';
import { slugify } from '../slugify.js';

const files = import.meta.glob('/_data/dictionary/*.{yaml,yml}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Stop the build with a clear message if an entry is missing something. */
function check(entry, path) {
  const require = (value, field) => {
    if (value === undefined || value === null) {
      throw new Error(`${path} is missing \`${field}\``);
    }
  };
  require(entry?.word, 'word');
  require(entry.type, 'type');
  require(entry.definition_list?.[0], 'definition_list');
  for (const definition of entry.definition_list) {
    require(definition.text, 'text');
    for (const use of definition.in_use || []) {
      require(use.text, 'in_use text');
    }
  }
  return entry;
}

const names = new Set();

/** Every dictionary entry, in file name order. */
export const dictionary = Object.keys(files)
  .sort()
  .map((path) => {
    const name = path.replace(/\.ya?ml$/, '');
    if (names.has(name)) {
      throw new Error(`Two files are named ${name}: keep only one of them`);
    }
    names.add(name);
    return check(yaml.load(files[path], { filename: path }), path);
  });

/**
 * Entries by URL slug. If two files define the same word, the one whose file
 * name sorts last gets the page.
 */
export const pages = new Map(
  dictionary.map((entry) => [slugify(entry.word), entry]),
);

/** Site-wide settings. */
export const meta = archieml.load(metaSource);

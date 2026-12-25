import { Minimatch } from 'minimatch';

// TypeDoc 0.28 still calls Minimatch#matchOne, which minimatch 11 removed. minimatch 10 has two
// open advisories with no 10.x fix, so package.json overrides it to 11 and this restores the call
// through the public API. TypeDoc only uses it to decide whether a directory is worth walking.
// Remove this and the override once https://github.com/TypeStrong/typedoc/issues/3150 ships.
Minimatch.prototype.matchOne ??= function matchOne(file, _row, partial) {
  return this.match(file.join('/'), partial);
};

export default {
  exclude: ['test/**'],
  entryPoints: ['src/index.ts', 'src/types.ts'],
  excludeInternal: true,
  out: 'docs',
  plugin: ['typedoc-plugin-markdown'],
};

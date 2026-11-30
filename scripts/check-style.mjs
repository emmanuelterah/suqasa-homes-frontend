/**
 * Fail when any source or style file has a line over 100 characters, or when a
 * stylesheet contains a comment. ESLint covers comments in TypeScript files.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const MAX_LINE_LENGTH = 100;
const ROOTS = ['apps', 'packages', 'scripts'];
const CHECKED_EXTENSIONS = new Set(['.ts', '.tsx', '.mjs', '.css', '.json']);
const SKIPPED_DIRECTORIES = new Set(['node_modules', '.next', 'public']);

/**
 * Recursively collect files with a checked extension.
 * @param {string} directory Folder to walk.
 * @returns {string[]} Matching file paths.
 */
function collectFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) {
      return SKIPPED_DIRECTORIES.has(name) ? [] : collectFiles(path);
    }
    return CHECKED_EXTENSIONS.has(extname(name)) ? [path] : [];
  });
}

/**
 * Find style violations in one file.
 * @param {string} path File to inspect.
 * @returns {string[]} Human readable problems.
 */
function findProblems(path) {
  const source = readFileSync(path, 'utf8');
  const problems = source
    .split('\n')
    .map((line, index) => ({ line, number: index + 1 }))
    .filter(({ line }) => line.length > MAX_LINE_LENGTH)
    .map(({ line, number }) => `${path}:${number}: ${line.length} characters`);
  if (extname(path) === '.css' && source.includes('/*')) {
    problems.push(`${path}: stylesheets must not contain comments`);
  }
  return problems;
}

const files = ROOTS.flatMap((root) => collectFiles(root));
const problems = files.flatMap((path) => findProblems(path));
problems.forEach((problem) => process.stdout.write(`${problem}\n`));
process.stdout.write(`Checked ${files.length} files, ${problems.length} problems\n`);
process.exitCode = problems.length ? 1 : 0;

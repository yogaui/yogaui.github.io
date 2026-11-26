// Copies the pages that live in the code repositories into content/docs, so
// the site builds without those repositories next to it. Run it after they
// change: npm run sync-docs.
//
// YOGA_REPO (default ../yoga) is a checkout of github.com/yogaui/yoga and
// EDITOR_REPO (default ../yoga-editor) one of github.com/yogaui/editor.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const repos = {
  yoga: { dir: path.resolve(root, process.env.YOGA_REPO ?? '../yoga'), url: 'https://github.com/yogaui/yoga' },
  editor: { dir: path.resolve(root, process.env.EDITOR_REPO ?? '../yoga-editor'), url: 'https://github.com/yogaui/editor' },
};

const files = [
  {
    repo: 'yoga',
    src: '.cursor/skills/yoga-ui/widgets.md',
    dst: 'widgets.md',
    front: { title: 'Widget reference', description: 'Every ui constructor and modifier, grouped by kind.', section: 'Reference', order: 1 },
  },
  {
    repo: 'editor',
    src: 'README.md',
    dst: 'editor.md',
    front: { title: 'Code editor', description: 'yogaui/editor: Tree-sitter highlighting, language servers, find and replace, folding and multiple cursors.', section: 'Reference', order: 2 },
    // The README's logo, title and link line are the site's chrome already.
    trim: (md) => md.replace(/^<p align="center">[\s\S]*?<\/p>\s*/, '').replace(/^\[Docs\]\([^\n]*\n+/m, ''),
  },
  {
    repo: 'editor',
    src: 'docs/editor-shortcuts.md',
    dst: 'editor-shortcuts.md',
    front: { title: 'Editor shortcuts', description: 'The code editor\'s default key bindings on macOS, Windows and Linux.', section: 'Reference', order: 3 },
  },
];

const links = [
  [/\]\(docs\/editor-shortcuts\.md\)/g, '](/docs/editor-shortcuts/)'],
  [/`docs\/editor-shortcuts\.md`/g, '[Editor shortcuts](/docs/editor-shortcuts/)'],
  [/\]\(widgets\.md\)/g, '](/docs/widgets/)'],
];

for (const f of files) {
  const repo = repos[f.repo];
  let md = await readFile(path.join(repo.dir, f.src), 'utf8');
  if (f.trim) md = f.trim(md);
  md = md.replace(/^# .*\n+/m, ''); // the page title comes from the front matter
  for (const [re, to] of links) md = md.replace(re, to);
  md = md.replace(/\]\((?!https?:|\/|#)([^)]+)\)/g, `](${repo.url}/blob/main/$1)`);
  const source = `${repo.url}/edit/main/${f.src}`;
  const front = Object.entries({ ...f.front, source }).map(([k, v]) => `${k}: ${v}`).join('\n');
  const note = `<!-- Synced from ${repo.url.replace('https://', '')}/${f.src} by scripts/sync-docs.mjs; edit it there. -->`;
  await writeFile(path.join(root, 'content/docs', f.dst), `---\n${front}\n---\n${note}\n\n${md.trimStart()}`);
  console.log(`synced ${f.repo}/${f.src} -> content/docs/${f.dst}`);
}

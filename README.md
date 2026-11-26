# yogaui.github.io

Source of [yogaui.github.io](https://yogaui.github.io), the website and documentation for [Yoga](https://github.com/yogaui/yoga), the Go UI framework.

A small Node script builds static HTML from `content/docs/*.md` with [marked](https://marked.js.org) and [Shiki](https://shiki.style), and GitHub Actions publishes `dist/` to GitHub Pages on every push to `main`.

```bash
npm install
npm run dev        # build, watch, and serve on http://localhost:4321
npm run build      # build into dist/
```

## Docs

Each page is a Markdown file in `content/docs` with front matter for its title, description, sidebar section and order. Fixes are welcome: every page links to its source with "Edit this page on GitHub".

Three pages are copied from the code repositories by `npm run sync-docs`, and are edited there:

| Page | Source |
|---|---|
| `widgets.md` | [yogaui/yoga](https://github.com/yogaui/yoga) `.cursor/skills/yoga-ui/widgets.md` |
| `editor.md` | [yogaui/editor](https://github.com/yogaui/editor) `README.md` |
| `editor-shortcuts.md` | [yogaui/editor](https://github.com/yogaui/editor) `docs/editor-shortcuts.md` |

The script reads checkouts at `../yoga` and `../yoga-editor`; set `YOGA_REPO` and `EDITOR_REPO` to use others.

## License

MIT. See [LICENSE](LICENSE).

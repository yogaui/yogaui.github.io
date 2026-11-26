// The landing page. `hl(code, lang)` returns highlighted HTML.
import { head, nav, footer, searchDialog, scripts, icon, site } from './layout.mjs';

const themes = [
  'yoga-dark', 'yoga-light', 'yoga-midnight', 'yoga-high-contrast', 'yoga-colorblind-dark', 'github-dark', 'github-light',
  'catppuccin', 'catppuccin-latte', 'dracula', 'nord', 'solarized-dark', 'solarized-light', 'gruvbox-dark',
  'gruvbox-light', 'monokai', 'tokyo-night', 'tokyo-night-day', 'one-dark', 'one-light', 'everforest-dark', 'everforest-light',
];

const widgets = [
  'Button', 'TextField', 'TextArea', 'Checkbox', 'Radio', 'Switch', 'Select', 'Slider', 'Segmented', 'Tabs', 'Nav',
  'Splitter', 'Drawer', 'Dialog', 'Toast', 'Menu', 'Command palette', 'Table', 'Tree', 'FileTree', 'ListView',
  'Form', 'File dialog', 'Markdown', 'Tooltip', 'Popover', 'Card', 'Badge', 'Progress', 'Spinner',
];

const helloGo = `type App struct{ name string }

func (a *App) Body(c *ui.Ctx) ui.View {
	th := c.Theme()
	return ui.Column(
		ui.Title("Hello"),
		ui.TextField("name", a.name).
			Placeholder("Your name").
			OnChange(func(s string) { a.name = s }).
			DefaultFocus(),
		ui.Button("ok", ui.Text("OK")).Primary().OnClick(a.save),
	).Gap(th.Spacing.M).Padding(th.Spacing.L).Grow(1).Background(ui.TokenSurface)
}

func main() {
	yoga.Run(yoga.Config{Title: "Hello", Width: 640, Height: 480},
		func() *App { return &App{} })
}`;

const themeGo = `t := theme.FromPalette(theme.Palette{
	Name: "acme-dark", Dark: true,
	Neutral: theme.Ramp{ /* 12 colors, darkest to lightest */ },
	Accent:  render.RGBA8(53, 103, 214, 255),
	Error:   render.RGBA8(229, 72, 77, 255),
	Warning: render.RGBA8(245, 185, 74, 255),
	Success: render.RGBA8(70, 184, 100, 255),
})
theme.Register(t)
theme.Use("acme-dark") // the next paint uses it; nothing rebuilds`;

const shellSh = `# Desktop: .app + DMG, AppImage, a Windows zip
yoga package -os darwin -arch universal -notarize ./cmd/app
yoga package -os linux ./cmd/app
yoga package -os windows ./cmd/app

# The browser: index.html, app.wasm and a loader
yoga package -os web ./cmd/app
yoga serve                      # serves ./dist/web

# CI: same UI pipeline, no window or GPU
go test -tags nogpu ./...`;

const tomlCfg = `name = "Todos"
id = "com.example.todo"
version = "0.1.0"
icon = "assets/icon.png"
artifact = "todos-{platform}-v{version}-{arch}"

[darwin]
formats = ["dmg", "pkg"]
min_system = "13.0"

[linux]
format = "tar.xz"

[windows]
company = "Example"`;

export function home({ hl }) {
  const marquee = [...themes, ...themes].map((p) => `<span>${p}</span>`).join('');
  return `${head({ path: '/' })}
<body>
${nav()}
<main>

<section class="hero">
  <div class="container">
    <div class="hero-copy">
      <a class="eyebrow" href="/docs/editor/"><span class="pill">New</span>The code editor is now its own module ${icon('arrow', 'width="14" height="14"')}</a>
      <h1>One Go codebase.<br>Desktop <span class="serif">and</span> web.</h1>
      <p class="lede">Yoga is a from-scratch UI framework in Go. It draws with WebGPU, natively on the desktop and from WebAssembly in the browser, and lays out with a pure-Go flex, grid and stack engine.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="/docs/first-app/">${icon('arrow')}Build your first app</a>
        <a class="btn btn-ghost" href="${site.repo}" rel="noopener">${icon('github')}View on GitHub</a>
      </div>
      <div class="hero-meta">
        <span>${icon('check')}macOS, Linux &amp; Windows</span>
        <span>${icon('check')}The browser, via WASM</span>
        <span>${icon('check')}No browser engine on the desktop</span>
        <span>${icon('check')}Open source, MIT</span>
      </div>
    </div>
    <div class="hero-shot">
      <div class="window"><img src="/img/catalog-surfaces.png" alt="Yoga's component catalog in the yoga-dark theme: a sidebar of widget categories, borders, cards, alerts and badges" width="2560" height="1600" fetchpriority="high"></div>
    </div>
  </div>
</section>

<section class="providers" aria-label="Shipped themes">
  <div class="container">
    <p>25 themes in the box, every one checked against WCAG 2.1 AA</p>
    <div class="marquee"><div class="marquee-track">${marquee}</div></div>
  </div>
</section>

<section class="section" id="why">
  <div class="container">
    <div class="section-head reveal">
      <span class="kicker">The model</span>
      <h2>Your state in a struct.<br>Your UI, <span class="serif">rebuilt</span> every frame.</h2>
      <p>An app is a Go struct with one method, <code>Body(c *ui.Ctx) ui.View</code>. Yoga calls it on every drawn frame and lays out what it returns, so the screen always matches your data.</p>
    </div>
    <div class="pillars reveal">
      <div class="pillar"><span class="num">01</span><h3>Plain Go state</h3><p>Durable state lives on your app struct. Hover, caret, scroll and open menus live in the framework, keyed by a stable id.</p></div>
      <div class="pillar"><span class="num">02</span><h3>Idle means idle</h3><p>The event loop sleeps until input or an animation request, so an idle window costs close to no CPU.</p></div>
      <div class="pillar"><span class="num">03</span><h3>One tree, three hosts</h3><p>The same <code>Body</code> runs in a desktop window, in the browser, and headless in your tests.</p></div>
      <div class="pillar"><span class="num">04</span><h3>Controlled widgets</h3><p>Pass the value in, take changes back in a callback. No two-way binding to reason about.</p></div>
    </div>
  </div>
</section>

<section class="section" id="code" style="padding-top:0">
  <div class="container">
    <div class="section-head center reveal">
      <span class="kicker">Hello, Yoga</span>
      <h2>A window is a <span class="serif">dozen</span> lines.</h2>
    </div>
    <div class="panel code-tabs reveal" style="max-width: 900px; margin: 0 auto">
      <div class="panel-bar" data-tabs role="tablist" aria-label="Code examples">
        <button role="tab" aria-selected="true" aria-controls="code-hello">main.go</button>
        <button role="tab" aria-selected="false" tabindex="-1" aria-controls="code-theme">theme.go</button>
        <button role="tab" aria-selected="false" tabindex="-1" aria-controls="code-toml">yoga.toml</button>
      </div>
      <div class="panel-body" id="code-hello" role="tabpanel">${hl(helloGo, 'go')}</div>
      <div class="panel-body" id="code-theme" role="tabpanel" hidden>${hl(themeGo, 'go')}</div>
      <div class="panel-body" id="code-toml" role="tabpanel" hidden>${hl(tomlCfg, 'toml')}</div>
    </div>
    <p style="text-align:center;margin-top:28px"><a class="btn btn-ghost btn-sm" href="/docs/first-app/">Walk through it ${icon('arrow')}</a></p>
  </div>
</section>

<section class="section" id="features" style="padding-top:0">
  <div class="container">
    <div class="section-head reveal">
      <span class="kicker">The framework</span>
      <h2>Everything an app needs,<br><span class="serif">drawn</span> by Yoga.</h2>
      <p>Layout, widgets, overlays, themes and icons, written in Go above a thin platform host. Nothing is handed to a browser engine or to native widgets.</p>
    </div>
    <div class="bento">
      <div class="card span-4 reveal">
        <div class="icon">${icon('layers')}</div>
        <h3>Widgets that keep up</h3>
        <p>Stateless DSL nodes for the simple parts, retained widgets for the ones that keep real state: tables with editable cells, trees, file trees and virtualized lists.</p>
        <div class="chips">${widgets.map((w) => `<span class="chip">${w}</span>`).join('')}</div>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('zap')}</div>
        <h3>WebGPU everywhere</h3>
        <p>GLFW and wgpu-native on the desktop, the browser's WebGPU from WebAssembly. Everything above the host is pure Go.</p>
        <div class="stat"><b>0</b><span>browser engines on the desktop</span></div>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('braces')}</div>
        <h3>Flex, grid and stack</h3>
        <p><code>Column</code>, <code>Row</code>, <code>Grid</code>, <code>Stack</code> and <code>Scroll</code>, with gap, padding, grow, align and floating corners.</p>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('edit')}</div>
        <h3>Text fields that help</h3>
        <p>Highlight ranges of a field's value, offer completions under it, and explain what the pointer rests on.</p>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('monitor')}</div>
        <h3>Custom title bars</h3>
        <p>Put menus and search in the title bar. macOS keeps its traffic lights; Windows and Linux get drawn controls.</p>
      </div>
      <div class="card span-3 reveal">
        <div class="icon">${icon('search')}</div>
        <h3>Command palette &amp; shortcuts</h3>
        <p>Register commands with key chords, including two-chord sequences, and get a fuzzy palette for free.</p>
        <div class="card-shot" style="aspect-ratio: 16/10"><img src="/img/catalog-commands.png" alt="Yoga's command palette listing recent files and commands" loading="lazy" width="2560" height="1600"></div>
      </div>
      <div class="card span-3 reveal">
        <div class="icon">${icon('sliders')}</div>
        <h3>Forms and dialogs</h3>
        <p>Settings rows with switches, selects, numbers and file pickers; info, danger and input dialogs; toasts; a pure-Go file dialog.</p>
        <div class="card-shot" style="aspect-ratio: 16/10"><img src="/img/catalog-form-rows.png" alt="Yoga's form rows: a switch, a select, number and text fields, a file picker, a slider and a stepper" loading="lazy" width="2560" height="1600"></div>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('sparkles')}</div>
        <h3>Accessible themes</h3>
        <p>Contrast is tested, high-contrast and colorblind-safe palettes ship, and <code>FromPalette</code> builds a passing theme from your brand colors.</p>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('file')}</div>
        <h3>Lucide icons</h3>
        <p>Pre-rasterized Lucide symbols, dropped by the linker when unused, plus your own SVGs.</p>
      </div>
      <div class="card span-2 reveal">
        <div class="icon">${icon('code')}</div>
        <h3>A code editor, if you want one</h3>
        <p><a href="/docs/editor/" style="text-decoration:underline;text-underline-offset:3px">yogaui/editor</a> adds Tree-sitter highlighting, language servers, folding and multiple cursors.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="widgets">
  <div class="container">
    <div class="section-head reveal">
      <span class="kicker">Built with Yoga</span>
      <h2>Real apps, <span class="serif">not</span> demos.</h2>
      <p>Yoga is the UI of two shipping desktop apps, and the framework grows with what they need.</p>
    </div>
    <div class="feature-row reveal">
      <div>
        <h3>Hm</h3>
        <p>A native code editor with an AI coding agent built in: file tree, tabs, a terminal, git, language servers and a chat pane, all drawn by Yoga.</p>
        <ul class="checks">
          <li>Every editor pane is a <code>yogaui/editor</code> <code>Editor</code>.</li>
          <li>Settings are Yoga forms; the command palette is Yoga's.</li>
        </ul>
        <p><a class="btn btn-ghost btn-sm" href="https://usehm.dev" rel="noopener">usehm.dev ${icon('external')}</a></p>
      </div>
      <div>
        <h3>Chapar</h3>
        <p>An API client for HTTP, gRPC and WebSockets: request trees, environments, editable tables of headers and variables, and response viewers.</p>
        <ul class="checks">
          <li>Template variables are highlighted, completed and explained in Yoga text fields.</li>
          <li>Packaged for macOS, Linux and Windows with the <code>yoga</code> CLI.</li>
        </ul>
        <p><a class="btn btn-ghost btn-sm" href="https://chapar.rest" rel="noopener">chapar.rest ${icon('external')}</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="ship">
  <div class="container">
    <div class="feature-row flip reveal">
      <div>
        <span class="kicker">Ship it</span>
        <h3>One CLI for every platform.</h3>
        <p>The <code>yoga</code> tool builds and packages your app, configured by an optional <code>yoga.toml</code>.</p>
        <ul class="checks">
          <li>macOS: a signed <code>.app</code>, DMG or PKG, universal binaries, notarization.</li>
          <li>Linux: <code>tar.gz</code> or <code>tar.xz</code>, plus an AppImage when <code>appimagetool</code> is installed.</li>
          <li>Windows: a portable zip with an icon, DPI manifest and version info.</li>
          <li>The web: a static folder you can host anywhere.</li>
        </ul>
        <p><a class="btn btn-ghost btn-sm" href="/docs/packaging/">Packaging docs ${icon('arrow')}</a></p>
      </div>
      <div class="panel">
        <div class="panel-bar"><span class="lights"><i></i><i></i><i></i></span>terminal</div>
        <div class="panel-body">${hl(shellSh, 'sh')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="cta reveal">
      <img src="/img/logo.svg" alt="" width="88" height="88" loading="lazy">
      <h2>Build something <span class="serif">native.</span></h2>
      <p>Go 1.26 or newer. Desktop builds need Cgo; the browser and headless builds do not.</p>
      <div class="install-cmd"><span class="p">$</span><code>go get github.com/yogaui/yoga</code><button class="copy-btn" type="button" aria-label="Copy command" data-copy="go get github.com/yogaui/yoga"></button></div>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="/docs/">${icon('book')}Read the docs</a>
        <a class="btn btn-ghost" href="${site.repo}" rel="noopener">${icon('github')}Star on GitHub</a>
      </div>
    </div>
  </div>
</section>

</main>
${footer()}
${searchDialog()}
${scripts()}
</body>
</html>`;
}

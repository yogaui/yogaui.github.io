---
title: Tables, trees and lists
description: Widgets that keep real state are built once and placed with ui.ViewOf.
section: Building UI
order: 3
---

`Table`, `Tree`, `FileTree`, and `ListView` keep real state. Build them in `Build*`, then place them with `ui.ViewOf`:

```go
func Build() *App {
	app := &App{}
	app.table = ui.NewTable(cols, actions)
	return app
}

func (a *App) Body(c *ui.Ctx) ui.View {
	return ui.Column(
		ui.ViewOf(a.table).Grow(1),
	).Grow(1)
}
```

Constructing these inside `Body` resets caret, scroll, and selection every frame.

For the code editor, see [Code editor](/docs/editor/); it is a retained widget too.

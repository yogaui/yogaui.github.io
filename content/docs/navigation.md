---
title: Navigation and menus
description: Title bars, splitters, drawers, tabs, navigation rails, dropdowns and menu buttons.
section: Building UI
order: 4
---

```go
// Requires yoga.Config{CustomTitleBar: true} at window creation.
ui.TitleBar(
	ui.Dropdown("file", "File", []ui.MenuItem{{Label: "Save", OnSelect: save}}),
	ui.Spacer(),
	ui.TextField("q", query).Placeholder("Search…").Width(240),
)
// macOS: native traffic lights + leading inset. Windows/Linux: trailing WindowControls.
// Drag empty area to move; double-click toggles maximize.

ui.Splitter("split", ui.Horizontal, sidebar, main).Sizes(240, 0).Grow(1)
// 0 = flex; drag sizes persist under the id. Axis: Horizontal | Vertical.

ui.Drawer("inspector", panel, page).Open(open).Edge(ui.EdgeRight).Overlay().Size(320).Grow(1)
// .Push() shrinks page; .Modal(true) adds scrim (overlay); .Swipe(true) for drag open/close.
// Panel view should use .Grow(1); drawer owns main-axis size and clips overflow.
// Nest drawers for IDE-style panels (e.g. bottom terminal + right chat).

ui.Tabs("tabs", tabs).Selected(i).OnSelectItem(onSelect).OnTabClose(onClose).
    OnTabContextMenu(func(i int) []ui.MenuItem { … }) // right-click: Close / Close Others / …
// Too many tabs: the strip scrolls (wheel/trackpad), keeps the active tab in view,
// and a "+N ⌄" button at the right edge lists the hidden tabs.
// Section switcher without close buttons:
ui.Tabs("sections", tabs).Selected(i).OnSelectItem(onSelect).Closable(false)
// Per-tab state: TabModel{Busy: true} shows a spinner in place of the icon,
// TabModel{Status: th.Warning} a colored dot after the title.

ui.Nav("nav", ui.NavVertical, ui.NavIconTop, items...).
    Selected(i).OnSelectItem(func(i int, id string) { … }).Width(88)

ui.Dropdown("file", "File", []ui.MenuItem{{Label: "Save", OnSelect: save}})
ui.MenuButton("export", "Export", items).Primary().IconStart(icons.Save) // click opens menu
ui.MenuButton("save", "Save", items).Primary().OnClick(save)        // split: label=action, chevron=menu
ui.IconButton("more", icons.Ellipsis).Menu(items)                   // icon only, menu under its right edge
// MenuItem{Icon: icons.Trash2, Danger: true} adds a leading icon and the error color.

ui.ClickableCard("p1", "Project", "Description", body).OnClick(open).
    Actions(ui.IconButton("p1-more", icons.Ellipsis).Menu(items)).    // title-row slot
    Footer(ui.Caption("3 sessions"))
```

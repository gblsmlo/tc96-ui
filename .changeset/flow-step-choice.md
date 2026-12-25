---
"@tc96/ui": minor
---

**Breaking:** the flow editors have two ways to choose a step, and a step dropped on the canvas now lands.

- `FlowStepLibrary` shows pieces to drag, in place of a list that looked like navigation, under the header of a record group: the title, the number of pieces, a switch between grid and list (`layout`, `onLayoutChange`) and a filter by group. The hint and its label `hint` are gone; the labels gain `filter`, `filterAll`, `filterClear`, `filterGroup`, `layout`, `layoutGrid` and `layoutList`.
- `FlowStepPicker` is new: a searchable popup of step types beside the place the step will go.
- `FlowCanvas` shows the step under the pointer while it is dragged and an insert point on every connection. `onStepDrop(type, position, connection?)` gets the connection the step lands on, and `position` is now the corner of a step centered on the pointer. `onPaneDoubleClick` is new. The "+" of a connection is always visible.
- `Flow1`: a click on the library calls `onStepAdd` with `after` and `connection` when a step is selected.
- `Flow2`: the step library is gone. The "+" of a connection or a leaf, the node actions, Add step in the canvas controls and a double click on the canvas open `FlowStepPicker`; the run card is over the canvas. The page labels gain `picker`, `insertAfter` and `insertFree`.
- `Flow1` and `Flow2` have no bar any more: the page or the app shell that mounts them draws the name and the actions. `name`, `running`, `onCopyJson`, `onClearResults` and `onRestoreExample` are gone, with their labels. The app opens the assistant with `assistant.open` and `assistant.onOpenChange`. Shortcuts, grid and arrange are in the canvas controls.
- Fixed: the browser cancelled every drop on `FlowCanvas`, because the canvas asked for `move` and the library allows only `copy`.

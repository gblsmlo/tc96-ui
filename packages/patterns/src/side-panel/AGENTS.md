# SidePanel

A panel beside the content that leaves the content usable: a list of links next to a page, or the details of what is selected in a canvas. `RecordPreview` is the modal one; the names they share (`title`, `description`, `footer`, `closeLabel`, `open`, `onOpenChange`) mean the same.

## Contract

- `variant`: `fixed` takes a column of a flex row and draws the line between it and the content; `floating` is absolute, 16px from the edges of the nearest positioned parent. The names follow `floating` of the `Sidebar` primitive.
- `side` is physical, as in `Sheet`. A `fixed` panel on the left comes before the content in the row, and one on the right after it.
- `resize` puts the handle on the edge that faces the content. The width is in pixels, and the pattern keeps it while mounted, also while closed; `onSizeChange` runs when a drag ends and on each key, never on each move, so the consumer can save it and pass it back as `defaultSize`.
- The handle is the WAI-ARIA window splitter: a focusable `separator` named by `resize.label`, with the width as its value, the arrows, Home and End. Enter does nothing, because the panel does not collapse. A double click returns to `defaultSize`.
- It does not take the focus when it opens. When it closes with the focus inside, the focus goes back to the element that had it when it opened.
- It does not adapt to a narrow space: hide it with `className` and offer the same content in a `Sheet`.
- No text has a default.

## Dependents

`packages/patterns/src/index.ts`; `patternSources` in `packages/registry/src/manifest.ts`; the blocks `chat-conversation-2`, `customer-conversation-1` and `customer-conversation-2`.

## Verify

Stories: `apps/storybook/src/patterns/side-panel/`.

```bash
bun run test:scope side-panel
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/side-panel/
```

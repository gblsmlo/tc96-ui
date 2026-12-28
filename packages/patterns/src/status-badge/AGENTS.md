# StatusBadge

The one place that decides how a status looks: a `Badge` of `primitives/badge` with the color and the icon of a `StatusType`.

## Contract

- `status`: `default` (neutral, no icon), `plan`, `run` (still icon, no loading animation), `success`, `warning`, `error`.
- Every status but `default` tints the background with its color at 4%, 8% in the dark theme, and writes the text in its color mixed 60% with `--foreground` (owner, 2026-12-27). Over the page and the card of the 53 presets in both themes, 8 of 530 pairs stay under 4.5:1, in `kodama-grove`, `doom-64`, `bubblegum` and `retro-arcade`; a stronger tint fails in more (26 at 20%, 114 at 40%).
- `plan` takes the color of a task before it starts (`backlog` and `todo` of `statusAppearance`, tone `neutral`): `--muted-foreground` (owner, 2026-12-27). It is not purple: purple is a task in progress.
- `children` is the text and is required: color is never the only sign, and the text never decides the type.
- A consumer keeps its own states and maps them to `StatusType` in one table (`flowStatusTypes` in `flow/canvas/core.ts`).

## Consumers

`flow/canvas` (step node), `flow/inspector` (status and logs), `flow/step-library` (run card), `record-group` (the badge of a list item and of a `badge` field), `activity` (the state of a connector), `data-grid` (a value a column maps through `meta.statusTypes`). Blocks draw every status with it: `Badge` has no status color. An edit of a type changes all of them.

## Verify

Stories: `apps/storybook/src/patterns/status-badge/`.

```bash
bun run test:scope status-badge
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/status-badge/
```

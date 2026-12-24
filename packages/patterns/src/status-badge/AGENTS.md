# StatusBadge

The one place that decides how a status looks: a `Badge` of `primitives/badge` with the color and the icon of a `StatusType`.

## Contract

- `status`: `default` (neutral, no icon), `plan`, `run` (still icon, no loading animation), `success`, `warning`, `error`.
- `children` is the text and is required: color is never the only sign, and the text never decides the type.
- A consumer keeps its own states and maps them to `StatusType` in one table (`flowStatusTypes` in `flow/canvas/core.ts`).

## Consumers

`flow/canvas` (step node), `flow/inspector` (status), `flow/step-library` (run card). An edit of a type changes all of them.

## Verify

Stories: `apps/storybook/src/patterns/status-badge/`.

```bash
bun run test:scope status-badge
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/status-badge/
```

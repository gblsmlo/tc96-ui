# SearchInput

A search field: an `Input` of `primitives/input` with an icon at the start.

## Contract

- It works on its own; it holds no value, filter or list.
- `variant`: `default` has the tokens of `Input`; `outline` is the same over a transparent background.
- Every other prop is one of `Input`.

## Consumers

`command` (`CommandInput`, which removes the border itself). A change here changes every command palette.

## Verify

Stories: `apps/storybook/src/patterns/search-input/`.

```bash
bun run test:scope search-input
```

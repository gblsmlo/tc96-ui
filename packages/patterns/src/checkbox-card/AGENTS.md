# Checkbox card pattern

`CheckboxCard`: a bordered `label` that holds the COSS `Checkbox`, a title and an optional description; the whole card toggles the checkbox. It serves one checkbox on its own (a confirmation at the end of a form) and several inside a `CheckboxGroup` (a choice that needs a line of detail). The consumer passes the texts and the checkbox state (`checked`, `defaultChecked`, `onCheckedChange`, `value`, `name`, `required`, `disabled`, `aria-invalid`); the pattern never fetches, validates or ships CSS, and keeps no state.

## Map

| Folder | Holds |
| --- | --- |
| `composition/checkbox-card/` | `CheckboxCard` on Base UI `useRender`, with the COSS `@tc96/primitives/checkbox` and the own `@tc96/primitives/text` |
| `lib/` | `variants.ts`: the card and content classes |
| `core.ts` | React-free surface: the `CheckboxCardProps` type |

Import direction: `composition/` → `lib/`, `core.ts`. No import into another pattern.

## Dependents

- `packages/ui/src/patterns/index.ts` re-exports `checkbox-card/index`.
- `packages/registry/src/manifest.ts` (`patternNames`, `patternSources`) and `scripts/test-patterns.ts` list the folder `checkbox-card` for the registry item `checkbox-card`.

## Invariants

- The root is a `label` made with `useRender` and never the COSS `Label`: the card draws its own border and radius, and a class on `Label` that sets them is a COSS override (`overrides:check`). The pattern does not take `render`.
- The checkbox is named by the title (`aria-labelledby`) and described by the description (`aria-describedby`), so a screen reader reads the title as the name and the detail as the description, not both as one name. Without `description` there is no `aria-describedby` and no description element.
- Props the `Checkbox` takes go to the `Checkbox`; only `className`, `title` and `description` stay on the card. `aria-describedby` and `aria-labelledby` passed by the consumer replace the defaults.
- A checked card takes `bg-accent/50` through `has-data-checked`; a disabled card (`data-disabled` on the checkbox) loses the hover and shows `cursor-not-allowed`, and its text takes the same `opacity-64` the COSS `Checkbox` has, on the content only, so the box is not dimmed twice.

## Styling

- The card is `rounded-lg border p-3`, the frame the old `Primitives/Checkbox` card story drew. Title and description are `Text` (`size="sm"` and `weight="medium"`; `size="xs"` and `foreground="muted"`), never loose type classes.
- `data-slot`: `checkbox-card`, `checkbox-card-content`, `checkbox-card-title`, `checkbox-card-description`; the checkbox keeps its own `checkbox` slot.
- No override exceptions.

## Verify

```bash
bunx biome check packages/ui/src/patterns/checkbox-card apps/storybook/src/patterns/checkbox-card
bun run typecheck && bun run storybook:typecheck
bun run ui-registry:check && bun run boundaries:check && bun run overrides:check && bun run docs:check && bun run composition:check checkbox-card && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/checkbox-card
```

The stories are in `apps/storybook/src/patterns/checkbox-card/`, on `Patterns/CheckboxCard`: `Default` (the controls), `StackedCards`, the tests of the contract and `Usages` (`DeadlineAlerts`, `AcceptTerms`); the plays run in the light and dark projects with axe. The pattern has no bun tests.

## Pointers

- Public API: `index.ts` and the `checkbox-card` entry of `docs/architecture/public-api-exports.json`.

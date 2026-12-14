# Pattern story structure

`DataTable` is the first pattern on this model, followed by `Calendar` and `Gallery`. The generated `Doc` page replaces the hand-written API Reference. The other patterns stay on one story file until they move.

The sidebar order is `Doc`, `Default`, `States`, `Variants`, `Sizes`, `Layouts`, `Behavior`. The source is the `Patterns` list in `storySorts` (`apps/storybook/.storybook/main.ts`).

## Folders

The pattern folder in Storybook holds the sidebar pages and the support files. The folder name mirrors the node.

| Folder | Description |
| --- | --- |
| `apps/storybook/src/patterns/<pattern>/` | Stories of the pattern. `<pattern>` shows as `Patterns/<Pattern>`. |

## Files

### Page files

The file name is the page. The file creates the sidebar node. `<pattern>.tsx` is the root and the only file for `Default`; `Doc` is generated from it. Every other page file sets `tags: ['!autodocs']`, so only the root generates `Doc`.

| File | Extension | Page |
| --- | --- | --- |
| `<pattern>` | `.tsx` | `Default`, the formation as the pattern ships. Also the source of `Doc`. |
| `states.stories` | `.tsx` | `States`, states that change what is on screen |
| `variants.stories` | `.tsx` | `Variants`, only when the pattern has variants |
| `sizes.stories` | `.tsx` | `Sizes`, the sizes |
| `<pattern>-layouts` | `.tsx` | `Layouts`, only when there is more than one arrangement |
| `<pattern>-behavior` | `.tsx` | `Behavior`, the tests. Each guarantee is a story with a `play`. |

`<pattern>-layouts.tsx` and `<pattern>-behavior.tsx` are separate files.

### Support files

They sit in the same folder and create no page.

| File | Description |
| --- | --- |
| `<pattern>-canvas.tsx` | Canvas decorator |
| `<pattern>-controls.ts` | Args and controls of `Default` |
| `<pattern>-playground.tsx` | Formation `Default` renders |

## Example

| File | Node | Notes |
| --- | --- | --- |
| `<pattern>.tsx` | `Patterns/<Pattern>/Default` | The only Default file. `Doc` is generated from it. |
| `states.stories.tsx` | `Patterns/<Pattern>/States` | States that change what is on screen. |
| `variants.stories.tsx` | `Patterns/<Pattern>/Variants` | Omitted when the pattern has no variant. |
| `sizes.stories.tsx` | `Patterns/<Pattern>/Sizes` | The sizes. |
| `<pattern>-layouts.tsx` | `Patterns/<Pattern>/Layouts` | Arrangements. Separate from Behavior. Omitted when there is only one. |
| `<pattern>-behavior.tsx` | `Patterns/<Pattern>/Behavior` | Tests with `play`, one guarantee per story. |
| `<pattern>-canvas.tsx` | — | Canvas decorator. |
| `<pattern>-controls.ts` | — | Args and controls of `Default`. |
| `<pattern>-playground.tsx` | — | Formation `Default` renders. |

## Log

- 2026-12-12. Decided by the owner.
- 2026-12-12. `Default` is `<pattern>.tsx` only. `<pattern>-layouts.tsx` and `<pattern>-behavior.tsx` are separate. `Behavior` holds the tests with `play`.
- 2026-12-14. `Gallery` moved to this model, with a shared `gallery-meta.tsx` as `Calendar` has. Block stories carry no `play`: the guarantees of a block built on `Collection` are tested in the pattern (`Patterns/Collection/Tests/PinnedRecords`, `Patterns/Gallery/Behavior`).

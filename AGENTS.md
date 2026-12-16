# AGENTS.md

Guide for AI coding agents working in this repository. For product context read `README.md`; for boundaries and decisions read `docs/architecture/tc96-ui.md` (written in Portuguese). Pattern story pages are in `docs/architecture/pattern-stories.md`.

## What this repo is

`tc96-ui` is the tc96 UI: COSS components, React patterns (collection layouts, properties, detail sheet, editable, checklist, widgets, rich text editor) and blocks that the `@tc96/cli` CLI (`tc96 init`, `tc96 add`) copies as source into the `@tc96/ui` package of a consumer. The default consumer is a monorepo with the tc96-mono layout: every layer in `packages/ui/src/<layer>` and `cn` in `packages/utils`; `components.json` moves a layer elsewhere. Patterns carry no business rules, no CSS, no tokens and no theme: only layout classes on top of the consumer's COSS components.

Stack: Bun workspaces, React 19, TypeScript, Tailwind CSS v4, Base UI, Storybook 10, Biome.

## Layout

```text
packages/
  ui/          @tc96/ui, the same package and layout the consumer receives; ui.manifest.json lists the components
    src/components/  COSS-origin and own components (Text, IconFrame) owned by this repo, imported as @tc96/primitives/<component>
                     a component may be a folder with index.ts, AGENTS.md, TOKENS.md and ACCESSIBILITY.md (menu/, badge/, alert/, text/, icon-frame/, gauge/); read its AGENTS.md before changing it
    src/hooks/ src/lib/  hooks and modules of the components (@tc96/primitives/hooks/*, @tc96/primitives/lib/*)
    src/helpers/     React-free functions (amount formatting, dates, rich text), @tc96/core/helpers/*
    src/patterns/    pattern source, grouped in families (see Pattern families), @tc96/patterns
    src/blocks/      installable blocks by category (<category>/<group>/<block>), above patterns, @tc96/blocks/*; see packages/ui/src/blocks/AGENTS.md
  utils/       @tc96/utils, shared helpers (cn)
  themes/      @tc96/themes, theme presets as data, their CSS, fonts and the installable items; see packages/themes/AGENTS.md
  registry/    registry build and the CLI published as @tc96/cli (command tc96)
apps/
  storybook/   stories and interaction tests
  example/     example consumer; owns the stylesheet (apps/example/packages/ui/src/styles.css), which imports the presets generated into themes/presets.css
  docs/        documentation site
docs/architecture/  boundaries and decisions
scripts/            boundary, COSS, override and public API checks
```

## Pattern families

Patterns live under `packages/patterns/src/`, at the top level or inside a family folder. A family exists when at least two patterns share a domain; a pattern with no sibling stays at the top level. `chat/` is the exception, chosen by the owner on 2026-10-19: it holds only `chats-panel` so far. The COSS chat components (`packages/ui/src/components/chat`) are documented under `Patterns/Chat` since 2026-12-01 (owner's decision; they sat in `Primitives/Chat` from 2026-10-21), next to the two chat patterns, `Patterns/Chat/Assistant` and `Patterns/Chat/Chats Panel`; their code stays in the `ui` layer and the registry still installs them as the `chat` ui item.

```text
packages/patterns/src/
  record-dialog/ record-group/ record-preview/   each its own pattern, no family (owner, 2026-12-02)
  surfaces/     state/ settings/
  chat/         chats-panel/
  checklist/ collection/ editable/ properties/ rich-text-editor/ stats/ widgets/ wizard/
  calendar/ data-grid/ data-table/ gallery/ kanban/ list-view/   the collection layouts, each usable alone; collection/ mounts them
  action-bar/ kanban-card/ collection-toolbar/   not patterns: one folder per component with its own Patterns page; collection-toolbar/ also holds view-switcher/ and view-settings/
```

The registry item name is not the folder: `patternSources` in `packages/registry/src/manifest.ts` maps each item (`record-dialog`) to its folder (`record-dialog` too, since the `records/` family was dissolved on 2026-12-02), and the folder is also the path the consumer receives under its patterns alias. Stories mirror the folders in `apps/storybook/src/patterns/` and in the sidebar (`Patterns/RecordGroup`). The three record patterns sit at `Patterns/RecordDialog`, `Patterns/RecordGroup` and `Patterns/RecordPreview`.

## Pattern structure

`collection`, `record-dialog` and `editable` set the internal layout of a pattern. Code is grouped by responsibility, and a layer exists only when it has code to hold:

```text
packages/patterns/src/[<family>/]<pattern>/
  index.ts       public barrel; re-exports the layer barrels. The registry and the public API baseline read this file
  core.ts        React-free surface: the pattern's types and pure functions, for use without rendering
  composition/   the compound the consumer mounts, one folder per compound with its own index.ts and tests
                 (editable/composition/editable/, collection/composition/, kanban/composition/kanban-view/)
  components/    building blocks of one compound, never public (record-dialog/components/dialog-shell.tsx)
  shared/        components and helpers used by more than one layout or display (collection/shared/components/, shared/lib/)
  display/       independently usable renderers of one pattern (properties)
  hooks/         React hooks (record-dialog/hooks/use-settled-action.ts, kanban/hooks/)
  lib/           pure functions and class variants (layout-shared/lib/project-collection.ts, kanban/lib/drag-and-drop.ts)
  store/         context, provider and shared state (editable/store/, collection/store/)
  types/         contracts shared across the pattern, with types/index.ts as the barrel; a type used by one file stays next to it
  test/dom.ts    the JSDOM setup of a bun test that cannot run in a browser (collection, wizard); each pattern owns its copy
```

Files are kebab-case and named after what they export (`checklist-row.tsx` exports `ChecklistRow`); tests sit next to the file they cover. `vite-env.d.ts` in the older patterns dates from isolated development: nothing imports it and the registry does not ship it, so a new or restructured pattern does not add it. The `styles/global.css` files of `collection`, `properties` and `editable` were removed on 2026-10-03 for the same reason (patterns carry no CSS). `checklist` follows this layout with `composition/checklist/`, `components/`, `lib/`, `types/`, `test/` and `core.ts`; a flat pattern such as `rich-text-editor` adopts it when it is next split.

## Rules that are enforced by scripts

- **Layering:** imports only go down: `blocks` → `patterns` → `ui` (`components/`, `hooks/`, `lib/`) → `utils` (`helpers` is React-free). A pattern never imports a block, and a block imports only its own folder, its group's `shared/` and its category's `shared/` (`blocks/data/shared/`, which no longer holds a table, grid or collection frame), never another block. Checked by `bun run boundaries:check`. Whether new code is a `ui` component, a pattern or a block, and which block category it takes, is decided with `docs/architecture/layer-decision-map.md` ([ADR 0009](.specs/adr/0009-blocks-layer.md)).
- **Data domains:** a domain under `packages/ui/src/blocks/data/<domain>/` is a definition on the `collection` pattern, not a block with its own table, toolbar and callbacks ([ADR 0013](.specs/adr/0013-data-domain-as-collection-view-definition.md), on `collection` since [ADR 0014](.specs/adr/0014-collection-as-single-source.md)). `<domain>-definition.ts` is the React-free definition (`defineCollection`, exports `<domain>Definition`); `<domain>-parts.tsx` is the parts map (`defineCollectionParts`, exports `<domain>Parts`), keyed by the same ids; `<domain>.tsx` mounts `Collection` with both. A domain with contexts has one `<domain>-<context>-definition.ts` per context. The consumer changes an installed domain with `extendCollection`, not by editing the copy. The map is in `packages/ui/src/blocks/AGENTS.md`; the pattern is in `packages/patterns/src/collection/AGENTS.md`.
- **`packages/ui/src/components` is repo-owned source** (ADR 0008, 2026-11-01). Its files start as COSS copies and may be edited, for example to drop unused variants and sizes. `bun run ui-registry:check` only checks that every file is listed in `packages/ui/ui.manifest.json` and every listed item exists. `bun run sync:coss <item>` adds new COSS items, records them in the manifest and refuses to overwrite a file. Themes and tokens belong to the consumer, not to `packages/ui`. A COSS component, menu items included, is changed in `packages/ui`; a pattern never recreates or wraps one to change how it looks (decided 2026-11-19).
- **Overriding COSS styles needs a registered exception.** Any `className` that overrides a COSS component's border, radius, etc. must be listed with a reason in `scripts/override-exceptions.json`, or `bun run overrides:check` fails. Update the entry whenever the class changes.
- **Vocabulary:** the icon, tone and default label of every status category, priority level, property and View Settings section come from `@tc96/primitives/lib/vocabulary` (`packages/ui/src/lib/vocabulary.ts`, decided 2026-11-29, `.specs/ui-vocabulary/design.md`). A domain status points to a category with `defineStatusAppearance` and keeps its own label; options are built with `createStatusOptions`, `createPriorityOptions` or `createVocabularyOptions`. Since 2026-12-01 the vocabulary also owns the property labels (`account`, `amount`, `client`, `case`, `status`, `phase`…) and their icons (`propertyIcons`), the domain states with their category (`stateLabels`, `domainStateCategory`; `defineStatusAppearance` accepts a state), the direction appearance (`directionAppearance`), the payment methods and the empty texts (`emptyValueLabels`: `Sem {propriedade}`, `Escolher {propriedade}`). Since 2026-12-06 it also owns the default loading and empty texts of the six collection layouts (`viewStatusLabels`, `.specs/collection-view-status/design.md`). `bun run vocabulary:check` fails on a status or priority tone, color or label declared elsewhere, and, inside every data domain under `blocks/data/` (its `shared/` included) and `blocks/application/record-group`, on a property or domain state label written as a literal (under `label` or the property's own key; in `blocks/data/finance` and `blocks/data/legal` under any key), on `Outra conta`, `Quitado` and `Liquidado`, and everywhere on `CircleHalfTiltIcon`; an exception goes to `scripts/vocabulary-exceptions.json` with its reason; a React-free definition that repeats a vocabulary label names, in that reason, the test next to it that fails when the two differ.
- **Dates:** every date, time and relative time a user sees is written by `@tc96/core/helpers/date` (`formatDate` with a named format from `dateFormats`, `formatDateRange`, `formatRelativeDay`, `formatRelativeTime`; decided 2026-11-29, `.specs/date-format/design.md`). A format name says what it shows (`day`, `date`, `month`, `weekday`, `time`) and its suffix the length (`Numeric`, `Long`, `Full`). Every component takes `locale` (`pt-BR` and `en` are both supported) and `timeZone`; with no `timeZone` an instant shows in the viewer's zone (`defaultDateTimeZone`), and a calendar day (`CalendarDate`, `2026-06-19`) never moves with the zone. `bun run dates:check` fails on `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, `toLocaleDateString` or `toLocaleTimeString` outside `packages/ui/src/helpers`; an exception goes to `scripts/date-exceptions.json` with its reason.
- **Data domain shape:** `bun run domains:check` checks every folder of `packages/ui/src/blocks/data/` except `shared/` and prints one line per domain, `pass` or the rule it breaks with its file and line. It fails when a context has no definition of its own in a definition file (`separate-definition`), a definition file reaches React, a `.tsx` file, an icon package or a rendering entry (`react-free-definition`), the parts map and the definition disagree on a column, icon or context id in either direction (`parts-ids`), a block file declares columns, filters, sorts, groupings, layouts or actions (`declares-in-block`), a block mounts a table, grid, kanban, list, calendar, gallery, toolbar, view switcher or view settings directly or never mounts `Collection` (`mounts-collection`), or the block does not hand a consumer's `definition` to `Collection` (`accepts-definition`). An exception goes to `scripts/domain-exceptions.json` as `{ domain, rule, reason }`; an entry with no reason is rejected.
- **Docs and composition:** `bun run docs:check` fails on a legacy docs page file under `Primitives`, `Patterns` or `Blocks`, on an exported component or public prop of `packages/ui/src/components` without JSDoc, and on an exported component of `packages/ui/src/blocks` or a member of an exported `*Props` type there without JSDoc; an exception goes to `scripts/docs-format-exceptions.json` with its reason. Every installable pattern has a `composition.graph.json` next to its `index.ts` (which part goes inside which, and its `reference` story); `bun run composition:check` fails when a node is not a real export, when no story writes an edge's child literally inside its parent, or when the reference story does not exist. The registry ships the graph and the reference story's code to the consumer as `ASSEMBLY.md`, so the reference story is self-contained: the build fails when its code still imports a local Storybook file (decided 2026-12-01, `.specs/docs-assembly/design.md`). Every block has its own `composition.graph.json` with `domains` (`lawtech`, `fintech`, `saas`, or `shared` alone; owner, 2026-12-01), the block itself as the first node, and edges proven against the block's own source, which is the code the consumer copies. A template under `apps/storybook/src/templates/<domain>/<name>/` has a `composition.graph.json` too, with the template itself (`./<name>-template`) as the first node and the page shell and blocks it mounts, proven against the template's own code; the prompt of a template follows each node's graph down to the patterns and `ui` (decided 2026-12-02). Both checks take path prefixes to report one folder only (`bun run composition:check application/card`).
- **Public API baseline:** adding or removing exports changes `docs/architecture/public-api-exports.json`. Regenerate with `bun scripts/verify-public-api.ts --record` and mention it in the summary, since the diff may include unrelated pending exports.
- Pattern `shared/` code is internal; export through the pattern's `index.ts` only when it is meant to be public.
- Every pattern carries its own `AGENTS.md` at `packages/patterns/src/[<family>/]<pattern>/AGENTS.md`; a view with its own invariants may add one (`data-grid/AGENTS.md`). Read it before changing that pattern. `action-bar/AGENTS.md` and `collection-toolbar/AGENTS.md` cover the components the root barrel exports outside a pattern, and a new pattern ships with its own file. The sections, in order: an opening paragraph, `Map`, `Dependents`, `Invariants`, `Styling`, `Verify`, `Pointers`; `properties/AGENTS.md` is the reference.
- A pattern `AGENTS.md` holds only what `ls`, `grep` or `tsc` do not reveal: folders and import direction, a pointer to `packages/blocks/src/AGENTS.md` (Dependents) when blocks import it by file path, intentional behavior with its reason, the `data-*` contract and override exceptions, and the commands. It does not copy file lists, props, types, defaults, story lists or rules from this file; the public API is the pattern's `index.ts` and its entry in `docs/architecture/public-api-exports.json`. Update it when a folder, an external import by path, an invariant, a `data-*` attribute or a command changes.

## Commands

```bash
bun install
bun run storybook            # dev server
bun run typecheck            # tsc --noEmit
bun run storybook:typecheck
bun run lint:ci              # biome on scripts and registry
bun run storybook:lint
bun run pr-ops:format        # biome safe autofix on the lint:ci and storybook:lint paths only; no generate command, and prOps.generated in package.json is empty on purpose
bun run ui-registry:check && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check && bun run domains:check
bun run docs:check && bun run composition:check
bun run public-api:check
bun run test                 # helpers, boundaries, patterns, blocks, registry
bun run test:scope <pattern>  # one pattern folder (record-dialog): biome, bun test, checks, plays in light theme; scripts/scopes.json adds --deps; --scenario=watch for the edit loop
bun run storybook:test       # vitest browser + axe (a11y violations fail)
bun run story:source <id>    # one story as a ready-to-use component; needs the dev server
bun run assembly:prompt <item>  # the assembly prompt of a pattern or block item, or templates/<domain>/<name> (.specs/docs-assembly/design.md §5); --all builds every one
bun run test:consumer:registry && bun run test:consumer:ssr  # need npm on PATH and a built CLI (`bun run build` first, which makes dist/cli)
bun run check                # full gate; run before a release or PR
bun run themes:build         # regenerate the example presets CSS from packages/themes; themes:check fails when it is stale
```

Run a single pattern's bun tests from the repo root, for example `bun test packages/patterns/src/properties`, and its plays with `cd apps/storybook && bunx vitest run --project=storybook src/patterns/properties`. `bun run test:patterns` (`scripts/test-patterns.ts`) is the full bun run.

Before reporting a change as done, run Biome on the files you touched, `typecheck`, the relevant tests and the eight check scripts above.

## Code conventions

- Biome formatting: 2 spaces, single quotes, no semicolons. Do not hand-format against it.
- **No inline comments in pattern or component code.** JSDoc is required, in English, on every exported component (blocks included) and on every public prop it declares itself, and allowed nowhere else: it is the only source of the descriptions the generated docs page shows, so a description is never repeated in `argTypes`, an MDX table or `parameters.docs.api`; a prop passed through from Base UI keeps Base UI's description (allowed 2026-12-01, required since the owner's decision of the same day). A component or block not yet on the single story file gets it when it moves. On props and interface members, JSDoc goes only where it adds what the name and type do not say (a default, a rule, when something renders), never a paraphrase such as `/** Icon shown before the label. */`; existing comments stay (owner, 2026-12-05). The component name, its types and `docs/architecture/tc96-ui.md` carry the rest. Exception: exported functions in `packages/ui/src/helpers` get JSDoc in English, with `@param` when a parameter is not obvious and `@returns` when it helps.
- Use `cn` from `@tc96/utils` for class merging and import COSS components, `Text` and `IconFrame` through `@tc96/primitives/<component>`.
- **Consumers use a pattern only through its API (owner, 2026-12-13).** `collection` and every block compose the parts of a pattern (`ListRow*`, `ListView*`, `DataTable*`, `DataGrid*`, `KanbanCard*` and the rest) with the props the pattern declares; they never pass a `className` or `style` that changes a part's spacing, size, alignment, typography or color, and never rebuild a part to look different. A look the consumer needs and the pattern lacks is added to the pattern, as a prop or as its default, so every consumer gets it.
- Components are controlled: the consumer passes prepared data and handles events. No fetching, filtering, sorting or persistence inside a pattern.
- **Interface tests live in Storybook.** Behavior a user sees (clicks, menus, visibility, callbacks) is tested with a story `play` from `storybook/test`, not with `bun test` and JSDOM. `bun test` keeps code that renders nothing (`core.ts`, `lib/`, pure functions). A component test stays in `bun test` only when it cannot run as a `play`: a server render or a render that must throw.
- Widgets render through `WidgetShell` (`packages/patterns/src/widgets/shared/widget-shell.tsx`), which is the COSS `Card` with a transparent border. Card radius is the consumer's: the example theme sets it on `[data-slot="card"]` (`apps/example/packages/ui/src/styles.css`), so a pattern never restates radius, border or shadow on a card.
- Prefer composition and the existing shared widgets (`IconFrame`, metric, stat list, avatar stack, progress ring, metric pill) over new one-off markup.
- The rich text editor is Plate (Slate) configured in `packages/patterns/src/rich-text-editor/plugins.tsx`; its vocabulary is `RICH_TEXT_ELEMENTS` and `RICH_TEXT_MARKS`, and the document never carries node ids or the `/` menu input.
- Docs and architecture decisions are in Portuguese; code, stories, README and this file are in English.

## Visual work (widgets, stories, theme)

- **Sidebar target (decided 2026-11-30):** six roots, from the abstract to the concrete, each one using only the ones before it: `Introduction` (text: installation, how to use, conventions), `Foundations` (tokens: color, typography, spacing, radius, shadow, motion, grid; one MDX with the token values), `Primitives` (one single piece, built on Base UI or made for layout, with no product domain: `Button`, `Input`, `Box`, `Stack`, `Slot`, `Grid`, `Container`; may use Foundations), `Patterns` (joins two or more primitives, is imported as a component with an API and props, and serves more than one case; the main region of a page lives in `Patterns/Page` as `Main`, inside an `AppShell*` block; may use Primitives), `Blocks` (a part of a page with realistic content, copied and adapted, not imported; one story per variation, with its code shown; may use Primitives and Patterns) and `Templates` (a whole page ready to copy, one story per page, built on an `AppShell*` block and `Patterns/PageFrame`; may use all the previous ones). The sidebar order lives only in `storySorts` in `apps/storybook/.storybook/main.ts`; the docs do not repeat it. What each root holds is in `docs/architecture/layer-decision-map.md` (`Barra lateral do Storybook`). The roots `Get Started`, `Theme` and `UI` were renamed to `Introduction`, `Foundations` and `Primitives` on 2026-11-30, with their folders (`apps/storybook/src/introduction/`, `foundations/`, `primitives/`) and story ids (`ui-button--…` is now `primitives-button--…`). Every component under `Primitives` and every block under `Blocks` is documented in one story file with the generated docs page (decided 2026-12-01, replacing the five pages of 2026-11-30; the blocks moved on 2026-12-02). A pattern's pages and files are in `docs/architecture/pattern-stories.md` (owner, 2026-12-12, first applied to DataTable). The other patterns stay on one story file until they move.
- The sidebar follows the layers, from the base to whole screens: `Introduction`, `Foundations` (`Overview`, then one page of token shapes per area, `Colors`, `Radius`, `Shadows`, `Typography`, whose plays run first when a theme or token changes), `Primitives` (COSS and own components, alias `ui`), `Patterns`, `Blocks` (installable blocks as `Blocks/<Category>/<Group>/<Name>`, with `Blocks/Doc`, alias `blocks`) and `Templates` (the Storybook-only screens, never installed). Storybook evaluates `storySorts` as plain JavaScript, so it takes no type annotations; a new root or page name goes into its list. A story sits under the layer of what it renders: one that imports only `@tc96/ui` is `Primitives/...` even when it composes several COSS parts (except the chat components, under `Patterns/Chat` since 2026-12-01), `Patterns/...` needs a pattern, and a component with its own folder outside a pattern sits at the root of `Patterns` (`Patterns/ActionBar`, `Patterns/CollectionToolbar` and `Patterns/KanbanCard`; the kanban card left `Patterns/Kanban` on 2026-11-25; since 2026-12-11 the view switcher and the view settings live inside the toolbar's package, as `Patterns/CollectionToolbar/ViewSwitcher` and `Patterns/CollectionToolbar/ViewSettings`, and their parts are listed on the toolbar's `Doc` page); the decision of 2026-10-31 gives each such page its own folder in `packages/patterns/src/` instead of `shared/`. `CollectionPagination` (`packages/patterns/src/collection-pagination/`) is the single page bar of the collection footer and of any block collection that paginates (owner, 2026-12-14, after its removal on 2026-12-12); `DataGridPagination` keeps its own bar. Story files mirror the title (`apps/storybook/src/patterns/chat/`, `patterns/widgets/crm/`, `blocks/application/shell/`).
- Pattern stories live in `apps/storybook/src/patterns/`. The Storybook theme is the example app's `styles.css`, imported by `.storybook/preview.ts`; do not add a separate theme file or CSS rule in Storybook.
- Network data in stories goes through MSW handlers in `apps/storybook/src/mocks/` and TanStack Query, only in `Usages` and `Templates`, and only in story files whose meta has the `msw` tag (the preview starts the worker for those alone); components, patterns and blocks still take prepared data through props. The rules are in `Introduction/Component Docs` (`Mocked data`).
- Accessibility and usability live in `docs/accessibility.md`, the single source of truth: the validation layers, the contrast rules (WCAG thresholds, fixes that never change token values), the story rules, the axe exceptions and every measured ratio. Read it before visual work and record new ratios and decisions there; scale decisions stay in the architecture doc.
- The example theme is the `Twincan` preset, the tc96 theme. Every preset is a data file in `packages/themes/src/presets/`, with colors, typography and other; `bun run themes:build` writes them into `apps/example/packages/ui/src/themes/presets.css`, never edited by hand, selected by `data-theme-preset` on `html` and by the paintbrush (`themePreset` global) in the Storybook toolbar. A consumer installs one preset with `tc96 add --theme <name>`. Visual checks, axe and recorded ratios use the `Twincan`; a new or changed preset records its contrast in `docs/accessibility.md` (`Temas do exemplo`).
- Component docs: the `Doc` page autodocs generates from the root story file, the props table (`react-docgen-typescript` in `.storybook/main.ts`, which keeps Base UI's own prop descriptions) and the JSDoc of the component. The root meta sets `component` and lists the parts in `subcomponents`. A block keeps one `<component>.stories.tsx`, titled `<Layer>/<Component>`, and its first story is the default state. A primitive keeps that root file with `Default` alone and may add group files beside it, `variants`, `sizes`, `states`, `layouts` and `behaviors.stories.tsx`, each titled `Primitives/<Component>/<Group>` with `tags: ['!autodocs']`; shared parts go in `<component>-fixtures.tsx` (owner, 2026-12-16; `Alert`, `AlertDialog`, `Autocomplete`, `Avatar`, `AvatarGroup`, `Badge`, `Breadcrumb`, `Button`, `Calendar`, `Card`, `CardFrame`, `Checkbox`, `Input`, `Form` and `Field` follow it). A pattern's pages, files and the example are in `docs/architecture/pattern-stories.md`. A story that only tests sets `tags: ['!dev', '!autodocs']`, so it leaves the sidebar and the `Doc` page, except in a primitive's `behaviors.stories.tsx`, where it stays in the sidebar; a primitive has no product-domain story. The `DocsPage` (`.storybook/docs-page.tsx`) lists each part of `subcomponents` under its own heading instead of behind tabs, and the docgen reads `packages/ui` only because `main.ts` lists it in both `tsconfigPath` and `include`. `Primitives/Accordion` and `Patterns/RecordDialog` stay on the single file. `Patterns/DataTable` is the first pattern on the pages in `docs/architecture/pattern-stories.md`; the other patterns stay on one file until they move. Every public prop the component declares carries its JSDoc (Code conventions). Only `date-picker` still keeps the older five pages, until it becomes a pattern (owner, 2026-12-01). The rules, the precedents and the mocked data are in `Introduction/Component Docs` (`apps/storybook/src/introduction/component-docs.mdx`).
- A `Doc` page exists only at the component root (`Patterns/Chat` has `Doc`; `Patterns/Chat/Status Bar` does not). Every nested story file sets `tags: ['!autodocs']` in its meta.
- Every `Doc` page uses `DocsPage` (`apps/storybook/.storybook/docs-page.tsx`) inside `ThemedDocsContainer` (`docs-container.tsx`), which follows the `dark` class the theme toolbar sets on `html`, so the blocks, the stories and the portals they open share one theme. A dashed anatomy placeholder comes from `apps/storybook/src/test-utils/anatomy-slot.tsx`.
- The `Doc` page layout: the default blocks plus a `Usage` section after the controls and an `API Reference` section at the end. Each renders only when the root meta sets `parameters.docs.usage` (the import and anatomy, as a string) or `parameters.docs.api` (`{ name, description }` per part, description in Markdown), typed by `UsageDocsParameters`; `Patterns/Chat` uses them. A component or block on the single story file describes its parts in their JSDoc and never sets `parameters.docs.api`. An MDX page can place them with `<Usage of={Stories} />` and `<ApiReference of={Stories} />`.
- The Storybook MCP is for props, API and docs only. Its story snippets keep only the `render` body and drop local helpers, data and icon imports, so never copy UI from them. To copy a story or variant, take the story ID from `docs-list` (`withStoryIds: true`) and run `bun run story:source <id>`: it prints the story as `export default function <Story>()` with args inlined as props and the helpers, data and imports it uses, without decorators or Storybook APIs; `--story` prints the story module instead. The Code panel and the docs page show the same output. Relative imports are inlined when the code they pull in fits in `inlineLimit` lines (`scripts/story-component.ts`) without a name clash; larger fixtures (`../fixtures/...`) stay as imports, so read those files too. A story or its meta raises the limit for itself with `parameters.docs.source.inlineLimit`, as `Default` of `Patterns/Properties` (`apps/storybook/src/patterns/properties/properties.stories.tsx`) does.

## Reporting

- Describe a change by what the user sees, in UI language: the button label, the section title, the menu row, the story page. Write "the trigger label stays 'Exibição'", not "`labels.display` is shared".
- Use simple, direct sentences. Do not name a prop, key or file when a UI name says the same.
- Leave out what the request did not ask for: no "where it lives" section (path, branch, worktree) and no suggestion unrelated to the change.
- Say each thing once: no closing summary or result line that repeats the bullets above.
- Report in this order, one bullet per piece of information:
  - What changed: one bullet per kind of change, each as `<from> -> <to>` where it is a rename (section titles, consumer defaults, rows inside sections).
  - Verification: what ran and passed; what did not run; what failed or timed out, with the cause in one sentence (for example "the Storybook run hit the 10-minute limit because it runs every story at once").
  - Open items: only what the user must decide.

## Git

- Work on a feature branch; `main` is the base for PRs.
- Commit messages follow `feat: ...` style seen in `git log`.
- A PR closes the issues it resolves with `Closes #N` in its body, one keyword per issue (`Closes #1, #2` closes only #1). Issues opened while working on it go under References. After `gh pr create`, confirm with `gh pr view <n> --json closingIssuesReferences`.
- Do not commit, push or publish unless asked. Before any npm publish, stop and ask the user to run `npm login`.


## Credits

- [tweakcn](https://github.com/jnsahaj/tweakcn) (Apache-2.0): reference for the theme token groups, the registry, fonts and apply-theme structure of `packages/themes`, and the origin of the 42 presets marked `source: 'tweakcn'`, kept as project data since 2026-11-26.

## Specs

Spec files live in `.specs/`, written as `Draft` and approved by the owner in the conversation (`WF-SPEC-06`). Decided on 2026-10-11.

| Document | Keep | File |
| --- | --- | --- |
| PRD | on | `.specs/<capability>/requirements.md` |
| Design doc or RFC | on | `.specs/<capability>/design.md` |
| ADR | on | `.specs/adr/NNNN-<slug>.md` |
| User experience | on | `.specs/<capability>/user-experience.md` |
| Plan | on | `.specs/<capability>/tasks/NNNN-<slug>.md` |
| Board items | off | none |

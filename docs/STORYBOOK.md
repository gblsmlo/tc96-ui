# Storybook

Status: draft · Applies to: ...

<!-- How this project documents and proves its components in Storybook: one row per group of stories, then the registries. How stories are written: the Storybook guide in stack/, when the project adds one (stack/README.md). The level a rule is tested at: TESTING.md. -->

## Groups

<!-- "Here": which components have the group and where the stories live. -->

| Group | Here |
|---|---|
| Default | ... |
| Layouts | ... |
| Variants | ... |
| Sizes | ... |
| States | ... |
| Behaviors | ... |

## What a pattern story and a block story show

A person who installs the package and an agent that reads the story copy its
code. `./activity-fixtures` does not exist in their project, so a story that
renders `<FilterableFeed />` from it teaches nothing (owner, 2026-12-30).

The same rules hold for a block story (owner, 2026-12-31). A block is a showcase:
the agent reads it as the reference and builds the screen with the patterns of the
package. So its `render` mounts the patterns and the primitives, with the texts and
the data of the use case, and never `<DeliveryWidget1 />` alone. Two blocks of a
group that differ by a prop share the `args` of the meta. The groups not reviewed
yet still render the block (`.specs/blocks-review/checklist.md`).

| File | Holds |
|---|---|
| `<pattern>.stories.tsx` and the group files | The `render`, with the pattern, every part it composes, the state the consumer keeps and a small component the composition needs |
| `<pattern>-fixtures` | Sample data (schema, entries, option lists), plain functions over it, the `include` list of the Controls, a decorator that only sizes the canvas |
| `<pattern>-harness` | A component only the Behaviors and Measures files render |

- A fixtures file exports no component that renders a pattern or a primitive. A
  story a reader sees never imports a harness.
- The meta names each arg it passes. It never spreads one object from the fixtures
  that hides which props the pattern needs.
- What the user changes on a story stays changed: a controlled pattern keeps its
  state in the `render`, and the callback of the args is still called.
- A callback the `render` wraps is taken out of the args
  (`function Render({ onValueChange, ...args })`): the Code panel cannot print
  `args.onValueChange?.()`.
- A story whose difference is a prop has only `args` over the `render` of the meta.
- A story reuses another through its args (`...Default.input.args`), `extend`,
  or, in a Behaviors file, `<Thread.Component />`. Never through a wrapper.
- Compositions repeat the code they need. Each one is read alone.
- The Code panel of a pattern or a block story prints its definition and its sample data too,
  up to `patternInlineLimit` lines (`scripts/story-component.ts`). It never shows an
  import of a local file: when it does, cut the data down.
  A collection or a whole page that still does not fit sets
  `parameters.docs.source.inlineLimit` on the story, with the next hundred that fits.
- A module the panel prints has no generic arrow function (`const f = <T>(…) =>`): it is
  read as JSX, and the rest of the file is lost. Write a function declaration.
- A `fixtures/` folder follows the same rule as a `<pattern>-fixtures` file.
- A block story keeps its records and its state in memory, in the `render`, and never
  mocks the network (owner, 2027-01-02). MSW stays in the Behaviors and Measures of a
  pattern: a request in the `render` would be copied with the code, and reading data is
  the part of the app.
- What the package exports is imported from the package: a text in Portuguese
  from `@tc96/locales/pt-BR`, not from a local file that exports it again. The Code panel then
  prints a component that can be pasted.

### Args and Controls

- An arg is a prop of the component, with its name and its type. Never an arg only
  the story understands (`labelsClear`, `firstActionVariant`, `showFooter`): the
  reader would look for it in the package. A part that comes and goes is another
  story, or nothing.
- `parameters.controls.include` lists the props whose change is seen on the story:
  a look, a size, a state, a short text, the locale. It is one const of the
  fixtures, checked with `satisfies (keyof Props)[]`. Data, nodes, callbacks and
  the state the `render` keeps stay out: Storybook draws a JSON editor for them,
  which breaks the story. The table of the docs page still lists every prop.
- A story whose `render` takes no args has `controls: { disable: true }`: a control
  that changes nothing misleads.
- `argTypes` only says what the types cannot, such as the options of a `string`
  that takes a closed set. The control, the options of a union and the description
  come from the types: a description is the JSDoc of the prop, where the consumer
  reads it too.

Models: `apps/storybook/src/patterns/activity/` for a composition,
`apps/storybook/src/patterns/properties/usage/date/` for one component,
`apps/storybook/src/blocks/widgets/delivery-widget/` for a block. This
replaces, for patterns, the rule of the `sb-writer` skill that puts compositions in
the fixtures. Reuse through args comes from the Storybook docs:
[args](https://storybook.js.org/docs/writing-stories/args) and
[stories for multiple components](https://storybook.js.org/docs/writing-stories/stories-for-multiple-components).

## Registries

### Layers

<!-- The first part of every `title`, in sidebar order. -->

| Layer | Holds | May use | Stories folder |
|---|---|---|---|

### Components

| Component | Title | Groups it has | States left out, and why | Owner |
|---|---|---|---|---|

### Decorators

| Decorator | Provides | Level (preview, meta, story) | File |
|---|---|---|---|

### Project tags

| Tag | Means | Sidebar filter | Who removes it |
|---|---|---|---|

### Accessibility exceptions

| Story | Rule | Scope | Why | Owner | Until |
|---|---|---|---|---|---|

### Agent setup

| Item | Value |
|---|---|
| Storybook version | ... |
| Skills installed (folders, lock file) | ... |
| `AGENTS.md` section: generated or customized | ... |
| MCP server in use | yes / no |
| Scoped story test command | ... |
| Command for what the change affects | ... |

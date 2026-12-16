# Storybook

Status: draft · Applies to: monorepo, feature-based, BFF

How components are documented and proven in Storybook: one section per
group of stories, each with its guide, its use and its best practices, then
the rules for working with a coding agent. A new group is added with the
template at the end. Which level a rule is tested at:
[TESTING.md](TESTING.md), "Component". Which units get stories and how
each group is written in this stack: [With the tools](#with-the-tools).

Written for Storybook 11. Stories use CSF 4 (`preview.meta`, `meta.story`);
CSF 3 still runs, is deprecated, and moves one file at a time.

## Which group

A component has one `Default` story at its root and up to five groups under
it. Take the first row that fits.

| The new story… | Goes to |
|---|---|
| is the component as most callers use it | [`Default`](#default), at the root |
| checks something by clicking, typing or waiting | [`Behaviors`](#behaviors) |
| arranges the parts or the content in another way | [`Layouts`](#layouts) |
| shows a value of the prop that sets the look by purpose: `variant`, `tone`, `color` | [`Variants`](#variants) |
| shows a value of the prop that sets the scale: `size`, `density` | [`Sizes`](#sizes) |
| shows a condition the component is in: disabled, loading, invalid, empty, error, hovered, focused, open by a prop | [`States`](#states) |
| shows a whole screen or a real case of the product | not this component: the story of the pattern or page that owns the case |
| only lets the reader change a prop | no story: the controls of `Default` |

The same decision, as the order of the questions:

```mermaid
flowchart TD
  new(["A new story"]) --> q1{"The component as most callers use it?"}
  q1 -- yes --> default["Default, at the root"]
  q1 -- no --> q2{"Checks something by clicking, typing or waiting?"}
  q2 -- yes --> behaviors["Behaviors"]
  q2 -- no --> q3{"Arranges the parts or the content in another way?"}
  q3 -- yes --> layouts["Layouts"]
  q3 -- no --> q4{"A value of a look prop: variant, tone, color?"}
  q4 -- yes --> variants["Variants"]
  q4 -- no --> q5{"A value of a scale prop: size, density?"}
  q5 -- yes --> sizes["Sizes"]
  q5 -- no --> q6{"A condition the component is in?"}
  q6 -- yes --> states["States"]
  q6 -- no --> q7{"A whole screen or a real case of the product?"}
  q7 -- yes --> owner["The story of the pattern or page that owns the case"]
  q7 -- no --> none["No story: the controls of Default"]
  layouts --> two{"Differs from Default by a second thing?"}
  variants --> two
  sizes --> two
  states --> two
  two -- no --> done(["One story, in that group"])
  two -- yes --> matrix["The matrix below"]
```

### A story that fits two groups

A story differs from `Default` by one thing. One that would differ by two
(a small destructive button, a loading state in a stacked layout) fits two
groups, and the pair decides what happens to it. "Two stories" means one
in each group, each differing from `Default` by its own thing.

| The story has… | …and a layout | …and a variant | …and a size | …and a state |
|---|---|---|---|---|
| **a `play`** | one story in `Behaviors`, rendering that layout | one story in `Behaviors`, with that arg | one story in `Behaviors`, with that arg | one story in `Behaviors`: `DisabledIgnoresClicks` |
| **a layout** | — | two stories | two stories; a size that drops a part is one story in `Sizes` | a look state: two stories; a structural state that differs in this layout: one story in `States`, `LoadingStackedFields` |
| **a variant** | | — | two stories, never `SmallDestructive` | two stories |
| **a size** | | | — | two stories |

- A `play` always wins: the story goes to `Behaviors`, whatever it renders.
- Two values of the same kind (two look props, two states) follow the same
  rule: one story per value.

```mermaid
flowchart LR
  button["Button"]

  subgraph root["Root file: the docs page"]
    defaultStory["Default<br/>the component as most callers use it"]
  end

  subgraph render["Group files without a play: proven by rendering and the accessibility check"]
    layouts["Layouts<br/>where the parts go<br/>IconBeforeLabel"]
    variants["Variants<br/>the look by purpose<br/>Secondary, Destructive"]
    sizes["Sizes<br/>the scale<br/>Small, Large"]
    states["States<br/>the condition<br/>Disabled, Loading, Hover"]
  end

  subgraph play["Group file with a play: proven by acting and asserting"]
    behaviors["Behaviors<br/>one guarantee per story<br/>CallsOnClickOnEnter"]
  end

  button --> defaultStory
  button --> layouts
  button --> variants
  button --> sizes
  button --> states
  button --> behaviors

  classDef rootFile fill:#dbeafe,stroke:#1d4ed8,color:#1e3a8a
  classDef renderGroup fill:#dcfce7,stroke:#15803d,color:#14532d
  classDef playGroup fill:#fef3c7,stroke:#b45309,color:#78350f
  class defaultStory rootFile
  class layouts,variants,sizes,states renderGroup
  class behaviors playGroup
```

## Groups at a glance

| Group | Sidebar | File | Changes between its stories | `play` | Story name |
|---|---|---|---|---|---|
| Default | `<Layer>/<Component>` | `<component>.stories` | — (one story) | no | `Default` |
| Layouts | `…/<Component>/Layouts` | `layouts.stories` | where the parts and the content go | no | the arrangement: `IconBeforeLabel`, `StackedFields` |
| Variants | `…/<Component>/Variants` | `variants.stories` | one look prop | no | the value: `Secondary`, `Destructive` |
| Sizes | `…/<Component>/Sizes` | `sizes.stories` | one scale prop | no | the value: `Small`, `Large` |
| States | `…/<Component>/States` | `states.stories` | the condition | no | the state: `Disabled`, `Loading`, `Empty`, `Hover` |
| Behaviors | `…/<Component>/Behaviors` | `behaviors.stories` | the guarantee under test | always | the guarantee: `ClosesOnEscape` |

`<Layer>` is the first part of every title; the project's layers are
listed in [Layers](#layers). The files sit in one folder per component, and the folder path mirrors the
title. A group exists only when it has a story: a component with one look
and no states has `Default` and nothing else.

```text
<stories root>/<layer>/<component>/
  <component>.stories     title <Layer>/<Component>             Default, the docs page
  layouts.stories         title <Layer>/<Component>/Layouts
  variants.stories        title <Layer>/<Component>/Variants
  sizes.stories           title <Layer>/<Component>/Sizes
  states.stories          title <Layer>/<Component>/States
  behaviors.stories       title <Layer>/<Component>/Behaviors
  <component>-fixtures    args, sample data and compositions two files share
```

## Rules for every story

- **A story is a named state, not a demo.** What tells two stories apart is
  their `args`, or the `pseudo` parameter for a hover or focus look. A
  story a reader has to click to understand belongs to
  [Behaviors](#behaviors).
- **One concept per story.** One value, one arrangement, one state or one
  guarantee. A person and an agent both read a story as an example to copy.
- **`title` is always written**, as `<Layer>/<Component>` or
  `<Layer>/<Component>/<Group>`. It is unique in the project, and the story id
  that links and tests use is built from it.
- **Group names are fixed**: `Layouts`, `Variants`, `Sizes`, `States`,
  `Behaviors`, in this order in the sidebar, after `Default`. The order is
  set once, in `storySorts` of the Storybook main configuration.
- **`args` at three levels.** What every story of the file shares goes on
  the meta, what one story changes goes on the story, and what the whole
  project shares goes on the preview. A story never repeats a meta arg.
- **A story built from another extends it** (`Story.extend`) and never
  changes the other's `args` in place.
- **The environment is not an arg.** Theme, router, session, data client
  and locale come from a decorator or a loader.
- **No real service.** A story never calls the network, the clock or
  storage directly: it takes prepared data through `args`, or a mock the
  project has set up.
- **Every story passes the accessibility check** as an error, not a
  warning. An exception is scoped to the failing part and recorded in
  [Accessibility exceptions](#accessibility-exceptions).
- **The project's rule wins over a generated one.** A story an agent or a
  generator writes follows this file.

## Default

### Guide

The component with the args most callers pass, and nothing else. It is the
first thing a reader sees, the story the docs page puts on top and the
first example an agent gets, so it is the one to copy.

### Use

One story named `Default`, in the root file, whose meta also carries what
the docs page reads: the component, its parts and the shared args.

```ts
// <component>.stories
import preview from '<path to the preview file>'
import { Button } from '<the component>'
import { buttonArgs } from './<component>-fixtures'

const meta = preview.meta({
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: buttonArgs,
})

export const Default = meta.story()
```

```ts
// <component>-fixtures
import { fn } from 'storybook/test'

export const buttonArgs = { children: 'Save', onClick: fn() }
```

### Best practices

- `Default` sets no arg of its own: its args are the meta's. A prop it
  needs is a default the other stories share.
- Neutral content in one domain for the whole component ("Save", "Project
  name"), never placeholder text.
- Its controls are the playground. No separate `Playground` story, and no
  `argTypes` for a prop the docs already infer from the types.
- A value that cannot be serialized (an icon, an element) becomes a control
  through `mapping`, from a name to the value.
- The docs page lives here only: this file adds `autodocs`, and every
  group file removes it.

## Layouts

### Guide

An arrangement: which parts are present and where they and the content sit.
It answers "which shapes does this component take" without touching look,
scale or state.

### Use

One story per arrangement that serves more than one case. The story is
named by where things go, as a noun phrase.

| Name it | Never |
|---|---|
| `IconBeforeLabel`, `StackedFields`, `ActionsInFooter`, `InPopover` | a purpose or domain (`LaunchChecklist`), a prop value (`Large`), a state (`Loading`), a component it uses (`Editor`) |

### Best practices

- The first layout a caller needs is `Default`; this group starts at the
  second.
- An arrangement used by one screen is that screen's story, not a layout.
- Each story says in one or two sentences where each part goes and when to
  choose it.
- An arrangement two files render lives once, in `<component>-fixtures`.
- No `play`. What an arrangement guarantees is a
  [Behaviors](#behaviors) story that renders it.

## Variants

### Guide

The values of the prop that changes the look by purpose. A reader comes
here to pick one; a test comes here to see that each still renders and
passes the accessibility check in every theme.

### Use

One story per value, named after the value, differing from `Default` by
that one arg.

```ts
// variants.stories
const meta = preview.meta({
  title: 'UI/Button/Variants',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
})

export const Secondary = meta.story({ args: { variant: 'secondary' } })
export const Destructive = meta.story({ args: { variant: 'destructive' } })
```

### Best practices

- The default value has no story here: it is `Default`.
- The list of values comes from the component's types, never retyped. A
  value added to the component without a story is a gap a review finds.
- Each story says when to choose the value, not what it looks like.
- A second look prop (`tone` beside `variant`) is a second run of stories
  in the same file, prefixed by the prop when names would clash.
- A side-by-side story (`All`) is optional, comes first, and leaves the
  tests and the manifest ([Tags](#tags)): each value is already proven by
  its own story.

## Sizes

### Guide

The values of the prop that changes the scale, kept apart from variants so
that a size and a look are never one story.

### Use

One story per value, named after the value. Written exactly like
[Variants](#variants), in `sizes.stories`.

### Best practices

- A size that changes the structure (an icon-only size with no label) gets
  the accessible name the structure lost, passed in the story.
- A size set by a CSS variable or a class, not a prop, is a story per
  documented size, set the way a caller sets it.
- A responsive size is shown with the viewport fixed in the story, never
  by resizing by hand.

## States

### Guide

A condition the component is in. Two kinds:

| Kind | The parts | Examples |
|---|---|---|
| look state | stay; only the look changes | disabled, invalid, read-only, selected, a pending that shows a spinner, hover, focus, active |
| structural state | are swapped | a loading skeleton, an empty body, an error with a retry |

### Use

One story per state the component ships, reached through `args`. Hover,
focus and active, which no prop sets, are reached through the `pseudo`
parameter of `storybook-addon-pseudo-states`, listed in `addons` of the
Storybook main configuration.

```ts
// states.stories
export const Disabled = meta.story({ args: { disabled: true } })

export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
})

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
})
```

- The states of a component that shows data are **loading, empty, error
  and filled**. Each exists as a story, or its absence is recorded in
  [Components](#components).
- A state the component does not ship is not drawn by the story: a
  skeleton made in the story proves nothing about the component.
- A structural state that looks different in each layout gets one story
  per layout where it differs (`LoadingStackedFields`).

### Best practices

- A look the user reaches by pointing or tabbing (hover, focus,
  focus-visible, active) is a state story with the `pseudo` parameter,
  one story per pseudo-state the component styles: `Hover`,
  `FocusVisible`, `Active`. It is never faked with a class or a style
  written in the story.
- The parameter forces the CSS pseudo-class and nothing else. What a
  script does on hover or focus (a tooltip that opens, a menu that
  follows the pointer) and where focus moves are
  [Behaviors](#behaviors) stories.
- A pseudo-state story is for the reader, not for the test run. The
  addon changes the look in the canvas and on the docs page; in the
  story tests it may not apply (on 10.6, in Vitest browser mode, the
  story renders like the un-hovered component). Until the project has
  checked it and recorded the answer in [Agent setup](#agent-setup),
  the look of hover, focus and active is reviewed in the canvas or by
  a visual comparison, and no story asserts its computed style.
- A state opened by a click is a [Behaviors](#behaviors) story. When the
  component takes the state as a prop (`defaultOpen`), it is a state
  story.
- Loading and error come from args or a mocked response, never from a real
  delay.
- A state story says what the user can still do in that state.
- No `play`: a state story is proven by rendering and by the accessibility
  check, except the look of a pseudo-state, as said above.

## Behaviors

### Guide

What the component guarantees when it is used: a story with a `play`
function that clicks, types and asserts the way a person would. It is the
component test of [TESTING.md](TESTING.md), and the only group with a
`play`.

### Use

One guarantee per story, named as a present-tense sentence.

```ts
// behaviors.stories
import { expect } from 'storybook/test'

export const CallsOnClickOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})
```

| Name it | Never |
|---|---|
| `ClosesOnEscape`, `KeepsFocusInsideTheDialog`, `DisabledIgnoresClicks` | a bare state (`Disabled`, `Hover`), a layout name, `Test1` |

### Best practices

- The story renders what `Default`, a layout or a state renders, with the
  same args or composition; a harness wraps it and never replaces it.
- Elements are found by role and accessible name, then label, then text. A
  test id is the last resort.
- Every `userEvent` and `expect` call is awaited.
- A callback is an `fn()` arg, and every `fn()` the play reaches is
  asserted.
- An assertion that cannot fail is deleted: nothing the story itself
  writes (a class, an `aria-label` passed in the story) is asserted.
- A play leaves no popup open: the accessibility check runs after it.
- Where focus is gets asserted before a key is pressed. "Blocked" is
  proven on the element itself: Tab does not land on it, and a click
  dispatched on it does not call the handler. A key pressed while focus
  is elsewhere proves nothing about it.
- A neighbour used for tab order is a button, never a link with an
  `href`: Enter on it navigates the test frame and ends the run.
- A play is never written only to show how hover or focus looks: that is
  a [States](#states) story.
- A guarantee about order or choice sets up two candidates, so the wrong
  one can win.
- A bug found while writing is reported, never locked in by a test.
- These stories stay in the tests and may leave the sidebar and the docs
  page (`!dev`, `!autodocs`) when the project decides so, once, in
  [Tags](#tags).

## Working with coding agents

### Guide

Storybook 11 gives a coding agent four things, so it builds UI with the
project's components and proves what it changed:

| It gives | What it is |
|---|---|
| skills | instructions installed in the repository: look up components (`component-docs`), write stories (`write-stories`), run story tests (`test-stories`), show the changed UI (`ui-review`), plus `storybook-setup` and `storybook-upgrade` for the project itself |
| a section in `AGENTS.md` | tells the agent when to use each skill; Storybook writes it between `<!-- BEGIN:storybook-skills -->` and `<!-- END:storybook-skills -->` |
| manifests | the components, their props, descriptions and stories, and the docs pages, as data the agent reads instead of the source |
| headless commands | `storybook tools` (experimental in 11.0): list and show docs, run the tests of all stories, of some files or of what the uncommitted changes affect |

An MCP server (`@storybook/addon-mcp`) offers the same through MCP tools,
and needs the dev server running. The skills are the default.

### Use

The loop every UI change follows, by a person or an agent:

| Step | Do | With |
|---|---|---|
| 1 | look up what already exists before editing | the `component-docs` skill, or `storybook tools docs list` and `docs show --id <id>` |
| 2 | write or change the component | — |
| 3 | add or update its stories, in the groups of this file | the `write-stories` skill, then [Which group](#which-group) |
| 4 | run the stories the uncommitted changes affect, with the accessibility check; read which stories ran before trusting the result | `storybook tools test run --changed`, or the project's scoped test command when that one does not start |
| 5 | fix and run again until it passes | — |
| 6 | show what changed | the `ui-review` skill: a review page in Storybook with the affected stories |

Set up once, and record it in [Agent setup](#agent-setup). Commands run
through the project's package runner:

- Install the skills with `storybook automigrate skills` (`storybook
  init` offers them, and the default is yes). Commit the skills folders and
  `skills-lock.json`.
- Keep the generated section in `AGENTS.md`, and add under it one line
  that points to this file: the `write-stories` skill follows the
  project's conventions, and this file is where they are.
- Give every component a description, and every public prop one, in the
  component's own doc comments. They are the source of the docs page and
  of the manifest.

### Best practices

- **Describe why, not what.** A story's description says when to use it;
  the canvas already shows what it is. An agent reads the first three
  stories of a story file in full and only a summary of the rest: the
  `@summary` tag, or else the first 90 characters of the description.
- **`Default` first.** The first stories are the examples an agent copies.
- **Curate the manifest.** A deprecated component, an anti-pattern kept
  for a test and a side-by-side story leave it with `!manifest`. Too much
  context makes an agent worse.
- **One source per description.** A prop is described in the component's
  doc comment, never again in `argTypes` or a hand-written table.
- **Docs pages written by hand state their facts in the page.** The
  manifest reads the page statically: a value imported from elsewhere is
  not in it.
- **The agent never lowers a gate.** It does not change the accessibility
  level of a story, add an exception or delete a failing story to pass. It
  fixes what its change caused and asks about the rest.
- **One dev server.** Before starting Storybook, check whether one runs;
  an agent reuses it and never starts a second. A server the review left
  running is stopped when the task ends.
- **Generated stories are reviewed.** A story file the setup skill writes
  is tagged `ai-generated` until a person has read it; `needs-work` marks
  a file whose stories the agent could not make pass, and is not a state
  to merge.
- **A project that customizes the `AGENTS.md` section removes both
  markers**, or the next upgrade replaces the text.

## Args, controls and environment

- A control exists for what a reader wants to change. A prop with behavior
  and no look (`closeOnSelect`) has no control: it has a
  [Behaviors](#behaviors) story.
- `argTypes` is the exception, for an arg the types cannot describe.
- A decorator provides what the component needs around it, in this order
  of reach: the preview for the whole project, the meta for one file, the
  story for one case. Each decorator is listed in
  [Decorators](#decorators).
- A mocked response is declared per story, one per state (filled, empty,
  error), and reset between stories.
- A date-dependent story sets the date; it never reads the real clock.

## Tags

A tag is added on the preview, the meta or the story, and removed with a
`!` prefix.

| Tag | Applied | Means |
|---|---|---|
| `dev` | by default | the story is in the sidebar |
| `test` | by default | the story runs in the story tests |
| `manifest` | by default | the story is in the manifest an agent reads |
| `autodocs` | by the root file | the story is on the generated docs page |
| `play-fn` | automatically | the story has a `play` |

- A story is hidden with `!dev`, kept off the docs page with `!autodocs`,
  out of the tests with `!test` and out of the manifest with `!manifest`.
- A tag the project adds (`experimental`, `deprecated`) is declared in the
  Storybook configuration and listed in [Project tags](#project-tags),
  with what it does to the sidebar filter.

## Gates

- Every component of the UI kit has `Default`, a story per value of its
  look and scale props, and a story per state it ships, as listed in
  [Components](#components). A missing one is a
  row in the "Gaps" registry of [QUALITY_SCORE.md](QUALITY_SCORE.md).
- A changed component ships with its stories changed in the same change.
- The story tests of what changed pass locally, in every theme the project
  ships; the full run is CI's gate.
- The accessibility check fails the run on a violation.
- No story is skipped or removed to make a run pass.

## With the tools

How the groups are reached in this stack: Storybook 11 on React and Vite
(`@storybook/react-vite`), stories in CSF 4, the Vitest addon running each
story in a real browser, the accessibility addon on every story, the
pseudo-states addon for hover and focus looks.

Minimums of Storybook 11: Node.js 22.12, TypeScript 5.9 or 6.x, Vite 6.3,
Vitest 4.0 for the Vitest addon, React 18.

### What gets stories

| Unit | Stories | Layer in the title |
|---|---|---|
| UI kit component (the client's UI folder or the UI package) | yes: `Default` and every group it has | `UI/<Component>` |
| `components/` of a client app: pieces that know no capability | yes, when it takes prepared props | `Components/<Component>` |
| `features/<c>/components/` | only a piece the feature's `index.ts` exports that takes prepared props; a control that writes is proven by its page's test or the journey | `Features/<Capability>/<Component>` |
| `features/<c>/pages/`: a page of a state | no: its states are component tests ([TESTING.md](TESTING.md), "By layer of the vertical") | — |
| route pages, loaders, server functions | no: they read the router and the cache | — |

A component that fetches gets no story until the request is mocked: move
the request up and give the component prepared props first.

### Where Storybook lives

One Storybook per repository, in its own workspace (`apps/storybook`),
which imports the UI package and what each client app exports. Stories live in that workspace, in folders that mirror the
title:

```text
apps/storybook/
  .storybook/
    main.ts          defineMain: framework, addons, the stories glob, storySorts, project tags
    preview.ts       definePreview: global decorators, parameters, a11y as an error
  src/
    ui/button/
      button.stories.tsx      UI/Button            Default
      variants.stories.tsx    UI/Button/Variants
      sizes.stories.tsx       UI/Button/Sizes
      states.stories.tsx      UI/Button/States
      behaviors.stories.tsx   UI/Button/Behaviors
      button-fixtures.ts      buttonArgs
    features/billing/invoice-row/
      invoice-row.stories.tsx Features/Billing/InvoiceRow
    mocks/<c>.ts              one handler per state
```

### The files

```tsx
// apps/storybook/src/ui/button/button.stories.tsx
import { Button } from '@acme/ui/button'
import preview from '../../../.storybook/preview'
import { buttonArgs } from './button-fixtures'

const meta = preview.meta({
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: buttonArgs,
})

export const Default = meta.story()
```

```ts
// apps/storybook/src/ui/button/button-fixtures.ts
import { fn } from 'storybook/test'

export const buttonArgs = { children: 'Save', onClick: fn() }
```

```tsx
// apps/storybook/src/ui/button/states.stories.tsx
import { Button } from '@acme/ui/button'
import preview from '../../../.storybook/preview'
import { buttonArgs } from './button-fixtures'

const meta = preview.meta({
  title: 'UI/Button/States',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
})

export const Disabled = meta.story({ args: { disabled: true } })

export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
})

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
})
```

```tsx
// apps/storybook/src/ui/button/behaviors.stories.tsx
import { Button } from '@acme/ui/button'
import { expect, fireEvent } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { buttonArgs } from './button-fixtures'

const meta = preview.meta({
  title: 'UI/Button/Behaviors',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await fireEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})
```

- A story file imports `preview` from `.storybook/preview`, and the main
  and preview files use `defineMain` and `definePreview`: both are needed
  before a file moves to CSF 4. One file never mixes the two formats.
- Every CSF 3 file of the configuration moves at once with
  `bunx storybook automigrate csf-factories --config-dir .storybook`; a
  single file moves by hand.
- `expect`, `fn`, `fireEvent` and `screen` come from `storybook/test`; `canvas` and
  `userEvent` come from the `play` context. A popup rendered in a portal
  is queried through `screen`.
- `storybook-addon-pseudo-states` is installed in `apps/storybook` at the
  version of Storybook and listed in `addons` of `main.ts`.
  `parameters.pseudo` takes `true` for every element of the canvas, or a
  selector to force the state on one part
  (`pseudo: { hover: '[data-slot=trigger]' }`).
- A meta arg that is not a prop of the component is declared with
  `preview.type<{ args: … }>()`.
- A story with a form wires `onSubmit` with `preventDefault()`: a native
  submit reloads the canvas.
- Images are `data:` URIs, never the network.

### Environment

| Needs | Provided by | Level |
|---|---|---|
| theme (light, dark) | the Themes addon, from a toolbar global to the class on `html` | preview |
| hover, focus and active looks | the pseudo-states addon, through `parameters.pseudo` | story |
| query client | a decorator that creates one client per story, retries off | preview |
| router | a decorator with a bare memory router, only in files that need it | meta |
| the API | MSW handlers per state in `src/mocks/<c>.ts`, picked in the story's `beforeEach` | story |
| the date | a mocked date in `beforeEach` | story |

No story imports the API client, a server function or a `.server` file.

### Commands

Run from `apps/storybook`. One dev server and one test run at a time.
`storybook tools` is experimental in 11.0: its options and output may
change.

| For | Command |
|---|---|
| the dev server | `bunx storybook dev -p 6006` |
| the stories of one component | `bunx vitest run --project=storybook src/ui/button/` |
| what a filter selects, before running | `bunx vitest list --project='storybook*' --filesOnly src/ui/button/` |
| the stories the uncommitted changes affect | `bunx storybook tools test run --changed` |
| the list of those stories, without running | `bunx storybook tools stories changed --json` |
| every story (CI's gate) | `bunx vitest run --project=storybook` |
| the components an agent can look up | `bunx storybook tools docs list` |
| the skills and the `AGENTS.md` section | `bunx storybook automigrate skills` |

- `storybook tools test run` failed to start on 11.0 in a project with
  one Vitest project per theme (`Project name "storybook:…" is not
  unique`). Where it does, the run uses the Vitest command with the
  folder, and the answer is recorded in [Agent setup](#agent-setup).
- A story tagged `!test` is not a test and is not checked for
  accessibility: the count of tests can be lower than the count of
  stories.
- A path passed to Vitest selects by substring: `src/ui/button/` with the
  trailing slash, so `button-group/` is not selected with it.
- The accessibility check is an error for the whole project:
  `parameters: { a11y: { test: 'error' } }` in the preview. An exception turns
  off one rule for one element in the story's `a11y` parameters; `'todo'`
  on a whole story needs an owner and a date in
  [Accessibility exceptions](#accessibility-exceptions), and an agent
  never sets either on its own.
- A project that tests more than one theme has one Vitest project per
  theme (`storybook-light`, `storybook-dark`), and the commands above take
  `--project='storybook*'`: a bare `--project=storybook` runs one theme
  only.

### Agents in the monorepo

- An agent runs every Storybook command from `apps/storybook`, the
  workspace where Storybook is installed.
- The generated section goes in the root `AGENTS.md`. The line that points
  to this file goes right under it, outside the markers:
  `Storybook (story groups and naming, tags, working with coding agents): docs/STORYBOOK.md`.
- Skills land in `.claude/skills/` and `.agents/skills/`, with
  `skills-lock.json`; all three are committed, so every session gets the
  skills of the installed Storybook version.
- The components manifest is better with JSDoc on the component and on
  each public prop of its props type; `@summary` gives the short form. A
  JSDoc on the meta overrides the component's.
- A capability's words never enter a UI kit story: `UI/…` stories use
  neutral content, `Features/<Capability>/…` stories use the capability's
  vocabulary.

## Registries

<!-- Fill in as the project decides. One row per item. -->

### Layers

The first part of every `title`, in sidebar order.

| Layer | Holds | May use (the layers its components may import) | Stories folder |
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
| Pseudo-states addon: installed, and applies in the story tests | yes / no, yes / no |
| `storybook tools test run` starts in this project | yes / no |
| Scoped story test command | ... |
| Command for what the change affects | ... |

## Adding a group

A sixth group is a decision for the whole project, never for one
component. Add a section with this shape before "Working with coding
agents", a row in "Which group" and in "Groups at a glance", a node in
the diagram of the groups, its name in the fixed order of "Rules for every story" and
in `storySorts`, and the source that documents it.

```markdown
## <Group>

### Guide
<!-- What a reader finds here that no other group shows. -->

### Use
<!-- What changes between its stories, how a story is named, the one way the project writes it. -->

### Best practices
<!-- Rules a review can check. -->
```

## Sources

- Storybook, writing stories: [Stories](https://storybook.js.org/docs/writing-stories), [Naming components and hierarchy](https://storybook.js.org/docs/writing-stories/naming-components-and-hierarchy), [Args](https://storybook.js.org/docs/writing-stories/args), [Tags](https://storybook.js.org/docs/writing-stories/tags), [Play function](https://storybook.js.org/docs/writing-stories/play-function), [Decorators](https://storybook.js.org/docs/writing-stories/decorators)
- Storybook, format: [Component Story Format](https://storybook.js.org/docs/api/csf), [Upgrading to CSF 4](https://storybook.js.org/docs/writing-stories/csf/upgrade), [Autodocs](https://storybook.js.org/docs/writing-docs/autodocs)
- Storybook, tests: [Interaction tests](https://storybook.js.org/docs/writing-tests/interaction-testing), [Accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing), [Vitest addon](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon)
- Storybook, pseudo-states: [Pseudo-states addon](https://storybook.js.org/addons/storybook-addon-pseudo-states)
- Storybook, agents: [AI](https://storybook.js.org/docs/ai), [Connect an agent](https://storybook.js.org/docs/ai/connect), [AGENTS.md](https://storybook.js.org/docs/ai/agents-md), [Best practices](https://storybook.js.org/docs/ai/best-practices), [Manifests](https://storybook.js.org/docs/ai/reference/manifests), [MCP server](https://storybook.js.org/docs/ai/reference/mcp-server)
- Storybook, release: [Storybook 11](https://storybook.js.org/blog/storybook-11/), [Migration guide](https://storybook.js.org/docs/releases/migration-guide)
- Testing Library: [About Queries](https://testing-library.com/docs/queries/about)

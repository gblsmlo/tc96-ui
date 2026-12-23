# Templates and pages

- Status: draft
- Applies to: `apps/<domain>-<template>`, the template items of `packages/registry` and `tc96 add templates/...`

Decided in [ADR 0020](../.specs/adr/0020-templates-hold-pages.md). What a block
is stays in [foundations/blocks.md](foundations/blocks.md).

## Contents

1. The chain of layers
2. Who mounts each shell
3. Inside a template
4. The graph of a template
5. Questions and answers

## 1. The chain of layers

```text
Template → Page → Blocks → Patterns → Primitives → Tokens
```

| Layer | Answers | Example | Lives in |
|---|---|---|---|
| Template | how the product is organized: frame, routes, navigation | `saas-crm` | `apps/saas-crm` |
| Page | what this screen shows: which blocks, with which data | `PageTasks` | `src/pages/page-tasks/` of its template |
| Block | one entity for one use | `Tasks1` | `packages/blocks` |

A layer uses the layers below it and may skip one: a page can mount a pattern
directly. A page is never shared between templates; what repeats is the block.

A template holds several pages. In
[Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/) a page is one
template filled with content. The roles are the same, structure and content.

## 2. Who mounts each shell

Both shells are optional patterns of `@tc96/ui`.

| Shell | Mounted by | Because |
|---|---|---|
| `AppShell` | the template, in a layout route | it surrounds several pages and stays while the person navigates |
| `SingleShell` | the page | its header, body and sidebar receive the content of that page |

The layout route wraps what it puts in `AppShellSidebarHeader` in a `header`,
because the name of the workspace would sit outside every landmark. The pattern
does not do it: with a rail the sidebar has two headers, which would be two
banners.

The page scrolls in the body of its collection, never in `AppShell` or
`PageFrame`: the toolbar and the pagination stay on screen. The layout route
sets `scrollArea={false}`, and `PageFrame` passes the height on. A page with no
collection scrolls its own content: `SingleShell` does it for a record, and
`PageSettings` brings a `ScrollArea`.

A page shows no title of its own. The breadcrumb and the active menu item
already name it, and the layout route renders the same name as an `h1` for
screen readers. The action that creates a record stays in the toolbar of the
block. The page of one record is the exception: its header holds the name of
the record.

A page does not know its `AppShell`. The layout route reads the active item and
the breadcrumb from the route.

## 3. Inside a template

```text
page → hook → api → HTTP request
```

The page owns the data and the block stays controlled (`BLOCK-12`). In this
repository [MSW](https://mswjs.io/docs/) answers the requests from records in
memory. A template imports `@tc96/ui/web` and `@tc96/blocks`, as a consumer
does.

The words on the screen belong to the app. A block brings its texts in English.
The app passes them in Portuguese from `src/texts/`, one file per block, and
writes the words of its product over them in `src/vocabulary.ts`, with
`extendCollection` or the `labels` of the block: `Crm3` says "lead", and
`apps/saas-crm` says "negócio".

## 4. The graph of a template

The graph tells a consumer how the blocks work together. It has two levels:
`template.graph.json` for the structure and one `page.graph.json` per page.

| Relation | Level | Means | Source |
|---|---|---|---|
| `frame` | template | the page renders inside `AppShell` | compared with the routes |
| `navigates` | template | a gesture leads to another page | written by hand |
| `contains` | page | a part is drawn inside another | compared with the imports |
| `opens` | page | a gesture in one block opens another | written by hand |
| `alternative` | page | a block that can take the place of another | written by hand |

`bun run templates:check` compares the graphs with the code.

## 5. Questions and answers

### What makes a screen a template, and when is it a block?

A block shows one entity for one use (`BLOCK-01`). A page puts blocks together
for one route. A template is the set of pages with their navigation.

### What does the consumer get?

The blocks of the pages, installed as source, and a guide with the relations
between them. The page files are not installed: they hold routes and data
access, which belong to each app.

### Where is it written?

The blocks go where `tc96 add` already puts a block. The guide is printed. The
consumer writes the pages and routes in the app that owns them.

### Where do the shells live, and can a template change its shell?

`AppShell` and `SingleShell` are patterns of `@tc96/ui`. A template changes its
`AppShell` in one file, the layout route, and no page changes.

### What is it named?

- The app and the item are `<domain>-<template>`: `apps/saas-crm`,
  `templates/saas-crm`.
- A page is `Page<Name>`, in `page-<name>/`: `PageTasks`,
  `templates/saas-crm/tasks`. It has no number, because it is not shared.

### What happens when a block it brings is already installed and was edited?

What `tc96 add` does for any block: the file is a conflict and is kept unless
the person accepts the new one ([cli.md](cli.md)).

### Does it ship example data?

No. The records and the request handlers stay in the app of this repository.

### How does the consumer take a newer version?

Patterns come with the version of `@tc96/ui`. Blocks follow
[issue #780](https://github.com/gblsmlo/tc96-ui/issues/780). The guide is
printed again by the same command.

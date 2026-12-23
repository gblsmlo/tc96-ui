# 0004. The template apps use TanStack Router, TanStack Query and MSW

Status: superseded · Date: 2026-12-22 · Supersedes: — · Superseded by: [ADR 0021](../../.specs/adr/0021-no-templates.md)

## Context

A template is an app with several pages
([ADR 0020](../../.specs/adr/0020-templates-hold-pages.md)). It needs routes,
requests and something that answers them. The published packages have no router
and must stay that way: a consumer brings its own.

## Decision

The apps in `apps/<domain>-<template>` use TanStack Router with file routes,
TanStack Query and MSW, pinned exactly in the manifest of each app. No package
in `packages/` depends on them.

## Options considered

| Option | For | Against |
|---|---|---|
| TanStack Router (chosen) | Its guide is already in `docs/stack/`; a layout route holds the frame without a path of its own; `staticData` gives the breadcrumb | One more dependency in the repository |
| State in a component, no router | No dependency | No URL, no history: the reason to leave Storybook |
| Mocked functions instead of MSW | Less setup | The page would not make a request, so the data layer a consumer has to write would not be shown |

MSW: <https://mswjs.io/docs/>. Router:
<https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts>.

## Consequences

- `docs/stack/typescript/tanstack-router.md` applies to the template apps. It
  still does not apply to the library.
- The guide `tc96 add templates/...` prints names no router.
- This number skips 0003, which another delivery had reserved.

## Follow-up

None.

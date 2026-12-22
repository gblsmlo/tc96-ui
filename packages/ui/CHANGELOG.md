# @tc96/ui

## 0.4.0

### Minor Changes

- 3bc7462: First release of `@tc96/ui`, the tc96 design system as a package (ADR 0016): `@tc96/ui/tokens` and `tokens.css` with every theme preset, the DOM-free `@tc96/ui/core` (prop contracts, vocabulary and helpers), every web primitive and pattern from `@tc96/ui/web`, one primitive from `@tc96/ui/web/primitives/<name>`, the patterns under `@tc96/ui/web/patterns`, and `web/styles.css` and `web/theme.css` for apps without and with Tailwind v4.
- Primitives take their size and inner space from props, so classes no longer override them.
  
  - **Breaking:** `Button` has no `xs` or `icon-xs`; use `sm` or `icon-sm`. `IconFrame` and the `avatarSize` of `PersonProperty` have no `xs`; use `sm`. `Text size="xs"` stays.
  - **Breaking:** `Avatar` and `AvatarGroup` are sized by `size` (`sm`, `default`, `lg`, `xl`: 24, 32, 40 and 48px), not by class.
  - **Breaking:** `Button variant="link"` has no side padding.
  - `Card` takes `density` (`compact`, `medium`, `comfortable`: 16, 20 and 24px). The default, `comfortable`, is the space it had.
  - `SidebarInput` looks like `Input`, and disabled `Sidebar` items use the 64% opacity of the other primitives.
  
  The table in `docs/migrate-to-package.md` maps each old use to the new one.

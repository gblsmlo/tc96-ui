---
'@tc96/ui': minor
---

The 48 settings blocks are now only stories.

Change in your code:

- `tc96 add` no longer installs the `settings-*` blocks. A copy you have keeps working; their stories, under `Blocks/Settings`, show what to compose instead.
- `@tc96/ui/locales/pt-BR/blocks/settings` keeps every text, and no longer takes its types from the blocks.

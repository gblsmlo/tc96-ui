---
capability: finance-unified-block
plan: 0003
owner: project-manager
status: Draft
appetite: small, one implementation session (PR 1)
inputs: ../design.md (section 7); tasks/0001 and 0002
---

### Inputs

| File | Status |
| --- | --- |
| `../design.md` | section 7 (registry, public API, AGENTS.md) |
| `0001-data-finance-block.md`, `0002-data-finance-stories.md` | the block and stories exist before the baseline is recorded |

### Facts

- `packages/registry/src/manifest.ts:408-411` maps `finance-1` to `finance-4` to `data/finance/finance-{n}`; `:417` maps `legal` to `data/legal`; `:195` lists `'legal'` in `blockNames`; `:503-505` holds `itemCompanions` with `legal: ['record-dialog-legal']`.
- `selectItems` dedupes with a `Set` (`manifest.ts:592-606`), so a consumer who installs `legal` and `finance` gets `record-dialog-legal` once.
- `packages/registry/src/manifest.test.ts:93-100` tests the legal companion and the listing of a companion once; it also checks that companions are known items.
- `scripts/verify-public-api.ts:11-27` reads each `block:<name>` from `blockSources[name]/index.ts`, so `data/finance/index.ts` must exist (0001 T1) before the baseline is recorded.
- `docs/architecture/public-api-exports.json:3019,3040,3061,3105` list `Finance1` to `Finance4`.
- `packages/ui/src/patterns/view-switcher/AGENTS.md:16` lists `finance-1-view-switcher.tsx` and `finance-2-view-switcher.tsx` as dependents.

### Tasks

- [ ] **T1 · Registry [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** 0001 T6
  - **Scope:** `packages/registry/src/manifest.ts`, `packages/registry/src/manifest.test.ts`.
  - **Steps:**
    1. `blockNames`: remove `'finance-1'` to `'finance-4'`, add `'finance'` next to `'legal'`.
    2. `blockSources`: remove the four entries, add `finance: 'data/finance'`.
    3. `itemCompanions`: add `finance: ['record-dialog-legal']`.
    4. `manifest.test.ts`: add `installs the legal record dialog with the finance block` (`selectItems(['finance'])` equals `['finance', 'record-dialog-legal']`) and `lists the shared companion once` (`selectItems(['legal', 'finance'])` equals `['legal', 'record-dialog-legal', 'finance']`).
  - **Acceptance:**
    - `grep -n "finance-[1-4]" packages/registry/src/manifest.ts` prints nothing.
    - `tc96 add finance` resolves to `finance` and `record-dialog-legal` (the first new test).
    - The data-table block pairing text in the registry has no `finance` entry left.
  - **Evidence:**

    | Command | Expected reading |
    | --- | --- |
    | `bunx biome check packages/registry/src` | exit 0 |
    | `bun test --isolate packages/registry/src` | all pass |
    | `bun run build:registry` | exit 0, `finance` resolves its files and its companion |

- [ ] **T2 · Public API baseline [ENGINEERING]**
  - **Owner:** `tc96:react-developer`
  - **Depends on:** T1
  - **Scope:** `docs/architecture/public-api-exports.json`.
  - **Steps:** run `bun scripts/verify-public-api.ts --record`; read `git diff --stat docs/architecture/public-api-exports.json`.
  - **Acceptance:**
    - `block:finance-1` to `block:finance-4` are gone, `block:finance` is present and lists `Finance`, `financeContexts`, `financeViews`, `financeDefaultVisibleColumns` and the public types of `design.md` 3.2.
    - The summary of the PR says the baseline was regenerated and names any export in the diff that does not come from this change.
  - **Evidence:** `bun run verify:public-api` exit 0.

- [ ] **T3 · `AGENTS.md` files [DOCS]**
  - **Owner:** `tc96:agents-md`
  - **Depends on:** 0001 T6
  - **Scope:** `packages/ui/src/blocks/AGENTS.md`, `packages/ui/src/patterns/view-switcher/AGENTS.md`.
  - **Steps:** apply `design.md` 7.3 for PR 1: edit the rows and rules at `:64`, `:95`, `:121`, `:124`, `:125` (read the whole line before editing; only part of `:124` and `:125` was read when the design was written), add the `data/finance/` row after the `data/legal/` row (`:65`), add the `Finance` paragraph beside the `Legal` paragraph (`:122`), and drop the two switcher files from `view-switcher/AGENTS.md:16`. Keep each line the way the file writes it (one table row per line, no wrapping).
  - **Acceptance:**
    - `grep -n "Finance[1-4]\|finance-[1-4]\|finance3\|finance4" packages/ui/src/blocks/AGENTS.md packages/ui/src/patterns/view-switcher/AGENTS.md` prints nothing, except lines the owner wants kept as history (none expected).
    - The `data/finance/` row names: one block, `context`, the five contexts, Tabela only, companion `record-dialog-legal`, Exportar in `actions` before the create button, no search, stories at `Blocks/Data/Finance/<Page>`.
    - The AGENTS rules still hold: no file lists, props, types or story lists copied into them (`AGENTS.md`, last rule of "Rules that are enforced by scripts").
  - **Evidence:** `git diff --stat packages/ui/src/blocks/AGENTS.md packages/ui/src/patterns/view-switcher/AGENTS.md` shows only those two files.
  - **Out of this Task:** `.specs/date-format/design.md:25` (dated record of 2026-11-29), `docs/architecture/layer-decision-map.md:150` (already lists `finance` and `legal`).

### Verify (scoped)

```bash
bunx biome check packages/registry/src
bun test --isolate packages/registry/src
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
bun run verify:public-api
bun run typecheck
```

`bun run build:registry` runs once at the end of T1. The test run takes seconds; stop it past the shell timeout and report what is stuck.

### Open gaps

None new; the baseline diff may carry exports of other branches (say so in the summary, `AGENTS.md`, Rules).

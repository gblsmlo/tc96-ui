# 0001. The harness docs written for a business monorepo stay installed but do not govern this UI library

Status: accepted · Date: 2026-12-21 · Supersedes: — · Superseded by: —

## Context

The tc96 harness template installs docs written for a business monorepo: capabilities, a server, a database, a BFF, client storage, BDD. This repo is a UI library cut by layer (primitives → patterns → blocks). It has none of those.

The tc96 audit checks that the template docs exist (L1) and match their origin version (L2). Product decisions already live in `.specs/adr/`.

## Decision

The files listed in `AGENTS.md`, section "Not applicable here", stay installed unchanged. They do not govern this repo. Product ADRs stay in `.specs/adr/`.

## Options considered

| Option | For | Against |
|---|---|---|
| Delete the docs that do not apply | Smaller docs folder | The audit L1 fails: the files are missing |
| Edit them into stubs | Nothing misleading is left to read | The audit L2 reports drift; each file needs a `local-changes` entry |
| Keep them unchanged and declare the scope in `AGENTS.md` (chosen) | The audit passes; no local changes to maintain | Readers see docs that do not apply, unless they read `AGENTS.md` first |

## Consequences

- The audit L1 and L2 stay green for these files.
- `AGENTS.md` is the single list of what does not apply. A doc that starts to apply is removed from that list.
- Updating the template overwrites these files with no merge work.

## Follow-up

| Change | Where | Tracked in |
|---|---|---|
| List the docs that do not govern the repo | `AGENTS.md`, "Not applicable here" | this record |

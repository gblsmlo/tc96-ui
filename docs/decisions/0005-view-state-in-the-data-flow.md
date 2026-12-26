# 0005. The Data Flow foundation covers the view state of a collection

Status: accepted · Date: 2026-12-26 · Supersedes: — · Superseded by: —

## Context

Data Flow 1.1.1 says how records are read and written, but not where the
arrangement of a collection (layout, grouping, sort, filters, columns) lives.
A person who left a screen and came back lost it. `tasks-1` and `tasks-2`, and
`documents-1` and `documents-2`, also shared one `key`, so they could not keep
their arrangements apart.

## Decision

Data Flow 1.2.0 adds § 4, View state, and the rule `DF-16`: the view state goes
from memory to browser storage on every change, and to the service when the
person saves it, under the `key` of the collection.

## Options considered

| Option | For | Against |
|---|---|---|
| Memory, browser storage, service on save (chosen) | A change survives a reload, and a save reaches every device | The browser and the service hold two values; the opening order settles which one wins |
| Every change goes to the service | One place | An exploratory filter overwrites the preference, and each click is a write |
| Browser storage only | No service | A saved view stays on one device |

## Consequences

- Each block definition has a `key` of its own. A test proves it.
- The block sets the key and reports the changes; the consumer stores them. The
  product decision is [ADR 0032](../../.specs/adr/0032-collection-storage-flow.md).

## Follow-up

None.

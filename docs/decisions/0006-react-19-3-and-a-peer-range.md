# 0006. The repository runs on React 19.3.0 and `@tc96/ui` accepts React `^19.1.1`

Status: accepted · Date: 2026-12-27 · Supersedes: — · Superseded by: —

## Context

`@tc96/ui` required React 19.1.1 exactly, the version of this repository. The
apps that will use the `native` entry run Expo SDK 58, which
[depends on React 19.3.0](https://docs.expo.dev/versions/latest/). Expo warns
that [duplicate React versions in one app cause runtime
errors](https://docs.expo.dev/guides/monorepos/), so the package cannot ask for
a version the app does not use.

## Decision

The repository pins React, `react-dom`, `react-is` and their types at 19.3.0.
The peers `react` and `react-dom` of `@tc96/ui` are the range `^19.1.1`.

## Options considered

| Option | For | Against |
|---|---|---|
| React 19.3.0 here, `^19.1.1` as the peer (chosen) | The app picks its React; nobody on 19.1.1 has to upgrade | Versions of the range other than 19.3.0 are not tested on every change |
| React 19.3.0 here and as an exact peer | One tested version | Every React patch needs a release of `@tc96/ui`, and every consumer upgrades at once |
| Stay on 19.1.1 and widen the peer | No upgrade here | React Native 0.88 cannot be developed in this workspace on 19.1.1 |

## Consequences

- An API added after React 19.1.1 cannot be used in the published code while
  19.1.1 is in the range.
- `docs/REQUIREMENTS.md` holds the pinned version and the range.

## Follow-up

None.

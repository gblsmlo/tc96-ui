# locales

Every text of the library in each language, one `Locale` per folder ([ADR 0045](../../.specs/adr/0045-locales.md)). Shipped inside `@tc96/ui` as `locales/<language>`.

## Map

| Path | Holds |
| --- | --- |
| `src/en/index.ts` | English, gathered from the layers: each text lives beside its component, never here |
| `src/pt-BR/vocabulary.ts` | the labels of statuses, priorities, properties and the other shared words |
| `src/pt-BR/primitives.ts` | the texts of the primitives |
| `src/pt-BR/patterns/` | one file per pattern, or per family that shares words |
| `src/pt-BR/blocks/` | one file per group of blocks, and an `index.ts` per entry the package publishes; `<block>Labels` for `labels`, `<block>Texts` for `withTexts` |
| `src/coverage.ts` | what the coverage test reads: the texts by path, and what a function text says |
| `src/blocks.test.ts` | each block has every text in each language, found by the name of its English constant |
| `src/locales.test.ts` | each language has the texts of English, its placeholders, and none left in English |

Import direction: this package imports `core`, `primitives`, `patterns` and `blocks`. Nothing imports it but `@tc96/ui`, Storybook and scripts.

## Invariants

- A text a person can read, or a screen reader says, never stays as a literal in a primitive or a pattern: it is a key of `PrimitiveTexts`, `PatternTexts` or the vocabulary, with its English default beside the component.
- `PatternTexts` and `PrimitiveTexts` have no optional key, so a new text without a translation fails the typecheck.
- A text that is the same as in English is listed by path in `sameInEnglish` of the test.
- The texts of a block are not in the provider: a screen imports the entry it needs.
- Data is not a text: a currency, a person's name or a sample stays in the app or the story.
- A set of English texts with no numbered constant is named in `unnumbered` of `blocks.test.ts`.
- A word of the vocabulary is read from `vocabulary.ts`, not written again.

## Add a text or a language

- A text: the key in the type and the English default, then the key in every language.
- A language: a folder with the shape of `pt-BR`, its entry in `publishedLocales` (`scripts/ui-package.ts`) and its row in `locales.test.ts`.

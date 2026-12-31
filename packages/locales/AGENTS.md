# locales

Every text of the library in each language, one `Locale` per folder ([ADR 0045](../../.specs/adr/0045-locales.md)). Shipped inside `@tc96/ui` as `locales/<language>`.

## Map

| Path | Holds |
| --- | --- |
| `src/en/` | English, the default of the library, in the same files as `pt-BR` |
| `src/pt-BR/vocabulary.ts` | the labels of statuses, priorities, properties and the other shared words |
| `src/pt-BR/primitives.ts` | the texts of the primitives |
| `src/pt-BR/patterns/` | one file per pattern, or per family that shares words |
| `src/pt-BR/blocks/` | one file per group of blocks, and an `index.ts` per entry the package publishes; `<block>Labels` for `labels`, `<block>Texts` for `withTexts` |
| `src/coverage.ts` | what the coverage test reads: the texts by path, and what a function text says |
| `src/blocks.test.ts` | each block has every text in each language, found by the name of its English constant |
| `src/locales.test.ts` | each language has the texts of English, its placeholders, and none left in English; no other package declares a set of texts |

Import direction: this package imports only types of the other layers. `core`, `primitives` and `patterns` import their default texts from `src/en`; a translation is imported only by `@tc96/ui`, Storybook and scripts. The English of a block stays in the block, which `tc96 add` copies to the app.

## Invariants

- A text a person can read, or a screen reader says, never stays as a literal in a primitive or a pattern: it is a key of `PrimitiveTexts`, `PatternTexts` or the vocabulary, with its English in `src/en`.
- `PatternTexts` and `PrimitiveTexts` have no optional key, so a new text without a translation fails the typecheck.
- A text that is the same as in English is listed by path in `sameInEnglish` of the test.
- The texts of a block are not in the provider: a screen imports the entry it needs.
- Data is not a text: a currency, a person's name or a sample stays in the app or the story.
- A set of English texts with no numbered constant is named in `unnumbered` of `blocks.test.ts`.
- A block that is only a story keeps its texts here, for the story and the app, and is named in `storyOnly` of the same test.
- A word of the vocabulary is read from `vocabulary.ts`, not written again.

## Add a text or a language

- A text: the key in the type, beside the component, then its words in every folder, `en` included.
- A language: a folder with the shape of `pt-BR`, its entry in `publishedLocales` (`scripts/ui-package.ts`) and its row in `locales.test.ts`.

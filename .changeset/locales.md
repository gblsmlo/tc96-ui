---
'@tc96/ui': minor
---

One language for the whole app: `LocaleProvider` with `ptBR` from `@tc96/ui/locales/pt-BR`.

- `LocaleProvider`, at the root, gives every primitive and pattern its texts, the vocabulary, the calendar names and the format of dates and numbers. A `labels` or text prop still wins. Without the provider everything stays in English and `en-US`.
- New entries `@tc96/ui/locales/en` and `@tc96/ui/locales/pt-BR`.
- `Collection`, `ActivityFeed` and the calendars no longer take Portuguese from `locale="pt-BR"`: `locale` only formats. Use the provider.
- `ptBRVocabularyLabels` and `ptBRPropertyLabels` are gone: read `ptBR.vocabulary` and `ptBR.patterns.properties`.
- The last argument of `resolveCollectionTexts` and `resolveConnectorState` is a vocabulary, not a locale.
- `FlowCanvasLabels` takes four texts for screen readers: `edgeInstructions`, `stepInstructions`, `stepLockedInstructions` and `stepMoved`.
- What a screen reader hears while dragging, on a number field and on the select-all checkboxes follows the provider too.

See [One language for the app](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#16-one-language-for-the-app).

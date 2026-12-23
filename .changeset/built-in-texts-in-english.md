---
"@tc96/ui": minor
---

**Breaking:** the texts the patterns bring are in English; before, most were in Brazilian Portuguese. `statusLabels`, `propertyLabels` and the other constants of the vocabulary are in English too; the Portuguese ones are in `ptBRVocabularyLabels`. An app in Portuguese passes its texts through `labels`, the text props, `schema` or `definition`. See [Texts in English](https://github.com/gblsmlo/tc96-ui/blob/main/docs/migrate-to-package.md#12-texts-in-english).

Texts that were fixed can now be replaced: `labels` on `Checklist`, `CalendarView` and the filter menu of `DataGrid`, `checkedLabel` and `uncheckedLabel` in the column meta of `DataGrid`, `getResizeLabel` in the column labels of `DataGrid` and `DataTable`, `paginationLabels` on `DataGrid`, `labels` on `AssistantComposer` and `AssistantSuggestions`, `getRecordMoveLabel` and `mobileColumnLabel` on `KanbanView`, `contentLabels` on `RichTextEditor`, `texts.emptyValue` in the schema of `RecordDialogForm`, and `trendLabels` on `MetricWidget`, `BalanceWidget`, `AssetStatWidget`, `MarketShareWidget`, `ShareBar` and `TaskProgressWidget`.

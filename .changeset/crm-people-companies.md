---
"@tc96/ui": minor
---

**Breaking.** The lists of the CRM are one per kind of record:

- `crm-1` is the people only, in a table with their company, job title and LinkedIn. `kind`, `stageId`, `ownerId`, `summary` and `relatedCounts` left the record, `stages` and `owners` left the props, and the board by stage left the block. Its `key` is `crm-people`.
- `crm-2`, the leads, has a table and shows the company, the main contact and the expected close. A lead takes `company` and `closeDate`, and no longer `kind`.
- `crm-4` is new: the companies in a table, with their website, owner, industry and address.

The migration is in section 10 of `docs/migrate-to-package.md`. Installed copies do not change.

The pages `record-single-crm-2` to `record-single-crm-4` show who created the record (`createdBy`), and the page of the company lists its people before its opportunities.

---
'@tc96/ui': minor
---

The collections of the CRM, finance and legal are also in the package, in `@tc96/ui/web/blocks/data`, and two entries are new: `@tc96/ui/web/blocks/dashboards`, with the finance dashboards, and `@tc96/ui/web/blocks/widgets`, with the CRM and finance widgets. `tc96 add` still installs them as source, and now also writes the index of `dashboards` and of `widgets`.

Each block is now a file of its own inside the package, so importing one no longer brings parts of the others of the same entry with Bun's bundler.

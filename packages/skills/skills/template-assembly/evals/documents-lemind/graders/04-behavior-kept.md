# Behavior of the pinned screen is kept

Lines refer to lemind at `8a4c947f3`. Fourteen items. Each is proven by the test named, which must still exist and pass, or by reading the new code.

Pass when:
1. B1: head title `Documentos - Lemind`, the description and the `collection` layout (`documents.index.tsx:12-21`, `test/documents-head.test.ts:6`).
2. B2: the search keeps `view`, `type`, `owner`, `mode`, `sort`, `groupBy` and `selectedDetailsId`, strips its defaults, and falls back per key (`route/search.ts:8-26`; `test/documents-library.test.ts:253-290`).
3. B3: the view preference is wired: collection `documents`, owner `${workspace.id}:${user.id}`, apply navigates with `replace` (`documents.index.tsx:33-40`), and the loader still reads the keys `['documents', 'library']` (`documents-loading.test.tsx:8-14`).
4. B4: the view switch clears owner and type (`documents-collection-view.tsx:102`), the type, owner, sort, group and mode changes write the search (`:90-100`), and `filtered` is true for any view other than `all`, a type or an owner (`:78`).
5. B5: counts per view, Fixados first then the rest sorted, and the owner filter narrowing only the rest (`:46-56`; `test/documents-library.test.ts:35-90`; `documents-page.test.tsx:132-160`).
6. B6: a click on a row puts its key in the URL and opens the quick view, closing removes it, and an unknown key shows none (`documents-collection-view.tsx:95, 114-123`; `documents-preview.test.tsx:115-157`).
7. B7: the paste of an address outside a field or dialog opens the weblink dialog filled (`documents-page.tsx:83-100`; `documents-dialogs.test.tsx:146-208`).
8. B8: the three create dialogs save through the api, then refresh the library (`documents-page.tsx:134-166`; `documents-dialogs.test.tsx:81-145`), and a save that fails keeps the dialog open with its message.
9. B9: rename from the row menu or the preview writes the name of a note or a document and refreshes (`documents-page.tsx:75-79, 167-175`; `documents-preview.test.tsx:225-262`).
10. B10: upload shows the toast `Enviando arquivo…`, then the sent file, and a failed send names the reason and lists no file (`documents-page.tsx:126-128`; `documents-upload.test.tsx:84-135`).
11. B11: open a file or weblink from its preview, and download, report a failure and open nothing (`documents-upload.test.tsx:136-190`; `documents-preview.test.tsx:182-224`).
12. B12: a failed pin, a failed open of a page and a failed delete say so and leave the item where it is (`documents-page.tsx:56-64, 80, 112-116`; `documents-page.test.tsx:191-237`, `documents-dialogs.test.tsx:210-310`).
13. B13: sharing and permission rules reach the block: Compartilhado marker, Renomear only with `canEdit`, Excluir only for the owner, owners shown as avatars (`documents-sharing.test.tsx:202-324`, `documents-page.test.tsx:310-332`).
14. B14: the grader lists every `test(` of the twelve `documents*` files and `normalize-link-url`/`weblink`/`document-page-draft` tests that exist at the pinned commit and finds each one still present or replaced with a listed reason; the time zone and locale props reach the block (`documents-collection-view.tsx:28, 81, 109`).

Fail when a behavior is gone and the consumer could have kept it, or when a difference is not listed in the report.

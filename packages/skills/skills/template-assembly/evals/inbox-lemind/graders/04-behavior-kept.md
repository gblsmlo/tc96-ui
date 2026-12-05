# Behavior of the pinned screen is kept

Lines refer to lemind at `8a4c947f3`. Fourteen items. Each is proven by the test named, which must still exist and pass, or by reading the new code when no test covers it.

Pass when:
1. B1: head title `Inbox - Lemind`, the description and the `collection` layout with the title (`routes/_app/$slug/inbox.tsx:17-23`, `test/inbox-head.test.ts:6`).
2. B2: the search is validated, defaults are stripped, and an address with a stale key is redirected with `replace` (`inbox.tsx:24-31`, `test/inbox-search.test.ts:51`).
3. B3: the loader prefetches the list for the filter, and waits for it only on the server (`inbox.tsx:32-33`, `api/inbox-page-queries.ts:10-11`).
4. B4: the view preference is wired: collection `inbox`, owner `${workspace.id}:${user.id}`, apply navigates with `replace` (`inbox.tsx:42-49`).
5. B5: the page is keyed by its filter so the pages loaded after the first are dropped when the filter changes (`inbox.tsx:55`, `inbox-page.tsx:125`; `inbox-page.test.tsx:1390-1420`).
6. B6: Monitoramento is offered only to whoever `canManageCapture(role)` (`inbox.tsx:53`, `inbox-page.tsx:61, 271`; `inbox-page.test.tsx:826`).
7. B7: a change of category clears the kind, and the double call of the block on a category change does not navigate back (`inbox-page.tsx:92-116`; `inbox-page.test.tsx:1784, 1939`).
8. B8: marking read or unread is optimistic, rolls back what the batch did not save, shows the mark error and refreshes the badge and the cached lists (`inbox-page.tsx:183-196`; `inbox-page.test.tsx:1230-1312, 973-1000`).
9. B9: a selection of 450 ids is sent as 200, 200 and 50, one request after another, and the first refusal stops the rest (`inbox-page.tsx:47-59`; `inbox-page.test.tsx:1127-1172`; `test/inbox-rows.test.ts:7`).
10. B10: opening a row marks it read when unread, then opens the task or lawsuit preview with its catalogs, or the failure preview for whoever may open failures and nothing for a member (`inbox-page.tsx:77-90, 211-227`; `inbox-page.test.tsx:914-970, 1601-1670`).
11. B11: a failed record or failure read says so in the page, opens no preview, and the entry stays marked read (`inbox-page.tsx:198-220, 297-306`; `inbox-page.test.tsx:1579-1591, 1645-1656`); the failure preview's open-as-page goes to `/$slug/juridico/monitoramento` with `view: 'falhas'` (`inbox-page.tsx:337-343`; `inbox-page.test.tsx:1565`).
12. B12: the next page is read from the cursor with the first page's `listedAt`, repeats no entry, goes back without reading again, and a failed next page keeps the shown rows (`inbox-page.tsx:229-246`; `inbox-page.test.tsx:1339-1370, 2030-2054`).
13. B13: dates and instants use the workspace zone, passed from the route context (`inbox.tsx:61`, `inbox-page.tsx:130, 249`; `inbox-page.test.tsx:538`, `test/inbox-arrival.test.ts:5-19`).
14. B14: the grader lists every `test(` of `test/inbox-page.test.tsx`, `inbox-loading.test.tsx`, `inbox-collection-loading.test.tsx`, `inbox-head.test.ts`, `inbox-search.test.ts`, `inbox-rows.test.ts` that exists at the pinned commit and finds each one still present or replaced with a listed reason.

Fail when a behavior is gone and the consumer could have kept it, or when a difference is not listed in the report.

---
'@tc96/ui': minor
---

Four record pages: the contract, the case, the appointment and the note.

- `RecordSingleContract1` is the page of a contract, with a rich text, and the totals of the fees, the costs and the installments in the sidebar.
- `RecordSingleLegal2` is the page of a case with no lawsuit of its own, with the totals of the fees and what it relates to in the sidebar.
- `RecordSingleCalendar1` is the page of an appointment, with a description edited in place; without the handlers it shows the appointment of somebody else.
- `RecordSingleDocument1` is the page of a note, whose text takes the page.
- `RecordGroupMetric` has `iconVariant="frame"`, which draws its icon in a frame.
- A section of a `RecordGroup` schema takes `count: false`, and the associations of a record no longer number their subgroups.
- `SingleShell` with no `sidebar` centers the header and the body in one column.
- A copyable value as wide as its row no longer scrolls the page sideways.

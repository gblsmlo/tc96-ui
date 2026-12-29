# Gallery View

`GalleryView` renders a collection as a responsive grid. The component is controlled: the consumer passes a `CollectionRecords` and a `renderRecord` function, and nothing is fetched, filtered, grouped, sorted or persisted inside the view. Card anatomy and interaction belong to the consumer renderer. A gallery has no selection.

## Renderer contract

Each item is rendered through a memoized wrapper keyed on `{ item, renderRecord }`, matching List. `renderRecord` re-runs only when its identity changes or the item object is replaced; a parent render does not call it again. A renderer that closes over other state must change identity when that state changes or include the state in the item.

## Scale

The view is intended for tens to a few hundred visible records. It uses one column by default, two from `sm` and, from `lg`, the number in `columns`: 3 (the default) or 4 (`gallery-view.tsx`). Virtualization and pagination stay with the consumer.

## Benchmark

Reproduce from the repo root:

```bash
bun run bench:gallery --json baseline.json
bun scripts/bench/gallery.bench.ts --compare scripts/bench/results/gallery.base.json --gate
```

`--gate` exits 1 when a render counter rises or a scenario disappears. Timing never fails the gate.

Cases: 100 and 1000 items in source order. Data is seeded (seed 96). The bench imports only the public entry of `views/gallery` and counts `items`, the number of times the consumer's `renderRecord` runs, plus `commits`.

| Case | Scenario | Items | Commits | Wall median (ms) | Profiler median (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| gallery 100 | mount | 100 | 2 | 3.1 | 2.3 |
| gallery 100 | parent re-render | 0 | 1 | 0.4 | 0.2 |
| gallery 1000 | mount | 1000 | 2 | 7.2 | 5.7 |
| gallery 1000 | parent re-render | 0 | 1 | 1.0 | 0.4 |

Mount takes two commits since the grid sits in a `ScrollArea`: the Base UI scroll area measures its overflow after the first commit and sets state, which commits again without running `renderRecord` (`items` stays at the record count).

Environment: 2026-12-14, Bun 1.5.0, JSDOM 26.1.0 with no layout, React 19.1.1 development build, Apple M4 x10, seed 96, 5 iterations per interaction with 1 warmup and 3 fresh-container mount iterations. The committed baseline is `scripts/bench/results/gallery.base.json`. Render counts gate; times are a report and differences below 10% are noise.

Reading the table: mounting calls `renderRecord` once per item, while a parent re-render with unchanged inputs calls it zero times at either scale.

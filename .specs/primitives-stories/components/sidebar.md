## Id map

| Old id | New id | Change | Row |
| --- | --- | --- | --- |
| (new) | primitives-sidebar-behaviors--trigger-collapses-and-expands | written | 28 |
| (new) | primitives-sidebar-behaviors--toggles-on-ctrl-b | written | 28 |
| (new) | primitives-sidebar-behaviors--toggles-on-command-b | written | 28 |
| (new) | primitives-sidebar-behaviors--saves-open-state-in-cookie | written | 28 |
| (new) | primitives-sidebar-behaviors--stays-open-while-controlled | written | 28 |
| (new) | primitives-sidebar-behaviors--shows-tooltip-when-collapsed-to-icons | written | 28 |
| (new) | primitives-sidebar-behaviors--keeps-tooltip-hidden-while-expanded | written | 28 |
| (new) | primitives-sidebar-behaviors--hides-extras-when-collapsed-to-icons | written | 28 |
| (new) | primitives-sidebar-behaviors--rail-toggles-on-click | written | 28 |
| (new) | primitives-sidebar-behaviors--rail-is-skipped-by-tab | written | 28 |
| (new) | primitives-sidebar-behaviors--shows-item-action-on-keyboard-focus | written | 28 |
| (new) | primitives-sidebar-behaviors--badge-lets-clicks-reach-item | written | 28 |
| (new) | primitives-sidebar-behaviors--disabled-menu-button-is-skipped-by-tab | written | 28 |
| (new) | primitives-sidebar-behaviors--scrolls-long-menu-between-header-and-footer | written | 28 |
| (new) | primitives-sidebar-behaviors--opens-sheet-from-trigger-on-phone | written | 28 |
| (new) | primitives-sidebar-behaviors--moves-focus-into-sheet-on-phone | written | 28 |
| (new) | primitives-sidebar-behaviors--returns-focus-to-trigger-on-phone | written | 28 |
| (new) | primitives-sidebar-behaviors--closes-sheet-on-ctrl-b-on-phone | written | 28 |
| (new) | primitives-sidebar-layouts--panel-on-right | written | 28 |
| (new) | primitives-sidebar-layouts--without-header | written | 28 |
| (new) | primitives-sidebar-layouts--without-footer | written | 28 |
| (new) | primitives-sidebar-layouts--search-in-header | written | 28 |
| (new) | primitives-sidebar-layouts--submenu-under-item | written | 28 |
| (new) | primitives-sidebar-layouts--badge-on-item | written | 28 |
| (new) | primitives-sidebar-layouts--action-on-item | written | 28 |
| (new) | primitives-sidebar-layouts--action-on-group | written | 28 |
| (new) | primitives-sidebar-layouts--separator-between-groups | written | 28 |
| (new) | primitives-sidebar-layouts--rail-on-edge | written | 28 |
| (new) | primitives-sidebar-layouts--groups-at-center | written | 28 |
| (new) | primitives-sidebar-layouts--groups-at-bottom | written | 28 |
| (new) | primitives-sidebar-layouts--groups-at-both-ends | written | 28 |
| (new) | primitives-sidebar-layouts--long-menu | written | 28 |
| (new) | primitives-sidebar-layouts--truncated-label | written | 28 |
| (new) | primitives-sidebar--default | written | 28 |
| (new) | primitives-sidebar-sizes--menu-button-small | written | 28 |
| (new) | primitives-sidebar-sizes--menu-button-large | written | 28 |
| (new) | primitives-sidebar-sizes--sub-button-small | written | 28 |
| (new) | primitives-sidebar-states--collapsed | written | 28 |
| (new) | primitives-sidebar-states--collapsed-to-icons | written | 28 |
| (new) | primitives-sidebar-states--not-collapsible | written | 28 |
| (new) | primitives-sidebar-states--active-menu-button | written | 28 |
| (new) | primitives-sidebar-states--active-sub-button | written | 28 |
| (new) | primitives-sidebar-states--disabled-menu-button | written | 28 |
| (new) | primitives-sidebar-states--loading | written | 28 |
| (new) | primitives-sidebar-states--loading-with-icons | written | 28 |
| (new) | primitives-sidebar-variants--floating | written | 28 |
| (new) | primitives-sidebar-variants--inset | written | 28 |
| (new) | primitives-sidebar-variants--menu-button-outline | written | 28 |

## Result

- Before: no stories.
- After: 48 stories, 18 plays; 48 tests per theme, all passed (96 in both). Flip proof: 18 of 18 proved.
- Format, lint and types clean.

## Not adjusted

- Hover, active and focus-ring looks of the menu buttons, actions and rail: the pseudo-states addon is not installed (#900).
- Escape on the phone sheet (#919): no play depends on it; the phone plays close the sheet with Ctrl+B.
- `SidebarMenuSkeleton` has a random width: the pictures of `Loading` and `LoadingWithIcons` are not stable.
- `useSidebar` outside the provider (throws): no story.
- The offcanvas-collapsed look on the right side and `floating`/`inset` combined with `collapsible="icon"`: two differences each, no story.

## Component suggestions

| Kind (bug, accessibility, API) | file:line | Suggestion |
| --- | --- | --- |
| bug | sidebar.tsx:96-139 | #919: on a phone the first Escape does not close the sheet. |
| accessibility | sidebar.tsx:234-235, 316, 329, 343 | #920: fixed English names ("Sidebar", "Displays the mobile sidebar.", "Toggle Sidebar"). Accept them as props. |
| accessibility | sidebar.tsx:256-288 | Read in the code, not tested: a sidebar collapsed `offcanvas` is only moved off screen, with no `inert` or `visibility: hidden`, so its items stay in the Tab order and the accessibility tree. |
| accessibility | sidebar.tsx:597, 789 | `isActive` sets only `data-active`; set `aria-current="page"` or document that the caller does. |
| accessibility | sidebar.tsx:315, 329 | Trigger and rail have the same accessible name; a screen reader lists two "Toggle Sidebar" buttons. |
| accessibility | sidebar.tsx:693-731 | The skeleton announces no loading state (`aria-busy` or a status). |
| bug | sidebar.tsx:104-117 | A controlled sidebar writes the requested value to the cookie even when the caller keeps `open`, so the cookie can disagree with what is shown. |
| API | sidebar.tsx:217-232 | On a phone `className` and the other `div` props go to the `Sheet` root, which renders no element, so they are dropped. |
| API | sidebar.tsx:96, 177 | Inference: the sheet starts below 800px (`hooks/use-media-query.ts` `md: 800`), while the CSS `md:` classes use Tailwind's 768px, since no `--breakpoint-md` override was found in `packages/*/src`. |

## Not covered by the skill

- The `Sidebar*` parts that read no context meet the three tests of a second component (architecture.md). I treated all of them as parts, in `subcomponents`.
- `SubButtonSmall` needs a submenu the Default does not have, so it differs by the submenu and the size.
- `OpensSheetFromTriggerOnPhone` and `MovesFocusIntoSheetOnPhone` close the sheet after the last `expect` and do not wait for it: a later `expect` would become what the flip proof flips.
- Motion plays repeat the final measure after `waitFor`, because the flip proof cannot prove an `expect` inside `waitFor`.

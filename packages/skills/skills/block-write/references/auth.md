# Case: auth forms

Blocks that draw a sign-in, sign-up, password or one-time-code form: `login-*`, `signup-*`, `reset-password-*`, `forgot-password-*`, `magic-link-*`, `otp-*`. The block owns the fields and their state; the consumer owns the submit, the validation, the messages, the session and the routes.

## Survey (adds to Step 1)

- Pages of the flow: grep the app for `login`, `sign-in`, `signup`, `forgot-password`, `reset-password` routes and page components.
- Logic of the flow: auth actions or client calls, form hooks, validators, message helpers, the session check and the redirect when signed in, the brand or media asset.
- Every view the page shows besides the form: check inbox, refused link, success state, a second sign-in method.

## Wiring rules (add to Step 4)

| Prop | Consumer source |
| --- | --- |
| `onSubmit` | the consumer's auth action, called with the block's values |
| `pending`, `error`, `fieldErrors` | the consumer's state, its messages helper, its validator |
| `*Href`, `renderLink` | its real routes |
| `media`, `logo` | its own asset or component, or left out |
| `providers` | only its real sign-in methods, or left out |

- A feature the consumer does not have (social providers, terms page, magic link, resend) is left out and reported.
- `providers` holds the consumer's real sign-in methods (a social provider, or another method it has, such as a magic link offered from the password form), each named so the block's own wording reads right (`label: 'link por e-mail'` gives "Continuar com link por e-mail"); never bend `providerContinue` or another label to make it carry something else.
- The block owns field state. When the consumer's form hook owns field state too, keep the hook's submit, validation and error mapping and drop its field state; the old form component is no longer mounted.
- Every validator the old form ran (on blur, change or submit) runs in the new submit, and its message reaches the field through `fieldErrors`, with the same text. The browser's own `required` and `type="email"` checks are not a substitute: list each validator call of the old hook and point to the line that still calls it. The block's browser checks run before `onSubmit`, so for an empty or malformed value the browser's message shows instead of the consumer's: list that under behavior changes and prompt gaps.
- The error alert keeps the consumer's title per flow through `labels.errorTitle` (or the block's key for it) when the old page had its own.
- Behavior around the form (session check, redirect when signed in, unverified e-mail, link error alert, toasts) is kept around the block or passed through its props.
- When the block draws the whole page, the views it does not draw need a small frame of the consumer's own that mirrors the block's panes (form column, media pane hidden below `md`).
- A flow that is a view of another page (a magic link inside `/login`) keeps that shape: the page holds the view state and mounts one block per view, and the switch between views is a prop the block documents for it (a real sign-in method in `providers`).
- Typical differences to list before touching tests: a field the block adds (a required confirm password), a heading level, a marker (`data-*`) or an action inside an alert that the block cannot carry, validation that moved from blur to submit.

## Browser checks (add to Step 5)

- At desktop width each page shows the form column and the media pane side by side; at 375 px the media pane is hidden.

## Worked example: the auth media panel

The media panel family is four blocks on one frame, `AuthSplitLayout`, in `blocks/auth/shared/`: `login-6` (sign in), `signup-6` (sign up), `reset-password-6` (new password from a link) and `magic-link-6` (passwordless sign in with a `sent` state). The form column reads title, error alert, form, providers, then the account switch and the optional fine print; `media` fills a rounded pane on the right from `md` up.

## tc96-mono (2026-12-04)

- Survey: aliases `@tc96/ui`, blocks at `packages/ui/src/blocks`; pages in `apps/web/src/features/auth/pages/`, mounted by Astro pages with `client:load`; logic in `@tc96/auth-actions` (`signInWithEmail`, `signUpWithEmail`, `resetPassword`, `requestPasswordReset`), `@tc96/auth-hooks` (`useRedirectSignedIn`), `lib/auth-field-errors.ts`; media `components/auth-media.tsx`; tests `apps/web/test/auth-pages.test.tsx`; gates `bun run --filter <ws> typecheck`, `bun fmt`, `bun test packages/tooling/boundaries`.
- Older copy at `packages/ui/src/blocks/application/auth/` (from an early version, when Auth was a group of Application), plus a local `forgot-password-6` built on its `shared/`.
- Install: `tc96 init` added the `helpers` and `patterns` exports; `tc96 add login-6 signup-6 reset-password-6 magic-link-6` wrote 25 files to `blocks/auth/`; the old folder was removed, `forgot-password-6` moved to `blocks/auth/` unchanged, and the four pages only changed their import path.
- Left out: magic link page (no magic-link action or route), providers (no social sign-in), terms and privacy links (no pages).
- Result: both typechecks, 15 page tests, 66 boundary tests and `bun fmt --check` passed; in the browser every page showed the two panes with `p-6` and no scroll at 1330x820, and hid the media at 375 px.

## Mistakes the prompt used to cause

| Mistake | Cause | Now |
| --- | --- | --- |
| Files moved back to `blocks/application/auth/` by hand | the prompt showed the tc96-ui path, the CLI writes `blocks/auth/` | imports rewritten with the consumer's aliases, category dropped |
| `onSubmit` thought optional | props read through `Readonly<...>` were missed | Mount lists every prop with role and required flag |
| `shared/` parts imported by the page | Parts listed them like mountable parts | Inside the block: never imported |
| `AuthProvider` imported from `login-1` | the reference fixture imports a block that is not installed | type imports from a sibling block point to the item's own barrel |
| tc96-ui scripts run in the consumer | Acceptance listed `ui-registry:check` and others | Acceptance lists the consumer's own checks |

## lemind (2026-12-04)

- Survey: aliases `@lemind/ui/components`, `@lemind/ui/blocks`, `cn` in `@lemind/ui/lib/utils` (so `tc96 init` refuses this layout; the exports were already complete and `tc96 add` ran without it); pages in `apps/web/src/features/auth/pages/`, inside `layouts/auth-layout.astro`, which drew its own two panes; one TanStack form hook per flow; e2e contract in `packages/tooling/e2e` (labels, heading levels, `data-refusal`); oxfmt ignores `packages/ui/src/blocks/**` on purpose.
- Install: one `tc96 add` for the four items wrote 25 files to `blocks/auth/` and added `@tanstack/react-form` as `catalog:`.
- Wiring: the layout got a `bare` mode for the block routes; magic link stays a view of `/login`, switched through `providers` (`link por e-mail`, `senha`) with the block's own "Continuar com" wording; the form hooks became submit hooks that keep every validator through `fieldErrors`; check inbox, reset success and refused link stay the consumer's views in a small frame that mirrors the block's panes; the e-mail verification page shares the sign-in logic through an extracted function.
- Behavior changes the block imposes: a required "Confirmar senha" on sign up and reset, no `data-refusal` marker or action inside the link error alert, browser messages before the consumer's for empty or malformed values, no placeholders. The e2e specs follow the new labels and locate the alert by role plus its exact text.
- Result (third run of the skill): ui, web and e2e typechecks, 70 web tests, `bun fmt --check`, `bun run lint` and `check:env-leak` passed; independent evaluation 17 of 17 applicable checks.

## Mistakes earlier runs made

| Mistake | Rule that prevents it |
| --- | --- |
| `providerContinue` bent to the identity to make `providers` carry view switches | a prop carries only what its description says |
| validators dropped, browser checks trusted | every old validator runs in the new submit, mapped line by line |
| `[data-refusal]` replaced by a bare `getByRole('alert')` | a new locator proves the same thing: role plus exact text |
| e2e left filling one password field | compare field by field and update tests in the same change |
| kept views lost their heading level and links | a kept view changes only its frame |

# @tc96/ui

The tc96 design system as a package: design tokens, a DOM-free core and the web primitives and patterns, built on [Base UI](https://base-ui.com) and Tailwind CSS v4.

```bash
npm install @tc96/ui react react-dom @base-ui/react
```

## Entries

Every import names its platform; there is no root entry.

| Import | What it holds |
| --- | --- |
| `@tc96/ui/tokens` | `tokens` (every preset keyed by name), `presetTokens`, `defaultPresetName` |
| `@tc96/ui/tokens.css` | every preset as CSS variables; the default preset also on `:root` and `.dark` |
| `@tc96/ui/core` | prop contracts, vocabulary and date, number and text helpers; no DOM, no React |
| `@tc96/ui/web` | every web primitive and every pattern, such as `import { Button, CalendarView } from '@tc96/ui/web'`; bundlers keep only what the app imports |
| `@tc96/ui/web/primitives/<name>` | one primitive, such as `button` or `dialog` |
| `@tc96/ui/web/patterns` | every pattern; `@tc96/ui/web/patterns/<name>` imports one, such as `calendar-view` or `chat/conversation` |
| `@tc96/ui/web/blocks/auth` | the Auth blocks: login, sign up, password and one-time code screens, such as `import { Login6 } from '@tc96/ui/web/blocks/auth'`, and `AuthSplitLayout`, the two-pane frame of the `-6` ones |
| `@tc96/ui/web/blocks/ai-agents/chat-init` | the first screen of an app that opens on a chat: `ChatInit1` to `ChatInit6` |
| `@tc96/ui/web/blocks/application/flow` | the flow editors: `Flow1`, an automation workflow, and `Flow2`, an AI agent; they need the stylesheet of `@xyflow/react` |
| `@tc96/ui/web/blocks/data` | the collections of the calendar, CRM, documents, finance, legal and tasks, such as `Tasks1`, with their definitions, parts and types |
| `@tc96/ui/web/blocks/dashboards` | the finance dashboards: `FinanceDashboard1` and `FinanceDashboard2` |
| `@tc96/ui/web/blocks/widgets` | the CRM and finance widgets, such as `CrmWidget8` and `FinanceWidget9` |
| `@tc96/ui/web/blocks/records/<kind>` | the blocks of one record, by kind: `record-dialog`, `record-group`, `record-preview`, `record-properties` or `record-single` |
| `@tc96/ui/web/styles.css` | precompiled CSS for apps without Tailwind, with the default preset |
| `@tc96/ui/web/theme.css` | for apps that run Tailwind v4: theme, variants and the package sources |
| `@tc96/ui/native` | React Native components, a pilot: `Alert`, `AlertDialog`, `Badge`, `Button`, `Card`, `Checkbox`, `Empty`, `Field`, `Input`, `Select`, `Spinner`, `Switch`, `Tabs`, `Text` and `ToggleGroup`, and the patterns `Activity`, `Chat`, `CheckboxCard`, `Checklist`, `Composer`, `List`, `RecordDialog`, `RecordGroup`, `RecordStatusList`, `SearchInput`, `SelectProperty`, `SettingsSection`, `StateSurface`, `StatusBadge` and `Wizard` |
| `@tc96/ui/native/router` | the shell of an Expo Router app: `ShellTheme`, `ShellTabs`, `ShellFloatingTabs`, `ShellStack` and `ShellScreen`; it needs `expo-router` 58 and `react-native-screens` |
| `@tc96/ui/native/theme.css` | the default preset for Uniwind, light and dark, and the package sources |
| `@tc96/ui/native/themes` | `nativeThemes`: every preset with final values, to change the theme at run time |

## Styles

Without Tailwind:

```ts
import '@tc96/ui/web/styles.css'
```

With Tailwind v4, in the app's stylesheet:

```css
@import "tailwindcss";
@import "@tc96/ui/web/theme.css";
@import "@tc96/ui/tokens.css";
```

Pick a preset with `data-theme-preset="<name>"` on any element; `.dark` switches to dark mode.

## React Native

The `native` entry is a pilot and may change in any release. It needs React Native 0.81 or newer and [Uniwind](https://docs.uniwind.dev), and is tested on Expo SDK 58:

```bash
bun add @tc96/ui uniwind tailwindcss @rn-primitives/checkbox
```

In the stylesheet that `cssEntryFile` of `withUniwindConfig` names:

```css
@import "tailwindcss";
@import "uniwind";
@import "@tc96/ui/native/theme.css";
```

```tsx
import { Button, Text } from '@tc96/ui/native'
import { nativeThemes } from '@tc96/ui/native/themes'
import { Uniwind } from 'uniwind'

Uniwind.updateCSSVariables('light', nativeThemes.finple.light)
Uniwind.updateCSSVariables('dark', nativeThemes.finple.dark)
```

`Select` and `AlertDialog` open on the bottom edge of the screen, and `RecordDialog` covers it. Give Uniwind the insets, so they stay clear of the system bar:

```tsx
import { SafeAreaListener } from 'react-native-safe-area-context'

<SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
  <App />
</SafeAreaListener>
```

Colors and radii come from the preset; its fonts do not, since an app loads its own.

## License

MIT

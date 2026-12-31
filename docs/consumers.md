# Consumers

A consumer is the repository that uses tc96 ui. The ui components and the patterns come from the npm package `@tc96/ui`; this page covers what the monorepo needs to receive blocks and themes as source, where each file lands and every block you can install.

- [Requirements](#requirements)
- [The package](#the-package)
- [Layout](#layout)
- [components.json](#componentsjson)
- [Installing elsewhere](#installing-elsewhere)
- [The contract of every piece](#the-contract-of-every-piece)
- [Blocks](#blocks)

To show or edit one record, and to choose between the package and a block for it, see [Record patterns](./RECORDS.md). For the commands and their options, see [CLI](./cli.md). If your repository has ui components or patterns copied by an older `tc96 add`, see [Migrate to the package](./migrate-to-package.md).

## Requirements

- React 19, TypeScript and Tailwind CSS 4
- `@tc96/ui` and its peers `react`, `react-dom` and `@base-ui/react`
- To install blocks: a monorepo with a `components.json` at its root
- Node 22 or newer to run the CLI

## The package

```bash
bun add @tc96/ui
```

Import the ui components and the patterns from the aggregate entry, or from one subpath per item:

```tsx
import { Button, CollectionLayoutOutlet, TextProperty } from '@tc96/ui/web'
import { Button } from '@tc96/ui/web/primitives/button'
import { Collection } from '@tc96/ui/web/patterns/collection'
```

With Tailwind v4, add to the app stylesheet:

```css
@import "tailwindcss";
@import "@tc96/ui/web/theme.css";
@import "@tc96/ui/tokens.css";
```

Without Tailwind, use `import '@tc96/ui/web/styles.css'`. The [`@tc96/ui` README](../packages/ui/README.md) lists every entry. `tc96 add collection` or `tc96 add button` is refused: the CLI installs only blocks and themes.

## Layout

The default is the tc96-mono layout: `@tc96/core` and `@tc96/blocks`, and `@tc96/utils` holds `cn`. Packages resolve through their `exports`, with no `tsconfig` `paths`. `tc96 init` creates `@tc96/core` and `@tc96/blocks` when they are missing and prepares the aliases; `packages/utils` must already exist.

```text
components.json        written by tc96 init
packages/
  core/                @tc96/core
    src/helpers/       React-free functions          @tc96/core/helpers/*
    src/property-tone.ts
    src/composer-query.ts
  blocks/              @tc96/blocks/<category>/<group>/<block>
  utils/               @tc96/utils, exports cn
apps/
  web/                 routes and pages, imports @tc96/ui
```

Blocks import the ui components and patterns from `@tc96/ui/web`, and the helpers and `cn` from the packages above. Imports only go down: blocks → `@tc96/ui` → core → utils.

## components.json

```json
{
  "aliases": {
    "components": "@tc96/ui/web",
    "ui": "@tc96/ui/web",
    "utils": "@tc96/utils",
    "helpers": "@tc96/core/helpers",
    "patterns": "@tc96/ui/web",
    "blocks": "@tc96/blocks"
  }
}
```

`components.json` is the only configuration. `ui`, `components` and `patterns` name the package the blocks import from; `helpers` and `blocks` say where those files are installed. Editing an alias changes where its layer is installed.

## Installing elsewhere

To install helpers or blocks in another package or folder, change its alias. The alias must resolve in one of two ways:

- through the `exports` of the workspace package that owns it: `"./blocks/*": "./src/blocks/*.tsx"`
- through the root `tsconfig` `paths`: `"@acme/ui/blocks/*": ["./packages/blocks/src/*"]`

The `blocks` alias only needs to resolve when you install a block. When `helpers` or `blocks` is missing, the alias replaces the last segment of `ui`.

## The contract of every piece

- **Controlled.** Your app passes prepared data and handles the events. Nothing fetches, filters, sorts, persists or keeps a session.
- **No CSS, tokens or theme.** Only layout classes on top of the `@tc96/ui` components. A theme is a separate install (`tc96 add --theme`).
- **Your app chooses the language.** `LocaleProvider` at the root, with `ptBR` from `@tc96/ui/locales/pt-BR`, gives every primitive and pattern its texts and the format of dates, numbers and money. Without it they are in English and `en-US`. A `locale` prop (a BCP 47 tag) changes the format of one component. See [One language for the app](migrate-to-package.md#16-one-language-for-the-app).
- **Texts in `labels`.** A `labels` or text prop wins over the provider. The texts of a block come by prop: `labels`, or the `schema` or `definition` it takes. In Portuguese they are ready in `@tc96/ui/locales/pt-BR/blocks/<entry>`, the installed blocks included; your app writes only the words of its product. See [The texts of the blocks](migrate-to-package.md#the-texts-of-the-blocks). Links go through `renderLink`.

## Blocks

268 blocks, delivered in two ways.

### From the package

The Auth blocks, the blocks of a record, the Calendar, CRM, Documents, Finance, Legal and Tasks collections, the Finance dashboards, the CRM and Finance widgets, the Chat Init screens and the Flow editors are also in `@tc96/ui`, one import per kind. They are not copied, so there is no file to edit:

```tsx
import { Login6 } from '@tc96/ui/web/blocks/auth'
import { Tasks1 } from '@tc96/ui/web/blocks/data'
import { RecordDialogTasks1 } from '@tc96/ui/web/blocks/records/record-dialog'
```

- **Write one wrapper per use, in the feature.** It lives in `features/<capability>/components`, takes the data of the capability and gives the block its props, its texts (`labels`) and its `schema` or `definition`. A second capability uses that wrapper through the door of the first feature.
- **A page of yours in the frame of the `-6` auth blocks**, such as a refused link or an invitation, mounts `AuthSplitLayout`, from `@tc96/ui/web/blocks/auth`.
- **What the block does not offer** is a prop to ask for here. Until it arrives, compose the patterns of `@tc96/ui/web`; do not copy the block.
- **The names are public API.** A renamed block, prop, label or schema id is a breaking change, with a line in [Migrate to the package](./migrate-to-package.md).
- **Your bundle keeps only what you import.** Split by route, and point an `import()` at a file of yours or at the index of the kind. `blocks/data` holds several screens, so point at a file of yours there. Do not group all of `node_modules` in one `vendor` chunk: it brings to the first screen what was on demand.

### As source

Every block can be installed and then edited. It lands in `blocks/<category>/<group>/<block>`, where the group is its name without the number, and is imported from its own folder:

```bash
npx @tc96/cli add login-1 jobs-1
```

```tsx
import { Login1 } from '@tc96/blocks/auth/login/login-1'
import { Jobs1 } from '@tc96/blocks/application/jobs/jobs-1'
```

### Application (16)

- `approval-1` Approval Flow
- `changelog-1` Version History
- `content-editor-1` Content Editor · `content-editor-2` Wiki Page Editor · `content-editor-3` Contract Review Editor · `content-editor-4` Collaborative Editor · `content-editor-5` AI Writing Assistant Editor
- `customer-conversation-1` Customer Support Inbox · `customer-conversation-2` Customer Support Inbox With Collapsible Panels
- `flow-1` Automation Workflow Editor · `flow-2` AI Agent Tree Builder
- `jobs-1` Recommended Jobs
- `onboarding-1` Account Setup
- `project-start-1` First Project
- `shortcuts-1` Shortcut Launcher
- `team-invite-1` First Teammate Invite

### Auth (22)

- `forgot-password-1` Forgot Password · `forgot-password-2` Minimal Forgot Password · `forgot-password-6` Split Forgot Password
- `login-1` Card Login · `login-2` Minimal Login · `login-3` Login With Aside · `login-4` Magic Link Login · `login-5` Login Method Picker · `login-6` Split Login · `login-7` Login With Footer Links · `login-8` Split Magic Link Login · `login-9` Magic Link Login With Testimonial · `login-10` Login With Testimonial Carousel
- `magic-link-6` Split Magic Link
- `otp-1` One-Time Code
- `reset-password-1` Reset Password · `reset-password-2` Reset Password With Expiry · `reset-password-6` Split Reset Password
- `signup-1` Card Sign Up · `signup-2` Minimal Sign Up · `signup-3` Trial Sign Up · `signup-6` Split Sign Up

### Settings (37)

- `settings-account-1` Profile Settings · `settings-account-2` Billing Plan Settings · `settings-account-3` Invoice Settings · `settings-account-4` Account Access Settings · `settings-account-5` Credit Balance Settings · `settings-account-6` Usage By Period Settings
### Settings (42)

- `settings-agent-1` Agent Identity Settings · `settings-agent-2` Agent Execution Settings · `settings-agent-3` Agent Access Settings · `settings-agent-4` Agent Environment Settings · `settings-agent-5` Agent Argument Settings · `settings-agent-6` Agent Capability Settings · `settings-agent-7` Agent Skill Settings · `settings-agent-8` Agent MCP Server Settings · `settings-agent-9` Agent App Settings
- `settings-account-1` Profile Settings · `settings-account-2` Billing Plan Settings · `settings-account-3` Invoice Settings · `settings-account-4` Account Access Settings
- `settings-catalog-1` Tag Settings · `settings-catalog-2` SLA Settings · `settings-catalog-3` Automation Rule Settings · `settings-catalog-4` Pipeline Stage Settings · `settings-catalog-5` Project Status Settings · `settings-catalog-6` Next Action Settings · `settings-catalog-7` Loss Reason Settings · `settings-catalog-8` Bank Account Settings · `settings-catalog-9` Finance Category Settings · `settings-catalog-10` Cost Center Settings
- `settings-integration-1` Webhook Settings · `settings-integration-2` Connected App Settings · `settings-integration-3` API Key Settings · `settings-integration-4` Connections By Type Settings · `settings-integration-5` Integration Event Settings · `settings-integration-6` Integration Gallery Settings · `settings-integration-7` Connector Catalog Settings · `settings-integration-8` API Integration Settings · `settings-integration-9` Connection Switch Settings
- `settings-module-1` Module Settings
- `settings-notification-channel-1` Notification Channel Settings · `settings-notification-channel-2` Notification Toggle Settings
- `settings-preference-1` Interface Preference Settings · `settings-preference-2` Language Preference Settings · `settings-preference-3` Theme Picker Settings · `settings-preference-4` Money Preference Settings
- `settings-role-permission-1` Role Permission Settings
- `settings-security-1` Privacy Settings · `settings-security-2` Sign-In Security Settings · `settings-security-3` Active Session Settings
- `settings-workspace-1` Workspace Settings · `settings-workspace-2` Member Settings
- `settings-security-1` Privacy Settings
- `settings-workspace-1` Workspace Settings · `settings-workspace-2` Member Settings · `settings-workspace-3` Home And Private Workspace Settings

### Records (54)

Import them by kind, whatever the subject: `import { RecordDialogFinance8, RecordDialogTasks1 } from '@tc96/blocks/records/record-dialog'`. The other kinds are `records/record-group`, `records/record-preview`, `records/record-properties` and `records/record-single`.

- `record-dialog-calendar-1` Calendar Event Dialog
- `record-dialog-campaigns-1` Campaign Dialog · `record-dialog-campaigns-2` Ad Set Dialog · `record-dialog-campaigns-3` Ad Dialog · `record-dialog-campaigns-4` Lead Form Dialog
- `record-dialog-contacts-1` Contact Dialog
- `record-dialog-documents-1` Note Dialog · `record-dialog-documents-2` Page Dialog · `record-dialog-documents-3` Weblink Dialog
- `record-dialog-finance-1` Finance Entry Dialog · `record-dialog-finance-2` Case Expense Dialog · `record-dialog-finance-3` Court Payout Dialog · `record-dialog-finance-4` Client Money Dialog · `record-dialog-finance-5` Payment Dialog · `record-dialog-finance-6` Statement Adjustment Dialog · `record-dialog-finance-7` Account Transfer Dialog · `record-dialog-finance-8` Quick Expense Dialog · `record-dialog-finance-9` House Agreement Dialog
- `record-dialog-leads-1` Lead Dialog
- `record-dialog-legal-1` Legal Matter Dialog
- `record-dialog-tasks-1` Task Dialog With Rows
- `record-group-activity-1` Record Activity
- `record-group-associations-1` Record Associations
- `record-group-contact-1` Record Contact
- `record-group-files-1` Record Files
- `record-group-info-1` Record Info
- `record-group-properties-1` Record Properties
- `record-group-schedule-1` Record Schedule
- `record-preview-1` Stacked Record Preview · `record-preview-2` Tabbed Record Preview · `record-preview-3` Document Preview
- `record-properties-agents-1` Agent Properties
- `record-properties-calendar-1` Calendar Event Properties
- `record-properties-campaigns-1` Campaign Properties
- `record-properties-contacts-1` Contact Properties
- `record-properties-documents-1` Note Properties
- `record-properties-finance-1` Finance Entry Properties
- `record-properties-leads-1` Lead Properties
- `record-properties-legal-1` Legal Case Properties
- `record-properties-projects-1` Project Properties
- `record-properties-tasks-1` Task Properties
- `record-single-agent-1` Agent Page
- `record-single-calendar-1` Appointment Page
- `record-single-campaign-1` Campaign Page
- `record-single-contact-1` Person Page · `record-single-contact-2` Company Page
- `record-single-contract-1` Contract Page
- `record-single-crm-1` CRM Record Page · `record-single-crm-2` Sales Account Page · `record-single-crm-3` Sales Contact Page · `record-single-crm-4` Opportunity Page
- `record-single-document-1` Note Page
- `record-single-finance-1` Finance Entry Page · `record-single-finance-2` Payment Page · `record-single-finance-3` Client Money Page
- `record-single-legal-1` Lawsuit Page · `record-single-legal-2` Case Page
- `record-single-task-1` Task Page

### Dashboards (7)

- `agent-dashboard-1` Agent Analytics Dashboard
- `crm-dashboard-1` CRM Summary Dashboard
- `finance-dashboard-1` Finance Dashboard · `finance-dashboard-2` Personal Finance Report Dashboard
- `fulfillment-dashboard-1` Fulfillment Exceptions Dashboard
- `legal-dashboard-1` Legal Workload Dashboard
- `revenue-dashboard-1` Retail Revenue Dashboard
- `team-dashboard-1` Crew Coverage Dashboard

### Summary (6)

These are also imported from the category: `import { LegalSummary1 } from '@tc96/blocks/summary'`. Each one is a schema, which you may replace, and takes a `value` with one ready value per number.

- `agents-summary-1` Agent Operations Summary
- `crm-summary-1` Sales Summary
- `finance-summary-1` Financial Summary
- `legal-summary-1` Legal Workload Summary
- `projects-summary-1` Project Portfolio Summary
- `tasks-summary-1` Task Workload Summary

### Widgets (53)

- `campaign-widget-1` Campaign Numbers Widget · `campaign-widget-2` Campaign Number Cards
- `crm-widget-1` Recent Activity Widget · `crm-widget-2` Contact Widget · `crm-widget-3` Deals Widget · `crm-widget-4` Pipeline Widget · `crm-widget-5` Contact Deals Widget · `crm-widget-6` Contact Proposal Widget · `crm-widget-7` Contact Profile Widget · `crm-widget-8` Contact Relationship Widget · `crm-widget-9` Opportunity Progress Widget
- `delivery-widget-1` Delivery Widget · `delivery-widget-2` Framed Delivery Widget
- `finance-widget-1` Budget Widget · `finance-widget-2` Cash Flow Widget · `finance-widget-3` Invoice Status Widget · `finance-widget-4` Market Share Widget · `finance-widget-5` Risk Score Widget · `finance-widget-6` Transactions Widget · `finance-widget-7` Market Movers Widget · `finance-widget-9` Balance History Widget · `finance-widget-10` Asset List Widget · `finance-widget-11` Free to Spend Widget · `finance-widget-12` Month Split Widget · `finance-widget-13` Goal Plan Widget · `finance-widget-14` House Settlement Widget · `finance-widget-15` Allowances Widget · `finance-widget-16` Expense Sorting Widget · `finance-widget-17` Purchase Decision Widget · `finance-widget-18` Daily Results Widget · `finance-widget-19` Bill Calendar Widget
- `gamification-widget-1` Achievements Widget · `gamification-widget-2` Level Widget · `gamification-widget-3` Progress Footer · `gamification-widget-4` Progress Strip · `gamification-widget-5` Quests Widget · `gamification-widget-6` Streak Widget
- `kpi-widget-1` Business Metrics Widget
- `productivity-widget-1` Agenda Widget · `productivity-widget-2` Project Widget · `productivity-widget-3` Task Progress Widget · `productivity-widget-4` Upcoming Event Widget · `productivity-widget-5` World Clock Widget · `productivity-widget-6` Upcoming Meetings Widget · `productivity-widget-7` Framed Upcoming Meetings Widget
- `project-widget-1` Project Update Widget · `project-widget-2` Next Milestones Widget
- `revenue-widget-1` Sales Ranking Widget
- `team-widget-1` Profile Widget
- `timesheet-widget-1` Daily Timesheet Widget · `timesheet-widget-2` Weekly Timesheet Widget · `timesheet-widget-3` Task Time Widget · `timesheet-widget-4` App Bar Timer Widget

### Data (37)

- `agents-1` All Agents · `agents-2` My Agents
- `calendar-1` Calendar
- `crm-1` People · `crm-2` Leads · `crm-4` Companies
- `documents-1` Document Library · `documents-2` Document Gallery
- `finance-1` Finance Entries · `finance-2` Receivables · `finance-3` Bank Statement · `finance-4` Payment History · `finance-5` Client Money · `finance-6` Card Installments · `finance-7` Account Balances · `finance-8` Credit Cards · `finance-9` Card Invoice · `finance-10` Monthly Budget · `finance-11` Savings Goals · `finance-12` Investment Holdings · `finance-13` Purchase Wishlist
- `inbox-1` Notification Inbox
- `inventory-1` Product Inventory
- `legal-1` Lawsuits And Cases · `legal-2` Legal Deadlines · `legal-3` Court Publications · `legal-4` Court Monitoring · `legal-5` Legal Contracts · `legal-6` Legal Fees · `legal-7` Legal Clients
- `campaigns-1` Campaign Performance · `campaigns-2` Meta Ads Structure · `campaigns-3` Campaign Leads And Contracts
- `projects` Project Tasks
- `modules-1` Module Tracker
- `revenue-1` Renewals · `revenue-2` Revenue By Region
- `runtimes-1` All Runtimes
- `support-1` Support Tickets · `support-2` Routing Rules
- `tasks-1` Task Table And Board · `tasks-2` Task List And Board
- `team-1` Team Members · `team-2` Team Workload

### AI & Agents (9)

- `agent-teams-1` Agent Teams
- `chat-conversation-1` Copilot Conversation · `chat-conversation-2` Copilot Conversation With Chats
- `chat-init-1` Chat Home · `chat-init-2` Chat Start · `chat-init-3` Chat Start With Actions · `chat-init-4` Chat Start With History · `chat-init-5` Chat Start With Inbox · `chat-init-6` Legal Chat Start With Deadlines

### Marketing (4)

- `blog-section-1` Post Index · `blog-section-2` Cover Stories
- `hero-1` Product Pitch Hero · `hero-2` Integrations Hero

The numbers are those of the current version; `tc96 --help` lists the items of the one you run. Looking for an older name? See [Block names that changed](./migrate-to-package.md#10-block-names-that-changed).

The frame of the app is not a block: build it with the `app-shell` and `navbar` patterns of `@tc96/ui`, as in the `Patterns/App Shell` and `Patterns/Navbar/Compositions` stories.

One number with its trend is not a block: compose `Widget` with `Amount` and `TrendIndicator`, from `@tc96/ui/web/patterns/widgets`, as in the `Patterns/Widget` story, which also shows the states, the header and the menu of the surface.

### Blocks that need one more step

**Flow editors** (`flow-1` and `flow-2`) bring `@xyflow/react`. Import its stylesheet once in your global CSS, or the canvas does not place nodes and edges:

```css
@import '@xyflow/react/dist/base.css';
```

**Auth pages** are whole pages: mount one on the route.

```tsx
import { Login1 } from '@tc96/blocks/auth/login/login-1'
```

You pass `pending`, `error` and `fieldErrors` and receive `onSubmit(values)` after the native constraints pass. They never fetch, keep a session or import an auth provider; a link only appears when you pass its `href`.

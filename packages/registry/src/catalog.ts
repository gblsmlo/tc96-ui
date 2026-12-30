/** The categories of the catalog: the folder and the word the sidebar shows. */
export const blockCategories = {
  application: 'Application',
  auth: 'Auth',
  settings: 'Settings',
  records: 'Records',
  dashboards: 'Dashboards',
  summary: 'Summary',
  widgets: 'Widgets',
  data: 'Data',
  'ai-agents': 'AI & Agents',
  marketing: 'Marketing',
} as const
export type BlockCategory = keyof typeof blockCategories

/** The business subjects that gather blocks of several categories. */
export const blockDomains = [
  'agents',
  'calendar',
  'crm',
  'documents',
  'finance',
  'gamification',
  'inventory',
  'legal',
  'marketing',
  'productivity',
  'projects',
  'revenue',
  'support',
  'tasks',
  'team',
] as const
export type BlockDomain = (typeof blockDomains)[number]

export interface BlockEntry {
  category: BlockCategory
  /** Unique in the catalog: the use case in a few words. */
  title: string
  /** What the block shows and what sets it apart in its group. */
  description: string
  domain?: BlockDomain
}

export const blockCatalog = {
  'approval-1': {
    category: 'application',
    title: 'Approval Flow',
    description:
      'A row of approval steps with owner and status, and approve and reject on the current one.',
  },
  'changelog-1': {
    category: 'application',
    title: 'Version History',
    description:
      'One row per release, with its date and a badge per kind of change.',
  },
  'content-editor-1': {
    category: 'application',
    title: 'Content Editor',
    description:
      'A plain document page with a fixed toolbar, counts, shortcuts and a view-only mode.',
    domain: 'documents',
  },
  'content-editor-2': {
    category: 'application',
    title: 'Wiki Page Editor',
    description:
      'A page with a slash menu, mentions, tables, a heading outline and page settings.',
    domain: 'documents',
  },
  'content-editor-3': {
    category: 'application',
    title: 'Contract Review Editor',
    description:
      'Tracks changes as suggestions, with a panel to accept, reject and export them.',
    domain: 'legal',
  },
  'content-editor-4': {
    category: 'application',
    title: 'Collaborative Editor',
    description:
      'A shared page with presence, remote carets, comment threads and an offline queue.',
    domain: 'documents',
  },
  'content-editor-5': {
    category: 'application',
    title: 'AI Writing Assistant Editor',
    description:
      'A page with an assistant card that runs tasks and proposes edits as suggestions.',
    domain: 'documents',
  },
  'customer-conversation-1': {
    category: 'application',
    title: 'Customer Support Inbox',
    description:
      'Conversations with customers from every channel in views, the open one with replies and private notes, and the contact in a fixed panel of tabs.',
    domain: 'support',
  },
  'customer-conversation-2': {
    category: 'application',
    title: 'Customer Support Inbox With Collapsible Panels',
    description:
      'The support inbox with panels that collapse: the conversations to a floating dock of avatars and the contact details to a rail of icons, so the open conversation takes the space.',
    domain: 'support',
  },
  'flow-1': {
    category: 'application',
    title: 'Automation Workflow Editor',
    description:
      'A horizontal canvas with a step library, a minimap, the step inspector and an assistant.',
  },
  'flow-2': {
    category: 'application',
    title: 'AI Agent Tree Builder',
    description:
      'A vertical tree of steps, added from a picker beside the place each one will go.',
  },
  'jobs-1': {
    category: 'application',
    title: 'Recommended Jobs',
    description:
      'A grid of jobs with company, salary range, a save toggle and an apply button.',
  },
  'onboarding-1': {
    category: 'application',
    title: 'Account Setup',
    description:
      'The steps that set up a new account, with skip, back and continue, ending in a success state.',
  },
  'project-start-1': {
    category: 'application',
    title: 'First Project',
    description:
      'Starts the first project from scratch, from an import or from a list of templates.',
    domain: 'projects',
  },
  'shortcuts-1': {
    category: 'application',
    title: 'Shortcut Launcher',
    description: 'A grid of shortcut tiles, each a link or a button.',
  },
  'team-invite-1': {
    category: 'application',
    title: 'First Teammate Invite',
    description:
      'Asks the user to invite the first teammate, by invite or by a copied link.',
    domain: 'team',
  },
  'forgot-password-1': {
    category: 'auth',
    title: 'Forgot Password',
    description:
      'Asks for the e-mail, then confirms with a resend countdown and a link back to sign in.',
  },
  'forgot-password-2': {
    category: 'auth',
    title: 'Minimal Forgot Password',
    description:
      'Asks for the e-mail, then confirms, with no logo, resend or link back.',
  },
  'forgot-password-6': {
    category: 'auth',
    title: 'Split Forgot Password',
    description:
      'The e-mail form in one pane and an image in the other, with a resend countdown.',
  },
  'login-1': {
    category: 'auth',
    title: 'Card Login',
    description:
      'E-mail and password in a centered card, with providers, remember me and links.',
  },
  'login-2': {
    category: 'auth',
    title: 'Minimal Login',
    description: 'Only e-mail, password and the submit button.',
  },
  'login-3': {
    category: 'auth',
    title: 'Login With Aside',
    description: 'The card login beside a free aside, such as a testimonial.',
  },
  'login-4': {
    category: 'auth',
    title: 'Magic Link Login',
    description:
      'Asks for the e-mail in a card, sends a magic link and confirms it.',
  },
  'login-5': {
    category: 'auth',
    title: 'Login Method Picker',
    description:
      'Starts at a list of methods (passkey, SSO, e-mail) and moves to the password form.',
  },
  'login-6': {
    category: 'auth',
    title: 'Split Login',
    description:
      'The form with providers in one pane and an image in a rounded panel in the other.',
  },
  'login-7': {
    category: 'auth',
    title: 'Login With Footer Links',
    description:
      'A centered card with the providers below the form and a row of links under the page.',
  },
  'login-8': {
    category: 'auth',
    title: 'Split Magic Link Login',
    description:
      'The magic link form with stacked providers in one pane and an image in the other.',
  },
  'login-9': {
    category: 'auth',
    title: 'Magic Link Login With Testimonial',
    description:
      'The magic link form beside a testimonial with a rating and a strip of brands.',
  },
  'login-10': {
    category: 'auth',
    title: 'Login With Testimonial Carousel',
    description: 'The password form beside a carousel of testimonials.',
  },
  'magic-link-6': {
    category: 'auth',
    title: 'Split Magic Link',
    description:
      'Asks for the e-mail in one pane beside an image, then confirms with a resend countdown.',
  },
  'otp-1': {
    category: 'auth',
    title: 'One-Time Code',
    description: 'One input per digit, with an optional resend countdown.',
  },
  'reset-password-1': {
    category: 'auth',
    title: 'Reset Password',
    description:
      'A new password with live feedback and its confirmation, in a centered card.',
  },
  'reset-password-2': {
    category: 'auth',
    title: 'Reset Password With Expiry',
    description:
      'The reset form with the time left on the link and an expired state that offers a new one.',
  },
  'reset-password-6': {
    category: 'auth',
    title: 'Split Reset Password',
    description: 'The new password form in one pane and an image in the other.',
  },
  'signup-1': {
    category: 'auth',
    title: 'Card Sign Up',
    description:
      'Name, e-mail and password with live feedback in a card, with providers and a terms notice.',
  },
  'signup-2': {
    category: 'auth',
    title: 'Minimal Sign Up',
    description:
      'Only name, e-mail, password, confirmation and the submit button.',
  },
  'signup-3': {
    category: 'auth',
    title: 'Trial Sign Up',
    description:
      'The form in a card beside a pitch with a badge, a heading and a strip of brands.',
  },
  'signup-6': {
    category: 'auth',
    title: 'Split Sign Up',
    description:
      'The form with providers in one pane and an image in the other.',
  },
  'settings-account-1': {
    category: 'settings',
    title: 'Profile Settings',
    description: 'The avatar upload and the editable fields of the profile.',
  },
  'settings-account-2': {
    category: 'settings',
    title: 'Billing Plan Settings',
    description: 'The current plan with a usage meter per limit.',
  },
  'settings-account-3': {
    category: 'settings',
    title: 'Invoice Settings',
    description:
      'A table of the invoices of the subscription, with status and download.',
  },
  'settings-account-4': {
    category: 'settings',
    title: 'Account Access Settings',
    description:
      'The e-mail, the open sessions and the account actions, such as deleting it.',
  },
  'settings-account-5': {
    category: 'settings',
    title: 'Credit Balance Settings',
    description:
      'The credit balance, auto-reload and the credit grants; unlike `settings-account-2`, it is about prepaid money, not the plan.',
  },
  'settings-account-6': {
    category: 'settings',
    title: 'Usage By Period Settings',
    description:
      'The cost of a billing period, by day and by product; unlike `settings-account-2`, it shows cost over time, not limits.',
  },
  'settings-agent-1': {
    category: 'settings',
    title: 'Agent Identity Settings',
    description:
      'The avatar upload, name and description of an AI agent, and its conversation starters in order, each with a menu.',
    domain: 'agents',
  },
  'settings-agent-2': {
    category: 'settings',
    title: 'Agent Execution Settings',
    description:
      'The runtime and the model of an AI agent in selects, and how many tasks it runs at the same time.',
    domain: 'agents',
  },
  'settings-agent-3': {
    category: 'settings',
    title: 'Agent Access Settings',
    description:
      'The visibility of an AI agent, and the people and teams that use it, each with a role.',
    domain: 'agents',
  },
  'settings-agent-4': {
    category: 'settings',
    title: 'Agent Environment Settings',
    description:
      'A table of the environment variables of an AI agent, with secrets masked until revealed and a copy button.',
    domain: 'agents',
  },
  'settings-agent-5': {
    category: 'settings',
    title: 'Agent Argument Settings',
    description:
      'The arguments an AI agent starts with, in order, and the resulting command, read-only.',
    domain: 'agents',
  },
  'settings-agent-6': {
    category: 'settings',
    title: 'Agent Capability Settings',
    description:
      'What an AI agent can do by itself, such as search the web or run code, each with a switch and an approval mode.',
    domain: 'agents',
  },
  'settings-agent-7': {
    category: 'settings',
    title: 'Agent Skill Settings',
    description:
      'The skills of an AI agent with their source and version, each with a switch and a menu to update or remove it.',
    domain: 'agents',
  },
  'settings-agent-8': {
    category: 'settings',
    title: 'Agent MCP Server Settings',
    description:
      'The MCP servers of one AI agent with their transport, connection status and number of tools, each with a switch.',
    domain: 'agents',
  },
  'settings-agent-9': {
    category: 'settings',
    title: 'Agent App Settings',
    description:
      'The connected apps of the workspace that an AI agent may use, each with a permission level and a switch.',
    domain: 'agents',
  },
  'settings-catalog-1': {
    category: 'settings',
    title: 'Tag Settings',
    description: 'Tags with their subtags and how many records use each one.',
  },
  'settings-catalog-2': {
    category: 'settings',
    title: 'SLA Settings',
    description: 'One switch that turns the SLAs on or off.',
  },
  'settings-catalog-3': {
    category: 'settings',
    title: 'Automation Rule Settings',
    description: 'Rules written as a "when, then" pair, each with a menu.',
  },
  'settings-catalog-4': {
    category: 'settings',
    title: 'Pipeline Stage Settings',
    description:
      'Stages of the funnel by phase, with lead counts and a dialog to create one.',
    domain: 'crm',
  },
  'settings-catalog-5': {
    category: 'settings',
    title: 'Project Status Settings',
    description:
      'Statuses in collapsible groups, with how many projects use each one.',
    domain: 'projects',
  },
  'settings-catalog-6': {
    category: 'settings',
    title: 'Next Action Settings',
    description:
      'The actions each open stage requires, and whether they block a stage change.',
    domain: 'crm',
  },
  'settings-catalog-7': {
    category: 'settings',
    title: 'Loss Reason Settings',
    description:
      'Active and archived reasons for a lost lead, and whether a reason is required.',
    domain: 'crm',
  },
  'settings-catalog-8': {
    category: 'settings',
    title: 'Bank Account Settings',
    description:
      'Bank and cash accounts with opening balance and a default, active and archived.',
    domain: 'finance',
  },
  'settings-catalog-9': {
    category: 'settings',
    title: 'Finance Category Settings',
    description:
      'Income and expense categories with their subcategories, active and archived.',
    domain: 'finance',
  },
  'settings-catalog-10': {
    category: 'settings',
    title: 'Cost Center Settings',
    description:
      'Cost centers with how many entries use each one, active and archived.',
    domain: 'finance',
  },
  'settings-integration-1': {
    category: 'settings',
    title: 'Webhook Settings',
    description:
      'Endpoints with their last delivery, a switch and a badge on the failing ones.',
  },
  'settings-integration-2': {
    category: 'settings',
    title: 'Connected App Settings',
    description:
      'One row per app with a status and a connect, reconnect or disconnect button.',
  },
  'settings-integration-3': {
    category: 'settings',
    title: 'API Key Settings',
    description:
      'A table of keys with a masked token, a copy button and a switch.',
  },
  'settings-integration-4': {
    category: 'settings',
    title: 'Connections By Type Settings',
    description: 'Apps grouped by type, each with a status and a menu.',
  },
  'settings-integration-5': {
    category: 'settings',
    title: 'Integration Event Settings',
    description: 'One switch per event channel under each connected app.',
  },
  'settings-integration-6': {
    category: 'settings',
    title: 'Integration Gallery Settings',
    description:
      'One card per tool, with connect and, once connected, a pause switch.',
  },
  'settings-integration-7': {
    category: 'settings',
    title: 'Connector Catalog Settings',
    description:
      'Connectors with their availability and an action, plus a button to build one.',
  },
  'settings-integration-8': {
    category: 'settings',
    title: 'API Integration Settings',
    description:
      'A table with the key, daily calls and switch of each integration, and a switch that pauses all.',
  },
  'settings-integration-9': {
    category: 'settings',
    title: 'Connection Switch Settings',
    description:
      'Apps grouped by type, each with a switch that connects it, and a badge only on a review or an error.',
  },
  'settings-module-1': {
    category: 'settings',
    title: 'Module Settings',
    description:
      'The modules a person can add to the app, each with an add button, and an optional browse button.',
  },
  'settings-notification-channel-1': {
    category: 'settings',
    title: 'Notification Channel Settings',
    description:
      'One tab per category, each a table of events by channel with checkboxes.',
  },
  'settings-notification-channel-2': {
    category: 'settings',
    title: 'Notification Toggle Settings',
    description:
      'One collapsible group per category, each event a row with a toggle for every channel.',
  },
  'settings-preference-1': {
    category: 'settings',
    title: 'Interface Preference Settings',
    description: 'Theme, font size, display names and underlined links.',
  },
  'settings-preference-2': {
    category: 'settings',
    title: 'Language Preference Settings',
    description: 'Language, font size and the e-mail summary.',
  },
  'settings-preference-3': {
    category: 'settings',
    title: 'Theme Picker Settings',
    description: 'The light or dark mode and a grouped select of color themes.',
  },
  'settings-preference-4': {
    category: 'settings',
    title: 'Money Preference Settings',
    description:
      'The currency, the day the month starts, the first day of the week and how an amount and a date are written, each with a sample.',
    domain: 'finance',
  },
  'settings-role-permission-1': {
    category: 'settings',
    title: 'Role Permission Settings',
    description: 'One switch per capability of the role chosen in the header.',
  },
  'settings-security-1': {
    category: 'settings',
    title: 'Privacy Settings',
    description:
      'Privacy controls in rows, each with a switch or an action button.',
  },
  'settings-security-2': {
    category: 'settings',
    title: 'Sign-In Security Settings',
    description:
      'The password, two-factor methods, recovery codes and passkeys of an account; unlike `settings-security-1`, its rows are sign-in methods, not privacy controls.',
  },
  'settings-security-3': {
    category: 'settings',
    title: 'Active Session Settings',
    description:
      'The devices signed in now, each with a revoke button; unlike `settings-security-2`, it lists sessions, not ways to sign in.',
  },
  'settings-workspace-1': {
    category: 'settings',
    title: 'Workspace Settings',
    description:
      'The logo, name, URL and time zone, and the section that deletes the workspace.',
  },
  'settings-workspace-2': {
    category: 'settings',
    title: 'Member Settings',
    description:
      'Members with their role, pending invitations and the seats in use.',
    domain: 'team',
  },
  'settings-workspace-3': {
    category: 'settings',
    title: 'Home And Private Workspace Settings',
    description:
      'The workspaces of an organization: the home a family shares and the private one of each person, with who takes part, the day the month starts and how the home splits its expenses.',
    domain: 'finance',
  },
  'record-dialog-calendar-1': {
    category: 'records',
    title: 'Calendar Event Dialog',
    description: 'Creates an event, with one labeled row per property.',
    domain: 'calendar',
  },
  'record-dialog-campaigns-1': {
    category: 'records',
    title: 'Campaign Dialog',
    description:
      'Creates a campaign in three steps: identification, period and budget, and destination.',
    domain: 'marketing',
  },
  'record-dialog-campaigns-2': {
    category: 'records',
    title: 'Ad Set Dialog',
    description:
      'Creates an ad set of a campaign, with its own period and an optional budget.',
    domain: 'marketing',
  },
  'record-dialog-campaigns-3': {
    category: 'records',
    title: 'Ad Dialog',
    description:
      'Creates an ad inside an ad set, with its status and the address it opens.',
    domain: 'marketing',
  },
  'record-dialog-campaigns-4': {
    category: 'records',
    title: 'Lead Form Dialog',
    description:
      'Adds a lead form to a campaign: an own form, one on another site or the native one of the platform.',
    domain: 'marketing',
  },
  'record-dialog-contacts-1': {
    category: 'records',
    title: 'Contact Dialog',
    description:
      'Creates a contact, with pickers that accept new items and optional properties.',
    domain: 'crm',
  },
  'record-dialog-documents-1': {
    category: 'records',
    title: 'Note Dialog',
    description:
      'Creates or edits a note, with a rich text body and the properties under it.',
    domain: 'documents',
  },
  'record-dialog-documents-2': {
    category: 'records',
    title: 'Page Dialog',
    description:
      'Creates or edits a document page: title and rich text body, with no properties.',
    domain: 'documents',
  },
  'record-dialog-documents-3': {
    category: 'records',
    title: 'Weblink Dialog',
    description: 'Saves a link, with its name, address and a preview.',
    domain: 'documents',
  },
  'record-dialog-finance-1': {
    category: 'records',
    title: 'Finance Entry Dialog',
    description: 'Creates or edits an income or expense entry.',
    domain: 'finance',
  },
  'record-dialog-finance-2': {
    category: 'records',
    title: 'Case Expense Dialog',
    description: 'Creates or edits an expense of one legal case.',
    domain: 'finance',
  },
  'record-dialog-finance-3': {
    category: 'records',
    title: 'Court Payout Dialog',
    description:
      'Registers a court payout received on a lawsuit and confirms its division.',
    domain: 'finance',
  },
  'record-dialog-finance-4': {
    category: 'records',
    title: 'Client Money Dialog',
    description:
      'Creates or edits money received from a client or transferred to one.',
    domain: 'finance',
  },
  'record-dialog-finance-5': {
    category: 'records',
    title: 'Payment Dialog',
    description: 'Creates or edits a payment, in two steps.',
    domain: 'finance',
  },
  'record-dialog-finance-6': {
    category: 'records',
    title: 'Statement Adjustment Dialog',
    description: 'Creates or edits an adjustment of a bank statement.',
    domain: 'finance',
  },
  'record-dialog-finance-7': {
    category: 'records',
    title: 'Account Transfer Dialog',
    description:
      'Creates or edits a transfer between two accounts, with the amount as the title.',
    domain: 'finance',
  },
  'record-dialog-finance-8': {
    category: 'records',
    title: 'Quick Expense Dialog',
    description:
      'Notes an expense with an amount, a category and whose it is, and shows what is still free after it.',
    domain: 'finance',
  },
  'record-dialog-finance-9': {
    category: 'records',
    title: 'House Agreement Dialog',
    description:
      'Sets how a house splits its expenses, equally, by income or by hand, with what each person pays of every hundred.',
    domain: 'finance',
  },
  'record-dialog-leads-1': {
    category: 'records',
    title: 'Lead Dialog',
    description:
      'Creates a lead with stage, source, next action and owner, and can create another.',
    domain: 'crm',
  },
  'record-dialog-legal-1': {
    category: 'records',
    title: 'Legal Matter Dialog',
    description:
      'Creates or edits a lawsuit or a case, by hand, by its number or by a bar number import.',
    domain: 'legal',
  },
  'record-dialog-tasks-1': {
    category: 'records',
    title: 'Task Dialog With Rows',
    description: 'Creates a task, with one labeled row per property.',
    domain: 'tasks',
  },
  'record-group-activity-1': {
    category: 'records',
    title: 'Record Activity',
    description:
      'The comments, changes and emails of a record in one group, with answers in the thread, filters and a comment field.',
  },
  'record-group-associations-1': {
    category: 'records',
    title: 'Record Associations',
    description:
      'What a record relates to in one group: its contacts, tasks and appointments, a subgroup per kind, to open and to add to.',
  },
  'record-group-contact-1': {
    category: 'records',
    title: 'Record Contact',
    description:
      'The contact of a record in one group: the person, the role, and the email and phone to reach them.',
  },
  'record-group-files-1': {
    category: 'records',
    title: 'Record Files',
    description:
      'The documents of a record in one group, with the icon of each type and its date, to open and to add to.',
  },
  'record-group-info-1': {
    category: 'records',
    title: 'Record Info',
    description:
      'The ID of a record, when it was created and changed and who created it, in one read-only group.',
  },
  'record-group-properties-1': {
    category: 'records',
    title: 'Record Properties',
    description:
      'The properties of a record in one group, a label and a value per row, to read and edit in place.',
  },
  'record-group-schedule-1': {
    category: 'records',
    title: 'Record Schedule',
    description:
      'The schedule of a record in one group: start, due date, repeat and reminders, to read and edit in place.',
  },
  'record-preview-1': {
    category: 'records',
    title: 'Stacked Record Preview',
    description:
      'The quick view of a record in a side sheet, with its groups in one column.',
  },
  'record-preview-2': {
    category: 'records',
    title: 'Tabbed Record Preview',
    description:
      'The quick view of a record in a side sheet, with its groups split into tabs.',
  },
  'record-preview-3': {
    category: 'records',
    title: 'Document Preview',
    description:
      'The quick view of a document in a side sheet, opening with its cover.',
    domain: 'documents',
  },
  'record-properties-agents-1': {
    category: 'records',
    title: 'Agent Properties',
    description:
      'The grid of properties at the top of an AI agent: state, owner, team and creation date.',
    domain: 'agents',
  },
  'record-properties-calendar-1': {
    category: 'records',
    title: 'Calendar Event Properties',
    description:
      'The grid of properties at the top of an event: type, format, date, people and place.',
    domain: 'calendar',
  },
  'record-properties-campaigns-1': {
    category: 'records',
    title: 'Campaign Properties',
    description:
      'The grid of properties at the top of a campaign: status, platform, objective and dates.',
    domain: 'marketing',
  },
  'record-properties-contacts-1': {
    category: 'records',
    title: 'Contact Properties',
    description:
      'The grid of properties at the top of a contact: phone, email, company, tax ID and tags.',
    domain: 'crm',
  },
  'record-properties-documents-1': {
    category: 'records',
    title: 'Note Properties',
    description:
      'The grid of properties at the top of a note: author, tags and dates.',
    domain: 'documents',
  },
  'record-properties-finance-1': {
    category: 'records',
    title: 'Finance Entry Properties',
    description:
      'The grid of properties at the top of a finance entry: type, status, amount, due date, account and category.',
    domain: 'finance',
  },
  'record-properties-leads-1': {
    category: 'records',
    title: 'Lead Properties',
    description:
      'The grid of properties at the top of a lead: stage, owner, phone, amount, source and tags.',
    domain: 'crm',
  },
  'record-properties-legal-1': {
    category: 'records',
    title: 'Legal Case Properties',
    description:
      'The grid of properties at the top of a legal case: parties, phase, owner, contract and tags.',
    domain: 'legal',
  },
  'record-properties-projects-1': {
    category: 'records',
    title: 'Project Properties',
    description:
      'The grid of properties at the top of a project: status, priority, people, due date and tags.',
    domain: 'projects',
  },
  'record-properties-tasks-1': {
    category: 'records',
    title: 'Task Properties',
    description:
      'The grid of properties at the top of a task: status, priority, owner and due date.',
    domain: 'tasks',
  },
  'record-single-agents-1': {
    category: 'records',
    title: 'Agent Page',
    description:
      'The page of one AI agent: what it does, the starters that begin a conversation and its recent runs, with how it executes and its skills, MCP servers and apps in the sidebar.',
    domain: 'agents',
  },
  'record-single-calendar-1': {
    category: 'records',
    title: 'Appointment Page',
    description:
      'The page of one appointment: when and where it is, who takes part and what it is about, with the documents in the sidebar. The same page shows the appointment of somebody else, with nothing to change.',
    domain: 'calendar',
  },
  'record-single-campaigns-1': {
    category: 'records',
    title: 'Campaign Page',
    description:
      'The page of one campaign: its structure (ad sets with their ads, and lead forms) and activity, with a card of its numbers, the budget and the destination in the sidebar.',
    domain: 'marketing',
  },
  'record-single-contacts-1': {
    category: 'records',
    title: 'Person Page',
    description:
      'The page of one person: a rich text about them and the activity, with a profile card, the address, campaigns and documents in the sidebar.',
    domain: 'crm',
  },
  'record-single-contacts-2': {
    category: 'records',
    title: 'Company Page',
    description:
      'The page of one company: a rich text about it, its leads and activity, with a profile card, its associations, the address and documents in the sidebar.',
    domain: 'crm',
  },
  'record-single-contract-1': {
    category: 'records',
    title: 'Contract Page',
    description:
      'The page of one contract: what was agreed, a rich text about it and what waits for the user, with the totals of the fees, the costs, the installments and what it relates to in the sidebar.',
    domain: 'legal',
  },
  'record-single-crm-1': {
    category: 'records',
    title: 'CRM Record Page',
    description:
      'The page of one CRM record, such as a lead or a deal: what waits for an answer and its activity, with documents, associations and origin in the sidebar.',
    domain: 'crm',
  },
  'record-single-crm-2': {
    category: 'records',
    title: 'Sales Account Page',
    description:
      'The page of a company you sell to: the state of the account, its opportunities and its people, with what comes next and the activity. For the page of a client, with its leads and contracts, use the company page of the contacts.',
    domain: 'crm',
  },
  'record-single-crm-3': {
    category: 'records',
    title: 'Sales Contact Page',
    description:
      'The page of a person you sell to: how to reach them, their job and company, and the opportunities they are the main contact of. For notes and campaigns of a person, use the person page of the contacts.',
    domain: 'crm',
  },
  'record-single-crm-4': {
    category: 'records',
    title: 'Opportunity Page',
    description:
      'The page of one opportunity: stage, amount, expected close and, when lost, the reason, with the main contact and the company at hand and a warning when there is no next step.',
    domain: 'crm',
  },
  'record-single-document-1': {
    category: 'records',
    title: 'Note Page',
    description:
      'The page of one note: its text takes the page, under who wrote it and who reads it, with the activity closed at the end and no sidebar.',
    domain: 'documents',
  },
  'record-single-finance-1': {
    category: 'records',
    title: 'Finance Entry Page',
    description:
      'The page of one entry, an income, an expense or a transfer: its state, amount, due date and account, with the installments, the charge, the contract and the discount when the entry has them.',
    domain: 'finance',
  },
  'record-single-finance-2': {
    category: 'records',
    title: 'Payment Page',
    description:
      'The page of one payment: whether it went through, the data of the transaction, the refund when there is one and the events of the payment provider in the activity.',
    domain: 'finance',
  },
  'record-single-finance-3': {
    category: 'records',
    title: 'Client Money Page',
    description:
      'The page of the money held for one client: the movements in and out, the cases it belongs to and where to pay the client.',
    domain: 'finance',
  },
  'record-single-legal-1': {
    category: 'records',
    title: 'Lawsuit Page',
    description:
      'The page of one lawsuit: what waits for a decision and one activity for the court and the team, with a page to read each publication.',
    domain: 'legal',
  },
  'record-single-legal-2': {
    category: 'records',
    title: 'Case Page',
    description:
      'The page of one case with no lawsuit of its own: its phase and what it is about, with the totals of the fees, the lead, the lawsuits and the contract it relates to in the sidebar.',
    domain: 'legal',
  },
  'record-single-tasks-1': {
    category: 'records',
    title: 'Task Page',
    description:
      'The page of one task on a single screen: properties, sub-tasks and activity with comments, with documents in the sidebar.',
    domain: 'tasks',
  },
  'agent-dashboard-1': {
    category: 'dashboards',
    title: 'Agent Analytics Dashboard',
    description:
      'KPIs of the runs of every AI agent, runs per day by status, cost per model and a sortable table of agents.',
    domain: 'agents',
  },
  'agents-summary-1': {
    category: 'summary',
    title: 'Agent Operations Summary',
    description:
      'Four numbers in a row: the requests waiting for a person, the runs of today, the success rate with the days below the target and the cost of the month against the budget.',
    domain: 'agents',
  },
  'crm-dashboard-1': {
    category: 'dashboards',
    title: 'CRM Summary Dashboard',
    description:
      'Summary metrics, the pipeline funnel, the loss reasons and a table of stages.',
    domain: 'crm',
  },
  'crm-summary-1': {
    category: 'summary',
    title: 'Sales Summary',
    description:
      'Four numbers in a row: the leads waiting for a first contact, the follow-ups of the next days, the open pipeline with the stalled deals and what was won in the month against the goal.',
    domain: 'crm',
  },
  'finance-dashboard-1': {
    category: 'dashboards',
    title: 'Finance Dashboard',
    description:
      'Balance, cash flow by month, income and expense by category, receivables and client money.',
    domain: 'finance',
  },
  'finance-dashboard-2': {
    category: 'dashboards',
    title: 'Personal Finance Report Dashboard',
    description:
      'Income, expenses and what was saved in a period, the months side by side, the expenses by category against the period before and the largest expenses.',
    domain: 'finance',
  },
  'finance-summary-1': {
    category: 'summary',
    title: 'Financial Summary',
    description:
      'Four numbers in a row: the cash balance with its trend, what is to receive with the overdue part, the bills of the next days and the result of the month.',
    domain: 'finance',
  },
  'fulfillment-dashboard-1': {
    category: 'dashboards',
    title: 'Fulfillment Exceptions Dashboard',
    description:
      'KPIs, warehouse capacity, exception reasons and a filterable table of exceptions.',
  },
  'legal-dashboard-1': {
    category: 'dashboards',
    title: 'Legal Workload Dashboard',
    description:
      'The queue by bucket, the due days and lists of appointments, deadlines and publications.',
    domain: 'legal',
  },
  'legal-summary-1': {
    category: 'summary',
    title: 'Legal Workload Summary',
    description:
      'Four numbers in a row: the deadlines of the next business days, the publications to handle by waiting time, the hearings of the week and the active cases without a next action.',
    domain: 'legal',
  },
  'projects-summary-1': {
    category: 'summary',
    title: 'Project Portfolio Summary',
    description:
      'Four numbers in a row: the active projects by health, the milestones of the month with the next one, the hours logged against the plan and the cost with the projects over budget.',
    domain: 'projects',
  },
  'tasks-summary-1': {
    category: 'summary',
    title: 'Task Workload Summary',
    description:
      'Four numbers in a row: the tasks due in the next days, the blocked ones, the open ones without an owner and what the team completed in the week.',
    domain: 'tasks',
  },
  'revenue-dashboard-1': {
    category: 'dashboards',
    title: 'Retail Revenue Dashboard',
    description:
      'KPIs with sparklines, sales against plan, channel mix and a sortable table of orders.',
    domain: 'revenue',
  },
  'team-dashboard-1': {
    category: 'dashboards',
    title: 'Crew Coverage Dashboard',
    description:
      'KPIs, a supply forecast, a queue of actions and a crew table with coverage progress.',
    domain: 'team',
  },
  'campaign-widget-1': {
    category: 'widgets',
    title: 'Campaign Numbers Widget',
    description:
      'A card with what one campaign brought and what it cost: leads, signed contracts and conversion, over the amount spent and the cost of each lead and contract.',
    domain: 'marketing',
  },
  'campaign-widget-2': {
    category: 'widgets',
    title: 'Campaign Number Cards',
    description:
      'A card with what one campaign brought and what it cost as six tiles, one with an icon per number and two per row.',
    domain: 'marketing',
  },
  'crm-widget-1': {
    category: 'widgets',
    title: 'Recent Activity Widget',
    description: 'A card with a feed of recent activity.',
    domain: 'crm',
  },
  'crm-widget-2': {
    category: 'widgets',
    title: 'Contact Widget',
    description:
      'A card with one contact, buttons for each channel and the recent entries.',
    domain: 'crm',
  },
  'crm-widget-3': {
    category: 'widgets',
    title: 'Deals Widget',
    description: 'A card with a list of sales deals.',
    domain: 'crm',
  },
  'crm-widget-4': {
    category: 'widgets',
    title: 'Pipeline Widget',
    description: 'A card with the total of the funnel and one bar per stage.',
    domain: 'crm',
  },
  'crm-widget-5': {
    category: 'widgets',
    domain: 'crm',
    title: 'Contact Deals Widget',
    description:
      'A card with one contact, a strip of figures and the deals with their amounts.',
  },
  'crm-widget-6': {
    category: 'widgets',
    domain: 'crm',
    title: 'Contact Proposal Widget',
    description:
      'A card with one contact, a strip of figures, the deals with their amounts and a button to send a proposal.',
  },
  'crm-widget-7': {
    category: 'widgets',
    domain: 'crm',
    title: 'Contact Profile Widget',
    description:
      'A card with one contact centered as a profile, an actions menu, a strip of figures, the deals with their amounts and a button to send a proposal.',
  },
  'crm-widget-8': {
    category: 'widgets',
    domain: 'crm',
    title: 'Contact Relationship Widget',
    description:
      'A card for the page of a contact, without repeating who the contact is: the interactions by period and kind in a chart with a filter, a strip of figures, the deals with their amounts and a button to send a proposal.',
  },
  'crm-widget-9': {
    category: 'widgets',
    domain: 'crm',
    title: 'Opportunity Progress Widget',
    description:
      'A card with where one opportunity is in the pipeline: the current stage, a bar with one segment per stage, a strip of figures and a button that moves it to the next stage or wins it.',
  },
  'delivery-widget-1': {
    category: 'widgets',
    title: 'Delivery Widget',
    description:
      'One delivery with address, duration, tracking, optional notes and an actions menu.',
  },
  'delivery-widget-2': {
    category: 'widgets',
    title: 'Framed Delivery Widget',
    description:
      'One delivery with address, duration, tracking, optional notes and an actions menu, with the title on a frame around the card.',
  },
  'finance-widget-1': {
    category: 'widgets',
    title: 'Budget Widget',
    description:
      'A card with what is left of the budget and one meter per category.',
    domain: 'finance',
  },
  'finance-widget-2': {
    category: 'widgets',
    title: 'Cash Flow Widget',
    description:
      'A card with the net result over a bar chart of income and expenses by period.',
    domain: 'finance',
  },
  'finance-widget-3': {
    category: 'widgets',
    title: 'Invoice Status Widget',
    description: 'A card with the open invoice total split by status.',
    domain: 'finance',
  },
  'finance-widget-4': {
    category: 'widgets',
    title: 'Market Share Widget',
    description:
      'A card with one bar split by segment and room for a list below it.',
    domain: 'finance',
  },
  'finance-widget-5': {
    category: 'widgets',
    title: 'Risk Score Widget',
    description: 'A card with a striped scale that shows where a score falls.',
    domain: 'finance',
  },
  'finance-widget-6': {
    category: 'widgets',
    title: 'Transactions Widget',
    description:
      'A card with a list of transactions that collapses past a number of rows.',
    domain: 'finance',
  },
  'finance-widget-7': {
    category: 'widgets',
    domain: 'finance',
    title: 'Market Movers Widget',
    description:
      'A table of assets with status, price and change, filtered by status.',
  },
  'finance-widget-9': {
    category: 'widgets',
    title: 'Balance History Widget',
    description:
      'A card with the current balance, its change and an area chart of its history.',
    domain: 'finance',
  },
  'finance-widget-10': {
    category: 'widgets',
    title: 'Asset List Widget',
    description:
      'A card with a list of assets, each with its value and a badge with its change.',
    domain: 'finance',
  },
  'finance-widget-11': {
    category: 'widgets',
    title: 'Free to Spend Widget',
    description:
      'A card with what is free to spend, what that gives in a day and the one bill that asks for an action.',
    domain: 'finance',
  },
  'finance-widget-12': {
    category: 'widgets',
    title: 'Month Split Widget',
    description:
      'A card with the total of a month as one stack, each row as tall as its part.',
    domain: 'finance',
  },
  'finance-widget-13': {
    category: 'widgets',
    title: 'Goal Plan Widget',
    description:
      'A card where a slider sets when a goal ends and the amount of a month follows.',
    domain: 'finance',
  },
  'finance-widget-14': {
    category: 'widgets',
    title: 'House Settlement Widget',
    description:
      'A card with who pays whom to even out a house, over what each person paid against their part.',
    domain: 'finance',
  },
  'finance-widget-15': {
    category: 'widgets',
    title: 'Allowances Widget',
    description:
      'A card with one column per person, as full as the allowance left, and a request to answer.',
    domain: 'finance',
  },
  'finance-widget-16': {
    category: 'widgets',
    title: 'Expense Sorting Widget',
    description:
      'A card that asks about one expense at a time, its category and whether it is shared.',
    domain: 'finance',
  },
  'finance-widget-17': {
    category: 'widgets',
    title: 'Purchase Decision Widget',
    description:
      'A card with one wish: its price against the free money, the months of saving that pay for it, what it delays in the goals, the votes of the house and the buttons that decide.',
    domain: 'finance',
  },
  'finance-widget-18': {
    category: 'widgets',
    title: 'Daily Results Widget',
    description:
      'A card with a month as a grid of days, each marked as positive or negative with its amount, and arrows to change the month.',
    domain: 'finance',
  },
  'finance-widget-19': {
    category: 'widgets',
    title: 'Bill Calendar Widget',
    description:
      'A card with the bills of a month on the days they are paid, tied by color to a legend of categories; hovering a day opens its bills.',
    domain: 'finance',
  },
  'gamification-widget-1': {
    category: 'widgets',
    title: 'Achievements Widget',
    description:
      'A card with a grid of achievements and how many are unlocked.',
    domain: 'gamification',
  },
  'gamification-widget-2': {
    category: 'widgets',
    title: 'Level Widget',
    description:
      'A card with the current level, a progress ring and the XP left for the next one.',
    domain: 'gamification',
  },
  'gamification-widget-3': {
    category: 'widgets',
    title: 'Progress Footer',
    description: 'A footer strip with a score ring and metric pills.',
    domain: 'gamification',
  },
  'gamification-widget-4': {
    category: 'widgets',
    title: 'Progress Strip',
    description: 'A compact bar with level, XP, streak and achievements.',
    domain: 'gamification',
  },
  'gamification-widget-5': {
    category: 'widgets',
    title: 'Quests Widget',
    description: 'A card with the quests, the pending ones first.',
    domain: 'gamification',
  },
  'gamification-widget-6': {
    category: 'widgets',
    title: 'Streak Widget',
    description: 'A card with the streak count and the days of the week.',
    domain: 'gamification',
  },
  'kpi-widget-1': {
    category: 'widgets',
    title: 'Business Metrics Widget',
    description: 'One row per business metric, with its value and trend.',
  },
  'productivity-widget-1': {
    category: 'widgets',
    title: 'Agenda Widget',
    description: 'A card with a calendar and the events of the selected day.',
    domain: 'productivity',
  },
  'productivity-widget-2': {
    category: 'widgets',
    title: 'Project Widget',
    description:
      'A card with one project: summary, subtasks, progress, people and tags.',
    domain: 'productivity',
  },
  'productivity-widget-3': {
    category: 'widgets',
    title: 'Task Progress Widget',
    description:
      'A card with a bar chart of task progress, its trend and the totals.',
    domain: 'productivity',
  },
  'productivity-widget-4': {
    category: 'widgets',
    title: 'Upcoming Event Widget',
    description:
      'A card with the timeline of an event and a button to join its meeting.',
    domain: 'productivity',
  },
  'productivity-widget-5': {
    category: 'widgets',
    title: 'World Clock Widget',
    description: 'A card with the current time in several time zones.',
    domain: 'productivity',
  },
  'productivity-widget-6': {
    category: 'widgets',
    domain: 'productivity',
    title: 'Upcoming Meetings Widget',
    description:
      'One card per meeting, with description, people, tag, a join button and an actions menu.',
  },
  'productivity-widget-7': {
    category: 'widgets',
    domain: 'productivity',
    title: 'Framed Upcoming Meetings Widget',
    description:
      'The upcoming meetings with the title of each on a frame around its card.',
  },
  'project-widget-1': {
    category: 'widgets',
    title: 'Project Update Widget',
    description:
      'A card with the last written update of a project: health, the decision it needs and a notice when the tasks disagree.',
    domain: 'projects',
  },
  'project-widget-2': {
    category: 'widgets',
    title: 'Next Milestones Widget',
    description:
      'A card with the next dates of a project and, on a blocked one, what is missing, who can clear it and for how long it waits.',
    domain: 'projects',
  },
  'revenue-widget-1': {
    category: 'widgets',
    domain: 'revenue',
    title: 'Sales Ranking Widget',
    description:
      'The sellers in order, with a range select, each with its amount and share of the total.',
  },
  'team-widget-1': {
    category: 'widgets',
    domain: 'team',
    title: 'Profile Widget',
    description:
      'A card with one person: role, availability, up to three stats and the message and follow buttons.',
  },
  'timesheet-widget-1': {
    category: 'widgets',
    domain: 'productivity',
    title: 'Daily Timesheet Widget',
    description:
      'A card to log hours through the day, with a timer or a typed duration, one bar per day of the week and the entries of the selected day.',
  },
  'timesheet-widget-2': {
    category: 'widgets',
    domain: 'productivity',
    title: 'Weekly Timesheet Widget',
    description:
      'The whole week as a grid, one row per activity and one column per day, to fill or review the hours at once and send them.',
  },
  'timesheet-widget-3': {
    category: 'widgets',
    domain: 'productivity',
    title: 'Task Time Widget',
    description:
      'A small card for the page of a task, with the time it took against the estimate, a timer and the days with time.',
  },
  'timesheet-widget-4': {
    category: 'widgets',
    domain: 'productivity',
    title: 'App Bar Timer Widget',
    description:
      'One short line for the bar of an app, with the task, the running time and the button that stops or resumes it.',
  },
  'agents-1': {
    category: 'data',
    title: 'All Agents',
    description:
      'Every AI agent of the workspace as a table for who administers them, with status, runtime, model, owner and success rate, and actions to pause or archive the selection.',
    domain: 'agents',
  },
  'agents-2': {
    category: 'data',
    title: 'My Agents',
    description:
      'The AI agents of one person as a gallery, those they created and those shared with them, each with a pin and a button that starts a conversation.',
    domain: 'agents',
  },
  'calendar-1': {
    category: 'data',
    title: 'Calendar',
    description:
      'Appointments, tasks and deadlines as a calendar, a list or a table.',
    domain: 'calendar',
  },
  'crm-1': {
    category: 'data',
    title: 'People',
    description:
      'The people of the CRM as a table, with their company, job title and how to reach them.',
    domain: 'crm',
  },
  'crm-2': {
    category: 'data',
    title: 'Leads',
    description:
      'The leads as a board by stage, owner or source, as a table or as a list, with the company, the amount and the expected close.',
    domain: 'crm',
  },
  'crm-4': {
    category: 'data',
    title: 'Companies',
    description:
      'The companies of the CRM as a table, with their website, owner, industry and address.',
    domain: 'crm',
  },
  'documents-1': {
    category: 'data',
    title: 'Document Library',
    description:
      'Notes, pages, links and files as a table or a gallery, with actions on the selection.',
    domain: 'documents',
  },
  'documents-2': {
    category: 'data',
    title: 'Document Gallery',
    description:
      'Notes, pages, links and files only as a gallery, with a menu on each card.',
    domain: 'documents',
  },
  'finance-1': {
    category: 'data',
    title: 'Finance Entries',
    description:
      'Income and expense entries in a table, with views for what to receive and to pay.',
    domain: 'finance',
  },
  'finance-2': {
    category: 'data',
    title: 'Receivables',
    description:
      'The installments to collect, with the charge sent for each one.',
    domain: 'finance',
  },
  'finance-3': {
    category: 'data',
    title: 'Bank Statement',
    description:
      'The lines of a bank statement, with their category and matching entry.',
    domain: 'finance',
  },
  'finance-4': {
    category: 'data',
    title: 'Payment History',
    description: 'Payments received, refunded or flagged.',
    domain: 'finance',
  },
  'finance-5': {
    category: 'data',
    title: 'Client Money',
    description: 'The balance held for each client.',
    domain: 'finance',
  },
  'finance-6': {
    category: 'data',
    title: 'Card Installments',
    description:
      'The purchases in installments and what they still owe, under the load of the next months, which also tries a new purchase.',
    domain: 'finance',
  },
  'finance-7': {
    category: 'data',
    title: 'Account Balances',
    description:
      'The accounts grouped by type, each with the balance now and the one expected at the end of the month, a subtotal per type and the total.',
    domain: 'finance',
  },
  'finance-8': {
    category: 'data',
    title: 'Credit Cards',
    description:
      'The credit cards, each with the limit in use and the one left, the open invoice and its closing and due days.',
    domain: 'finance',
  },
  'finance-9': {
    category: 'data',
    title: 'Card Invoice',
    description:
      'The purchases of one invoice of a card, under the invoices of the card by month with the total and the state of each, and the payment of the chosen one.',
    domain: 'finance',
  },
  'finance-10': {
    category: 'data',
    title: 'Monthly Budget',
    description:
      'The categories of a month with what was planned, spent and left, the planned amount edited in place and saved together.',
    domain: 'finance',
  },
  'finance-11': {
    category: 'data',
    title: 'Savings Goals',
    description:
      'The goals with what is saved, what is left, the date and the amount a month that reaches it on time.',
    domain: 'finance',
  },
  'finance-12': {
    category: 'data',
    title: 'Investment Holdings',
    description:
      'The assets of a portfolio grouped by class, with quantity, average price, value now, return and share of the total.',
    domain: 'finance',
  },
  'finance-13': {
    category: 'data',
    title: 'Purchase Wishlist',
    description:
      'The things a person or a house wants to buy by stage of the decision, with the price, who wants it, the votes and when the free money pays for it.',
    domain: 'finance',
  },
  'inbox-1': {
    category: 'data',
    title: 'Notification Inbox',
    description:
      'The notifications of a member by category, read or unread, loaded by cursor.',
  },
  'inventory-1': {
    category: 'data',
    title: 'Product Inventory',
    description:
      'Products in a table with price and stock edited in place and saved together.',
    domain: 'inventory',
  },
  'legal-1': {
    category: 'data',
    title: 'Lawsuits And Cases',
    description:
      'The matters of an office as a table or a board by phase, type or owner.',
    domain: 'legal',
  },
  'legal-2': {
    category: 'data',
    title: 'Legal Deadlines',
    description:
      'Deadlines with the fatal date, the internal date and the days left.',
    domain: 'legal',
  },
  'legal-3': {
    category: 'data',
    title: 'Court Publications',
    description: 'The publications of the courts, linked or not to a lawsuit.',
    domain: 'legal',
  },
  'legal-4': {
    category: 'data',
    title: 'Court Monitoring',
    description: 'The monitoring of each lawsuit, by status or owner.',
    domain: 'legal',
  },
  'legal-5': {
    category: 'data',
    title: 'Legal Contracts',
    description:
      'The contracts of an office as a table or a board by status or owner.',
    domain: 'legal',
  },
  'legal-6': {
    category: 'data',
    title: 'Legal Fees',
    description:
      'The fee agreements of an office as a table or a board by status or owner.',
    domain: 'legal',
  },
  'legal-7': {
    category: 'data',
    title: 'Legal Clients',
    description:
      'The clients of an office, with contact, active cases and contracts.',
    domain: 'legal',
  },
  'campaigns-1': {
    category: 'data',
    title: 'Campaign Performance',
    description:
      'Meta, Google and TikTok campaigns in a table with objective, spend against budget, results and return.',
    domain: 'marketing',
  },
  'campaigns-2': {
    category: 'data',
    title: 'Meta Ads Structure',
    description:
      'The campaigns of a Meta ad account with their ad sets and ads, each level with its own settings and metrics.',
    domain: 'marketing',
  },
  'campaigns-3': {
    category: 'data',
    title: 'Campaign Leads And Contracts',
    description:
      'The campaigns of a business on any platform, with status, period, budget and the leads and signed contracts each one brought.',
    domain: 'marketing',
  },
  projects: {
    category: 'data',
    title: 'Project Tasks',
    description:
      'The tasks of the projects, as a delivery queue or as the board of the team.',
    domain: 'projects',
  },
  'modules-1': {
    category: 'data',
    title: 'Module Tracker',
    description:
      'The modules of a product in a table, with progress, owner, delivery window and favorites.',
    domain: 'projects',
  },
  'revenue-1': {
    category: 'data',
    title: 'Renewals',
    description:
      'The contracts to renew, with their stage, owner and saved views.',
    domain: 'revenue',
  },
  'revenue-2': {
    category: 'data',
    title: 'Revenue By Region',
    description: 'Accounts grouped by region, with a subtotal per group.',
    domain: 'revenue',
  },
  'runtimes-1': {
    category: 'data',
    title: 'All Runtimes',
    description:
      'The machines and sandboxes where agents execute, in a table with status, bound agents, running tasks against the limit and last heartbeat.',
    domain: 'agents',
  },
  'support-1': {
    category: 'data',
    title: 'Support Tickets',
    description: 'The queue of tickets, to assign and to change status.',
    domain: 'support',
  },
  'support-2': {
    category: 'data',
    title: 'Routing Rules',
    description: 'The rules that route a ticket, in the order they run.',
    domain: 'support',
  },
  'tasks-1': {
    category: 'data',
    title: 'Task Table And Board',
    description:
      'Tasks with their sub-tasks as a table or a board, and a toggle to complete each one.',
    domain: 'tasks',
  },
  'tasks-2': {
    category: 'data',
    title: 'Task List And Board',
    description:
      'Tasks with their sub-tasks as a list or a board, and a toggle to complete each one.',
    domain: 'tasks',
  },
  'team-1': {
    category: 'data',
    title: 'Team Members',
    description:
      'The members with role, team and priority, and a switch for the paused ones.',
    domain: 'team',
  },
  'team-2': {
    category: 'data',
    title: 'Team Workload',
    description:
      'The people of a team by load: this week against their capacity, the next weeks, time off and tasks with no estimate.',
    domain: 'team',
  },
  'agent-teams-1': {
    category: 'ai-agents',
    title: 'Agent Teams',
    description:
      'The teams of AI agents as cards: what each team does, its lead, the other agents with their role and the active runs.',
    domain: 'agents',
  },
  'chat-conversation-1': {
    category: 'ai-agents',
    title: 'Copilot Conversation',
    description:
      'A conversation with sources and the steps each agent ran, and a composer with context and model.',
  },
  'chat-conversation-2': {
    category: 'ai-agents',
    title: 'Copilot Conversation With Chats',
    description:
      'A page with a conversation and a side panel of the others, pinned or grouped by date, folder or status.',
  },
  'chat-init-1': {
    category: 'ai-agents',
    title: 'Chat Home',
    description:
      'The first page of a chat app: a composer that starts a conversation, and the recent ones to resume.',
  },
  'chat-init-2': {
    category: 'ai-agents',
    title: 'Chat Start',
    description:
      'The first screen of a chat with nothing but the question: a title and the composer.',
  },
  'chat-init-3': {
    category: 'ai-agents',
    title: 'Chat Start With Actions',
    description:
      'The first screen of a chat that also starts the work of the platform: actions such as noting an expense, under the composer.',
  },
  'chat-init-4': {
    category: 'ai-agents',
    title: 'Chat Start With History',
    description:
      'The first screen of a chat people come back to: actions under the composer, then the history with the day and a menu per conversation.',
  },
  'chat-init-5': {
    category: 'ai-agents',
    title: 'Chat Start With Inbox',
    description:
      'The first screen of a chat that is also an inbox: approvals, mentions, tasks and conversations under the composer, each with its status, and a filter.',
  },
  'chat-init-6': {
    category: 'ai-agents',
    title: 'Legal Chat Start With Deadlines',
    description:
      'The first screen of the chat of a law firm, with one line at the top for the deadlines that expire today, to see them or add them to the chat.',
    domain: 'legal',
  },
  'blog-section-1': {
    category: 'marketing',
    title: 'Post Index',
    description:
      'A grid of posts with cover, date, reading time, excerpt and author.',
  },
  'blog-section-2': {
    category: 'marketing',
    title: 'Cover Stories',
    description:
      'A row of posts drawn as square covers with the title over them.',
  },
  'hero-1': {
    category: 'marketing',
    title: 'Product Pitch Hero',
    description:
      'Opens a landing page with the pitch beside a picture of the product.',
  },
  'hero-2': {
    category: 'marketing',
    title: 'Integrations Hero',
    description:
      'Opens a landing page with what the product connects to, as tiles on a grid.',
  },
} as const satisfies Record<string, BlockEntry>
export type BlockName = keyof typeof blockCatalog

export const blockNames = Object.keys(blockCatalog) as BlockName[]

export function blockEntry(name: BlockName): BlockEntry {
  return blockCatalog[name]
}

/** The name without its number. */
export function blockGroup(name: string) {
  return name.replace(/-\d+$/, '')
}

/** Every folder is <category>/<group>/<block>, but the one of `projects`, which leaves with #845. */
export function blockFolder(name: BlockName) {
  const { category } = blockEntry(name)
  const group = blockGroup(name)
  return group === name ? `${category}/${name}` : `${category}/${group}/${name}`
}

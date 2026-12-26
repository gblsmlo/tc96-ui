import type { ThemeColors, ThemePreset } from '../schema/theme'

type Tone = {
  accent: string
  background: string
  border: string
  card: string
  chart: readonly [string, string, string, string, string]
  foreground: string
  input: string
  muted: string
  mutedForeground: string
  popover: string
  primary: string
  primaryForeground: string
  ring: string
  secondary: string
  shadow: string
  sidebar: string
  sidebarAccent: string
  sidebarForeground: string
  switchTrack: string
}

const lightColors = (tone: Tone): ThemeColors => ({
  primary: {
    primary: tone.primary,
    'primary-foreground': tone.primaryForeground,
  },
  secondary: {
    secondary: tone.secondary,
    'secondary-foreground': tone.foreground,
  },
  accent: { accent: tone.accent, 'accent-foreground': tone.foreground },
  base: {
    background: tone.background,
    foreground: tone.foreground,
    'shadow-color': tone.shadow,
  },
  card: {
    card: tone.card,
    'card-foreground': tone.foreground,
    'card-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
  },
  popover: {
    popover: tone.popover,
    'popover-foreground': tone.foreground,
    'popover-shadow':
      '0 2px 4px -1px color-mix(in oklab, var(--shadow-color) 6%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 16%, transparent)',
  },
  muted: { muted: tone.muted, 'muted-foreground': tone.mutedForeground },
  destructive: {
    destructive: '#c5301d',
    'destructive-foreground': '#a62817',
  },
  'border-input': {
    border: tone.border,
    input: tone.input,
    ring: tone.ring,
    'input-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
  },
  chart: {
    'chart-1': tone.chart[0],
    'chart-2': tone.chart[1],
    'chart-3': tone.chart[2],
    'chart-4': tone.chart[3],
    'chart-5': tone.chart[4],
    'chart-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
  },
  sidebar: {
    sidebar: tone.sidebar,
    'sidebar-foreground': tone.sidebarForeground,
    'sidebar-primary': tone.primary,
    'sidebar-primary-foreground': tone.primaryForeground,
    'sidebar-accent': tone.sidebarAccent,
    'sidebar-accent-foreground': tone.foreground,
    'sidebar-border': tone.border,
    'sidebar-ring': tone.ring,
    'sidebar-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 6%, transparent), 0 2px 6px -1px color-mix(in oklab, var(--shadow-color) 8%, transparent)',
  },
  status: {
    info: '#2f7fd6',
    'info-foreground': '#1f5aa6',
    success: '#1c9a6c',
    'success-foreground': '#0b6849',
    warning: '#dd8f0c',
    'warning-foreground': '#8a4f00',
    purple: '#7c6ee0',
    'purple-foreground': '#5a4bb0',
    teal: '#12919e',
    'teal-foreground': '#0b6670',
  },
  component: { 'switch-track': tone.switchTrack, code: tone.card },
})

const darkColors = (tone: Tone): ThemeColors => ({
  primary: {
    primary: tone.primary,
    'primary-foreground': tone.primaryForeground,
  },
  secondary: {
    secondary: tone.secondary,
    'secondary-foreground': tone.foreground,
  },
  accent: { accent: tone.accent, 'accent-foreground': tone.foreground },
  base: {
    background: tone.background,
    foreground: tone.foreground,
    'shadow-color': tone.shadow,
  },
  card: {
    card: tone.card,
    'card-foreground': tone.foreground,
    'card-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
  },
  popover: {
    popover: tone.popover,
    'popover-foreground': tone.foreground,
    'popover-shadow':
      '0 2px 6px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 40%, transparent)',
  },
  muted: { muted: tone.muted, 'muted-foreground': tone.mutedForeground },
  destructive: {
    destructive: '#c93a26',
    'destructive-foreground': '#ff9482',
  },
  'border-input': {
    border: tone.border,
    input: tone.input,
    ring: tone.ring,
    'input-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
  },
  chart: {
    'chart-1': tone.chart[0],
    'chart-2': tone.chart[1],
    'chart-3': tone.chart[2],
    'chart-4': tone.chart[3],
    'chart-5': tone.chart[4],
    'chart-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
  },
  sidebar: {
    sidebar: tone.sidebar,
    'sidebar-foreground': tone.sidebarForeground,
    'sidebar-primary': tone.primary,
    'sidebar-primary-foreground': tone.primaryForeground,
    'sidebar-accent': tone.sidebarAccent,
    'sidebar-accent-foreground': tone.foreground,
    'sidebar-border': tone.border,
    'sidebar-ring': tone.ring,
    'sidebar-shadow':
      '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 40%, transparent), 0 4px 12px -2px color-mix(in oklab, var(--shadow-color) 40%, transparent)',
  },
  status: {
    info: '#4b95e8',
    'info-foreground': '#8fbdf5',
    success: '#35ad83',
    'success-foreground': '#63d2a5',
    warning: '#e5a53a',
    'warning-foreground': '#f0bb62',
    purple: '#8f83ea',
    'purple-foreground': '#b7adf7',
    teal: '#2ba8b5',
    'teal-foreground': '#6fcbd6',
  },
  component: { 'switch-track': tone.switchTrack, code: tone.card },
})

const finplePreset = (name: string, title: string, light: Tone, dark: Tone) =>
  ({
    name,
    title,
    source: 'tc96',
    fonts: ['Figtree'],
    typography: {
      'font-sans':
        'Figtree, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      'font-mono':
        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      'font-heading': 'var(--font-sans)',
    },
    other: {
      radius: '0.75rem',
    },
    light: lightColors(light),
    dark: darkColors(dark),
  }) satisfies ThemePreset

export const finple = finplePreset(
  'finple',
  'Finple',
  {
    accent: '#eceef8',
    background: '#f5f6fa',
    border: '#e1e4ef',
    card: '#ffffff',
    chart: ['#3a45b5', '#d070aa', '#8a3a76', '#2f8fd0', '#b8528f'],
    foreground: '#171a2b',
    input: '#d5d9e8',
    muted: '#eff0f7',
    mutedForeground: '#5a5f74',
    popover: '#ffffff',
    primary: '#3a45b5',
    primaryForeground: '#ffffff',
    ring: '#5a65cf',
    secondary: '#e9ebf6',
    shadow: '#121524',
    sidebar: '#eef0f6',
    sidebarAccent: '#e1e4f0',
    sidebarForeground: '#444754',
    switchTrack: '#7c808d',
  },
  {
    accent: '#272a3f',
    background: '#10121c',
    border: '#282c3e',
    card: '#181b28',
    chart: ['#7580ea', '#d27fb0', '#a34c8c', '#3f97d6', '#c25f9a'],
    foreground: '#e9ebf6',
    input: '#343950',
    muted: '#1f2232',
    mutedForeground: '#a3a8bd',
    popover: '#1e212e',
    primary: '#a9b2ff',
    primaryForeground: '#12163d',
    ring: '#7f8af0',
    secondary: '#24273a',
    shadow: '#000000',
    sidebar: '#0d0e13',
    sidebarAccent: '#1f2129',
    sidebarForeground: '#cbcdd7',
    switchTrack: '#7c808d',
  },
)

export const finpleLime = finplePreset(
  'finple-lime',
  'Finple Lime',
  {
    accent: '#eef0e8',
    background: '#f5f6f2',
    border: '#e2e4dc',
    card: '#ffffff',
    chart: ['#6e7e01', '#d070aa', '#8a3a76', '#2f8fd0', '#b8528f'],
    foreground: '#1b1d12',
    input: '#d5d7cc',
    muted: '#eff1eb',
    mutedForeground: '#5c5f53',
    popover: '#ffffff',
    primary: '#566200',
    primaryForeground: '#ffffff',
    ring: '#6f7d1a',
    secondary: '#ebede4',
    shadow: '#151808',
    sidebar: '#eff1eb',
    sidebarAccent: '#e3e6da',
    sidebarForeground: '#46493c',
    switchTrack: '#7f8275',
  },
  {
    accent: '#2a2d23',
    background: '#13150f',
    border: '#2d2f26',
    card: '#1d1e17',
    chart: ['#8ea117', '#d27fb0', '#a34c8c', '#3f97d6', '#c25f9a'],
    foreground: '#eceee7',
    input: '#3b3d32',
    muted: '#24261d',
    mutedForeground: '#a9ad9f',
    popover: '#23241d',
    primary: '#cbe350',
    primaryForeground: '#202505',
    ring: '#889a03',
    secondary: '#27291f',
    shadow: '#000000',
    sidebar: '#0e0f0a',
    sidebarAccent: '#21231a',
    sidebarForeground: '#cdcfc5',
    switchTrack: '#7f8275',
  },
)

export const finpleForest = finplePreset(
  'finple-forest',
  'Finple Forest',
  {
    accent: '#e9f2ed',
    background: '#f3f7f5',
    border: '#dde5e1',
    card: '#ffffff',
    chart: ['#0b7650', '#2f8fd0', '#8a3a76', '#d070aa', '#7c74dc'],
    foreground: '#131f19',
    input: '#cdd9d3',
    muted: '#ecf2ee',
    mutedForeground: '#54615a',
    popover: '#ffffff',
    primary: '#056544',
    primaryForeground: '#ffffff',
    ring: '#318662',
    secondary: '#e5efe9',
    shadow: '#081a12',
    sidebar: '#ecf2ee',
    sidebarAccent: '#dce8e1',
    sidebarForeground: '#3d4c44',
    switchTrack: '#76847d',
  },
  {
    accent: '#232e29',
    background: '#0f1512',
    border: '#27302b',
    card: '#18201b',
    chart: ['#33ae7c', '#3f97d6', '#a34c8c', '#d27fb0', '#7a6fdc'],
    foreground: '#e8efeb',
    input: '#333f39',
    muted: '#1e2722',
    mutedForeground: '#a0afa7',
    popover: '#1e2621',
    primary: '#67dba7',
    primaryForeground: '#04291a',
    ring: '#2aa776',
    secondary: '#202a25',
    shadow: '#000000',
    sidebar: '#0b100d',
    sidebarAccent: '#1b241f',
    sidebarForeground: '#c6d1cb',
    switchTrack: '#76847d',
  },
)

export const finpleLagoon = finplePreset(
  'finple-lagoon',
  'Finple Lagoon',
  {
    accent: '#e7f1f2',
    background: '#f2f7f7',
    border: '#dbe5e6',
    card: '#ffffff',
    chart: ['#0191a0', '#8a3a76', '#d070aa', '#7c74dc', '#b8528f'],
    foreground: '#101f1f',
    input: '#cad9da',
    muted: '#eaf2f2',
    mutedForeground: '#516162',
    popover: '#ffffff',
    primary: '#066166',
    primaryForeground: '#ffffff',
    ring: '#188489',
    secondary: '#e2efef',
    shadow: '#031a1b',
    sidebar: '#eaf2f2',
    sidebarAccent: '#d9e8e9',
    sidebarForeground: '#3a4b4c',
    switchTrack: '#738485',
  },
  {
    accent: '#212e2f',
    background: '#0e1516',
    border: '#253031',
    card: '#161f20',
    chart: ['#0ca9b6', '#a34c8c', '#d27fb0', '#7a6fdc', '#c25f9a'],
    foreground: '#e6efef',
    input: '#303f40',
    muted: '#1c2727',
    mutedForeground: '#9dafb0',
    popover: '#1c2526',
    primary: '#59d6dd',
    primaryForeground: '#012729',
    ring: '#04a3aa',
    secondary: '#1e2a2b',
    shadow: '#000000',
    sidebar: '#091010',
    sidebarAccent: '#192425',
    sidebarForeground: '#c4d1d1',
    switchTrack: '#738485',
  },
)

export const finpleOcean = finplePreset(
  'finple-ocean',
  'Finple Ocean',
  {
    accent: '#e8f0f5',
    background: '#f3f6f8',
    border: '#dde6ec',
    card: '#ffffff',
    chart: ['#0f5f91', '#d070aa', '#8a3a76', '#a07be0', '#7f8f1f'],
    foreground: '#13202a',
    input: '#d0dce4',
    muted: '#edf2f5',
    mutedForeground: '#53626d',
    popover: '#ffffff',
    primary: '#0d5785',
    primaryForeground: '#ffffff',
    ring: '#2f7dae',
    secondary: '#e4edf3',
    shadow: '#081822',
    sidebar: '#ecf1f5',
    sidebarAccent: '#dbe6ee',
    sidebarForeground: '#3d4a53',
    switchTrack: '#76828b',
  },
  {
    accent: '#222f39',
    background: '#0e1419',
    border: '#24313a',
    card: '#151e25',
    chart: ['#45a5e0', '#d27fb0', '#a34c8c', '#a980e0', '#8f9e34'],
    foreground: '#e6eef3',
    input: '#2f3e49',
    muted: '#1b262e',
    mutedForeground: '#9dafbb',
    popover: '#1b242b',
    primary: '#7cc4ee',
    primaryForeground: '#06263a',
    ring: '#4a9ccb',
    secondary: '#1f2b34',
    shadow: '#000000',
    sidebar: '#0a0f12',
    sidebarAccent: '#1b2329',
    sidebarForeground: '#c6cfd6',
    switchTrack: '#76828b',
  },
)

export const finplePlum = finplePreset(
  'finple-plum',
  'Finple Plum',
  {
    accent: '#f4ecf3',
    background: '#f9f6f8',
    border: '#ebe0e9',
    card: '#ffffff',
    chart: ['#94428d', '#2f8fd0', '#7f8f1f', '#7c74dc', '#1f9a86'],
    foreground: '#261624',
    input: '#e0d2de',
    muted: '#f5eff4',
    mutedForeground: '#6b5a68',
    popover: '#ffffff',
    primary: '#75306f',
    primaryForeground: '#ffffff',
    ring: '#a0559a',
    secondary: '#f2e9f1',
    shadow: '#1e111c',
    sidebar: '#f3eef3',
    sidebarAccent: '#ebe1ea',
    sidebarForeground: '#4f444d',
    switchTrack: '#877c86',
  },
  {
    accent: '#362733',
    background: '#171116',
    border: '#372936',
    card: '#20181f',
    chart: ['#c25f9a', '#3f97d6', '#8f9e34', '#7a6fdc', '#2fa58f'],
    foreground: '#f4eaf2',
    input: '#463544',
    muted: '#2a1f28',
    mutedForeground: '#b8a6b5',
    popover: '#261e25',
    primary: '#e6a6de',
    primaryForeground: '#3a1036',
    ring: '#c178b9',
    secondary: '#32242f',
    shadow: '#000000',
    sidebar: '#110d10',
    sidebarAccent: '#261f25',
    sidebarForeground: '#d3cbd2',
    switchTrack: '#877c86',
  },
)

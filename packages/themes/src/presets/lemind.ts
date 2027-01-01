import type { ThemePreset } from '../schema/theme'

const FG_LIGHT =
  'color-mix(in srgb, var(--color-stone-800) 60%, var(--color-stone-700))'

export const lemind = {
  name: 'lemind',
  title: 'Lemind',
  source: 'tc96',
  light: {
    primary: {
      primary: '#c79a4b',
      'primary-foreground': '#33281f',
    },
    secondary: {
      secondary: '--alpha(var(--color-stone-900) / 5%)',
      'secondary-foreground': FG_LIGHT,
    },
    accent: {
      accent: '--alpha(var(--color-stone-900) / 5%)',
      'accent-foreground': FG_LIGHT,
    },
    base: {
      background: 'var(--color-stone-50)',
      foreground: FG_LIGHT,
    },
    card: {
      card: 'var(--color-white)',
      'card-foreground': FG_LIGHT,
    },
    popover: {
      popover: 'var(--color-white)',
      'popover-foreground': FG_LIGHT,
    },
    muted: {
      muted: '--alpha(var(--color-stone-900) / 5%)',
      'muted-foreground':
        'color-mix(in srgb, var(--color-stone-500) 90%, var(--color-black))',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
    },
    'border-input': {
      border: '--alpha(var(--color-stone-900) / 9%)',
      input: '--alpha(var(--color-stone-900) / 12%)',
      ring: 'var(--color-stone-500)',
    },
    chart: {
      'chart-1': 'var(--color-orange-600)',
      'chart-2': 'var(--color-teal-600)',
      'chart-3': 'var(--color-cyan-900)',
      'chart-4': 'var(--color-amber-400)',
      'chart-5': 'var(--color-amber-500)',
    },
    sidebar: {
      sidebar:
        'color-mix(in srgb, var(--color-stone-100) 60%, var(--color-stone-200))',
      'sidebar-foreground': 'var(--color-stone-600)',
      'sidebar-primary': '#c79a4b',
      'sidebar-primary-foreground': '#33281f',
      'sidebar-accent': '--alpha(var(--color-stone-900) / 7%)',
      'sidebar-accent-foreground': 'var(--color-stone-800)',
      'sidebar-border': '--alpha(var(--color-stone-900) / 9%)',
      'sidebar-ring': 'var(--color-stone-500)',
    },
  },
  dark: {
    primary: {
      primary: '#c79a4b',
      'primary-foreground': '#33281f',
    },
    secondary: {
      secondary: '--alpha(var(--color-stone-100) / 6%)',
      'secondary-foreground': 'var(--color-stone-200)',
    },
    accent: {
      accent: '--alpha(var(--color-stone-100) / 6%)',
      'accent-foreground': 'var(--color-stone-200)',
    },
    base: {
      background:
        'color-mix(in srgb, var(--color-stone-900) 60%, var(--color-stone-800))',
      foreground: 'var(--color-stone-200)',
    },
    card: {
      card: 'color-mix(in srgb, var(--background) 96%, var(--color-white))',
      'card-foreground': 'var(--color-stone-200)',
    },
    popover: {
      popover: 'color-mix(in srgb, var(--background) 96%, var(--color-white))',
      'popover-foreground': 'var(--color-stone-200)',
    },
    muted: {
      muted: '--alpha(var(--color-stone-100) / 6%)',
      'muted-foreground': 'var(--color-stone-400)',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
    },
    'border-input': {
      border: '--alpha(var(--color-stone-100) / 8%)',
      input: '--alpha(var(--color-stone-100) / 11%)',
      ring: 'var(--color-stone-400)',
    },
    chart: {
      'chart-1': 'var(--color-blue-700)',
      'chart-2': 'var(--color-emerald-500)',
      'chart-3': 'var(--color-amber-500)',
      'chart-4': 'var(--color-purple-500)',
      'chart-5': 'var(--color-rose-500)',
    },
    sidebar: {
      sidebar:
        'color-mix(in srgb, var(--color-stone-950) 40%, var(--color-stone-900))',
      'sidebar-foreground': 'var(--color-stone-400)',
      'sidebar-primary': '#c79a4b',
      'sidebar-primary-foreground': '#33281f',
      'sidebar-accent': '--alpha(var(--color-stone-100) / 7%)',
      'sidebar-accent-foreground': 'var(--color-stone-100)',
      'sidebar-border': '--alpha(var(--color-stone-100) / 7%)',
      'sidebar-ring': 'var(--color-stone-400)',
    },
  },
} satisfies ThemePreset

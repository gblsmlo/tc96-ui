import type { ThemePreset } from '../schema/theme'

const FG_LIGHT =
  'color-mix(in srgb, var(--color-stone-800) 60%, var(--color-stone-700))'

export const twincan = {
  name: 'twincan',
  title: 'Twincan',
  source: 'tc96',
  typography: {
    'font-sans':
      'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    'font-mono':
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
    'font-heading': 'var(--font-sans)',
  },
  other: {
    radius: '0.625rem',
  },
  light: {
    primary: {
      primary: 'var(--color-stone-700)',
      'primary-foreground': 'var(--color-stone-50)',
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
      'shadow-color': 'var(--color-stone-950)',
    },
    card: {
      card: 'var(--color-white)',
      'card-foreground': FG_LIGHT,
      'card-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    popover: {
      popover: 'var(--color-white)',
      'popover-foreground': FG_LIGHT,
      'popover-shadow':
        '0 2px 4px -1px color-mix(in oklab, var(--shadow-color) 6%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 16%, transparent)',
    },
    muted: {
      muted: '--alpha(var(--color-stone-900) / 5%)',
      'muted-foreground':
        'color-mix(in srgb, var(--color-stone-500) 90%, var(--color-black))',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
      'destructive-foreground': 'var(--color-red-700)',
    },
    'border-input': {
      border: '--alpha(var(--color-stone-900) / 9%)',
      input: '--alpha(var(--color-stone-900) / 12%)',
      ring: 'var(--color-stone-500)',
      'input-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    chart: {
      'chart-1': 'var(--color-orange-600)',
      'chart-2': 'var(--color-teal-600)',
      'chart-3': 'var(--color-cyan-900)',
      'chart-4': 'var(--color-amber-400)',
      'chart-5': 'var(--color-amber-500)',
      'chart-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    sidebar: {
      sidebar:
        'color-mix(in srgb, var(--color-stone-100) 60%, var(--color-stone-200))',
      'sidebar-foreground': 'var(--color-stone-600)',
      'sidebar-primary': 'var(--color-stone-700)',
      'sidebar-primary-foreground': 'var(--color-stone-50)',
      'sidebar-accent': '--alpha(var(--color-stone-900) / 7%)',
      'sidebar-accent-foreground': 'var(--color-stone-800)',
      'sidebar-border': '--alpha(var(--color-stone-900) / 9%)',
      'sidebar-ring': 'var(--color-stone-500)',
      'sidebar-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 6%, transparent), 0 2px 6px -1px color-mix(in oklab, var(--shadow-color) 8%, transparent)',
    },
    status: {
      info: 'var(--color-blue-500)',
      'info-foreground': 'var(--color-blue-700)',
      success: 'var(--color-emerald-500)',
      'success-foreground': 'var(--color-emerald-700)',
      warning: 'var(--color-amber-500)',
      'warning-foreground': 'var(--color-amber-700)',
      purple: 'var(--color-violet-500)',
      'purple-foreground': 'var(--color-violet-700)',
      teal: 'var(--color-teal-500)',
      'teal-foreground': 'var(--color-teal-600)',
    },
    component: {
      'switch-track': '--alpha(var(--color-black) / 45%)',
      code: 'var(--color-white)',
    },
  },
  dark: {
    primary: {
      primary: 'var(--color-stone-200)',
      'primary-foreground': 'var(--color-stone-900)',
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
      'shadow-color': 'var(--color-black)',
    },
    card: {
      card: 'color-mix(in srgb, var(--background) 96%, var(--color-white))',
      'card-foreground': 'var(--color-stone-200)',
      'card-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    popover: {
      popover: 'color-mix(in srgb, var(--background) 96%, var(--color-white))',
      'popover-foreground': 'var(--color-stone-200)',
      'popover-shadow':
        '0 2px 6px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 40%, transparent)',
    },
    muted: {
      muted: '--alpha(var(--color-stone-100) / 6%)',
      'muted-foreground': 'var(--color-stone-400)',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
      'destructive-foreground': 'var(--color-red-400)',
    },
    'border-input': {
      border: '--alpha(var(--color-stone-100) / 8%)',
      input: '--alpha(var(--color-stone-100) / 11%)',
      ring: 'var(--color-stone-400)',
      'input-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    chart: {
      'chart-1': 'var(--color-blue-700)',
      'chart-2': 'var(--color-emerald-500)',
      'chart-3': 'var(--color-amber-500)',
      'chart-4': 'var(--color-purple-500)',
      'chart-5': 'var(--color-rose-500)',
      'chart-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    sidebar: {
      sidebar:
        'color-mix(in srgb, var(--color-stone-950) 40%, var(--color-stone-900))',
      'sidebar-foreground': 'var(--color-stone-400)',
      'sidebar-primary': 'var(--color-stone-200)',
      'sidebar-primary-foreground': 'var(--color-stone-900)',
      'sidebar-accent': '--alpha(var(--color-stone-100) / 7%)',
      'sidebar-accent-foreground': 'var(--color-stone-100)',
      'sidebar-border': '--alpha(var(--color-stone-100) / 7%)',
      'sidebar-ring': 'var(--color-stone-400)',
      'sidebar-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 40%, transparent), 0 4px 12px -2px color-mix(in oklab, var(--shadow-color) 40%, transparent)',
    },
    status: {
      info: 'var(--color-blue-500)',
      'info-foreground': 'var(--color-blue-400)',
      success: 'var(--color-emerald-500)',
      'success-foreground': 'var(--color-emerald-400)',
      warning: 'var(--color-amber-500)',
      'warning-foreground': 'var(--color-amber-400)',
      purple: 'var(--color-violet-500)',
      'purple-foreground': 'var(--color-violet-400)',
      teal: 'var(--color-teal-500)',
      'teal-foreground': 'var(--color-teal-500)',
    },
    component: {
      'switch-track': '--alpha(var(--color-white) / 38%)',
      code: 'color-mix(in srgb, var(--background) 96%, var(--color-white))',
    },
  },
} satisfies ThemePreset

import type { ThemePreset } from '../schema/theme'

export const finple = {
  name: 'finple',
  title: 'Finple',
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
  light: {
    primary: {
      primary: '#0f6b4f',
      'primary-foreground': '#ffffff',
    },
    secondary: {
      secondary: '#e7efeb',
      'secondary-foreground': '#14201b',
    },
    accent: {
      accent: '#e9f1ed',
      'accent-foreground': '#14201b',
    },
    base: {
      background: '#f3f6f4',
      foreground: '#14201b',
      'shadow-color': '#0b1a14',
    },
    card: {
      card: '#ffffff',
      'card-foreground': '#14201b',
      'card-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    popover: {
      popover: '#ffffff',
      'popover-foreground': '#14201b',
      'popover-shadow':
        '0 2px 4px -1px color-mix(in oklab, var(--shadow-color) 6%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 16%, transparent)',
    },
    muted: {
      muted: '#edf2ef',
      'muted-foreground': '#55625b',
    },
    destructive: {
      destructive: '#c5301d',
      'destructive-foreground': '#a62817',
    },
    'border-input': {
      border: '#dfe7e3',
      input: '#d3ddd8',
      ring: '#2f8567',
      'input-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    chart: {
      'chart-1': '#0f7a58',
      'chart-2': '#7c74dc',
      'chart-3': '#7f8f1f',
      'chart-4': '#b8528f',
      'chart-5': '#2f8fd0',
      'chart-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 4%, transparent), 0 1px 4px -1px color-mix(in oklab, var(--shadow-color) 5%, transparent)',
    },
    sidebar: {
      sidebar: '#ecf1ee',
      'sidebar-foreground': '#3f4d46',
      'sidebar-primary': '#0f6b4f',
      'sidebar-primary-foreground': '#ffffff',
      'sidebar-accent': '#dfe8e3',
      'sidebar-accent-foreground': '#14201b',
      'sidebar-border': '#dfe7e3',
      'sidebar-ring': '#2f8567',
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
    component: {
      'switch-track': '#76857d',
      code: '#ffffff',
    },
  },
  dark: {
    primary: {
      primary: '#63d2a5',
      'primary-foreground': '#06281b',
    },
    secondary: {
      secondary: '#202c27',
      'secondary-foreground': '#e8efeb',
    },
    accent: {
      accent: '#223029',
      'accent-foreground': '#e8efeb',
    },
    base: {
      background: '#0f1613',
      foreground: '#e8efeb',
      'shadow-color': '#000000',
    },
    card: {
      card: '#16201c',
      'card-foreground': '#e8efeb',
      'card-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    popover: {
      popover: '#1b2622',
      'popover-foreground': '#e8efeb',
      'popover-shadow':
        '0 2px 6px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 12px 24px -6px color-mix(in oklab, var(--shadow-color) 40%, transparent)',
    },
    muted: {
      muted: '#1c2723',
      'muted-foreground': '#9fb0a7',
    },
    destructive: {
      destructive: '#c93a26',
      'destructive-foreground': '#ff9482',
    },
    'border-input': {
      border: '#25322c',
      input: '#2e3d36',
      ring: '#4aa983',
      'input-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    chart: {
      'chart-1': '#35ad83',
      'chart-2': '#7a6fdc',
      'chart-3': '#9aa83a',
      'chart-4': '#c25f9a',
      'chart-5': '#4aa0dc',
      'chart-shadow':
        '0 1px 2px 0 color-mix(in oklab, var(--shadow-color) 25%, transparent), 0 2px 8px -2px color-mix(in oklab, var(--shadow-color) 25%, transparent)',
    },
    sidebar: {
      sidebar: '#0b110f',
      'sidebar-foreground': '#c6d2cc',
      'sidebar-primary': '#63d2a5',
      'sidebar-primary-foreground': '#06281b',
      'sidebar-accent': '#1a2520',
      'sidebar-accent-foreground': '#e8efeb',
      'sidebar-border': '#25322c',
      'sidebar-ring': '#4aa983',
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
    component: {
      'switch-track': '#74857c',
      code: '#16201c',
    },
  },
} satisfies ThemePreset

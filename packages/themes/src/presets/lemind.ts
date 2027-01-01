import type { ThemePreset } from '../schema/theme'

export const lemind = {
  name: 'lemind',
  title: 'Lemind',
  source: 'tc96',
  light: {
    primary: {
      primary: '#9b1b3a',
      'primary-foreground': '#faf7f6',
    },
    secondary: {
      secondary: '--alpha(#3a0f1c / 5%)',
      'secondary-foreground': '#3a0f1c',
    },
    accent: {
      accent: '--alpha(#3a0f1c / 5%)',
      'accent-foreground': '#3a0f1c',
    },
    base: {
      background: '#faf7f6',
      foreground: '#3a0f1c',
    },
    card: {
      card: 'var(--color-white)',
      'card-foreground': '#3a0f1c',
    },
    popover: {
      popover: 'var(--color-white)',
      'popover-foreground': '#3a0f1c',
    },
    muted: {
      muted: '--alpha(#3a0f1c / 5%)',
      'muted-foreground': '#6f5a60',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
    },
    'border-input': {
      border: '--alpha(#3a0f1c / 11%)',
      input: '--alpha(#3a0f1c / 16%)',
      ring: '#9b1b3a',
    },
    chart: {
      'chart-1': '#2b9bb3',
      'chart-2': '#8a3362',
      'chart-3': '#9477dd',
      'chart-4': '#84630e',
      'chart-5': '#6d9d2d',
    },
    sidebar: {
      sidebar: '#f3e8e5',
      'sidebar-foreground': '#5f474e',
      'sidebar-primary': '#9b1b3a',
      'sidebar-primary-foreground': '#faf7f6',
      'sidebar-accent': '--alpha(#3a0f1c / 8%)',
      'sidebar-accent-foreground': '#3a0f1c',
      'sidebar-border': '--alpha(#3a0f1c / 11%)',
      'sidebar-ring': '#9b1b3a',
    },
  },
  dark: {
    primary: {
      primary: '#f0dcd8',
      'primary-foreground': '#3a0f1c',
    },
    secondary: {
      secondary: '--alpha(#f0dcd8 / 7%)',
      'secondary-foreground': '#f0e4e1',
    },
    accent: {
      accent: '--alpha(#f0dcd8 / 7%)',
      'accent-foreground': '#f0e4e1',
    },
    base: {
      background: '#1c0f13',
      foreground: '#f0e4e1',
    },
    card: {
      card: '#26161b',
      'card-foreground': '#f0e4e1',
    },
    popover: {
      popover: '#2b191e',
      'popover-foreground': '#f0e4e1',
    },
    muted: {
      muted: '--alpha(#f0dcd8 / 7%)',
      'muted-foreground': '#b59ea4',
    },
    destructive: {
      destructive: 'var(--color-red-600)',
    },
    'border-input': {
      border: '--alpha(#f0dcd8 / 11%)',
      input: '--alpha(#f0dcd8 / 17%)',
      ring: '#e0879b',
    },
    chart: {
      'chart-1': '#26aec9',
      'chart-2': '#c04d6e',
      'chart-3': '#9477dd',
      'chart-4': '#84630e',
      'chart-5': '#8eab2e',
    },
    sidebar: {
      sidebar: '#150a0d',
      'sidebar-foreground': '#c9b4b9',
      'sidebar-primary': '#f0dcd8',
      'sidebar-primary-foreground': '#3a0f1c',
      'sidebar-accent': '--alpha(#f0dcd8 / 9%)',
      'sidebar-accent-foreground': '#f0e4e1',
      'sidebar-border': '--alpha(#f0dcd8 / 11%)',
      'sidebar-ring': '#e0879b',
    },
  },
} satisfies ThemePreset

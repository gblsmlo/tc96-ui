import type { ThemePreset } from '../schema/theme'
import { stone } from './stone'

export const lemind = {
  ...stone,
  name: 'lemind',
  title: 'Lemind',
  light: {
    ...stone.light,
    base: {
      ...stone.light.base,
      background: 'var(--color-stone-50)',
    },
    primary: {
      primary: '#6c584c',
      'primary-foreground': '#f0ead2',
    },
    chart: {
      'chart-1': '#985728',
      'chart-2': '#3f6fb5',
      'chart-3': '#a9822c',
      'chart-4': '#84447f',
      'chart-5': '#2a8f6a',
    },
    sidebar: {
      ...stone.light.sidebar,
      sidebar:
        'color-mix(in srgb, var(--color-stone-100) 50%, var(--color-stone-200))',
      'sidebar-foreground':
        'color-mix(in srgb, var(--color-stone-800) 74%, var(--sidebar))',
      'sidebar-primary': '#6c584c',
      'sidebar-primary-foreground': '#f0ead2',
    },
  },
  dark: {
    ...stone.dark,
    primary: {
      primary: '#f0ead2',
      'primary-foreground': '#33281f',
    },
    chart: {
      'chart-1': '#c07a48',
      'chart-2': '#5a86d0',
      'chart-3': '#b8933f',
      'chart-4': '#a35c9d',
      'chart-5': '#38a87e',
    },
    sidebar: {
      ...stone.dark.sidebar,
      'sidebar-primary': '#f0ead2',
      'sidebar-primary-foreground': '#33281f',
    },
  },
} satisfies ThemePreset

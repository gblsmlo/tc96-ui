import { pixelBasedPreset } from 'react-email'

// Mail clients read no CSS variable, so the colors and the radius of the theme are literal: these are Twincan, light.
export const emailTheme = {
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      borderRadius: { lg: '10px', '2xl': '18px' },
      colors: {
        background: '#fafaf9',
        border: '#ebebeb',
        card: '#ffffff',
        'destructive-foreground': '#c10007',
        foreground: '#292524',
        muted: '#f5f5f5',
        'muted-foreground': '#6c6560',
        primary: '#44403b',
        'primary-foreground': '#fafaf9',
      },
    },
  },
}

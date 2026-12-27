import { DarkTheme, DefaultTheme, type Theme, ThemeProvider } from 'expo-router'
import * as React from 'react'
import { StatusBar } from 'react-native'
import { useCSSVariable, useUniwind } from 'uniwind'

const colorVariables: [keyof Theme['colors'], string][] = [
  ['background', '--color-background'],
  ['border', '--color-border'],
  ['card', '--color-background'],
  ['notification', '--color-destructive'],
  ['primary', '--color-primary'],
  ['text', '--color-foreground'],
]
const variables = colorVariables.map(([, variable]) => variable)

export interface ShellThemeProps {
  children: React.ReactNode
}

/**
 * Gives the colors of the theme to the native navigation, and to the text of the status bar.
 * Mount it once, around the navigator of the root layout.
 */
export function ShellTheme({ children }: ShellThemeProps): React.ReactElement {
  const dark = useUniwind().theme === 'dark'
  const values = useCSSVariable(variables)
  const theme = React.useMemo(() => {
    const base = dark ? DarkTheme : DefaultTheme
    const colors = { ...base.colors }
    colorVariables.forEach(([name], index) => {
      const value = values[index]
      if (typeof value === 'string') colors[name] = value
    })
    return { ...base, colors }
  }, [dark, values])

  return (
    <ThemeProvider value={theme}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      {children}
    </ThemeProvider>
  )
}

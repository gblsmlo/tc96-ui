import type { ShellTheme } from '@tc96/ui/web'
import {
  createContext,
  type ReactNode,
  use,
  useEffect,
  useMemo,
  useState,
} from 'react'

const systemDark = '(prefers-color-scheme: dark)'

const ThemeContext = createContext<{
  setTheme: (theme: ShellTheme) => void
  theme: ShellTheme
} | null>(null)

/** Holds the theme above the routes, so a page with no app shell follows it too. */
export function ThemeProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [theme, setTheme] = useState<ShellTheme>('system')

  useEffect(() => {
    const system = window.matchMedia(systemDark)
    const apply = () => {
      const dark = theme === 'system' ? system.matches : theme === 'dark'
      document.documentElement.classList.toggle('dark', dark)
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    }
    apply()
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [theme])

  const value = useMemo(() => ({ setTheme, theme }), [theme])
  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  const theme = use(ThemeContext)
  if (!theme) throw new Error('useTheme needs a ThemeProvider above it')
  return theme
}

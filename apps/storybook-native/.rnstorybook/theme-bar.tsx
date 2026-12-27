import { Button } from '@tc96/native'
import { nativeThemes } from '@tc96/native/themes'
import { type ReactNode, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { Uniwind, useUniwind } from 'uniwind'

const presets = ['twincan', 'finple', 'claude'] as const
const modes = ['light', 'dark'] as const

function applyPreset(name: (typeof presets)[number]) {
  const theme = nativeThemes[name]
  if (!theme) return
  for (const mode of modes) Uniwind.updateCSSVariables(mode, theme[mode])
}

export function ThemeBar({ children }: { children: ReactNode }) {
  const { theme } = useUniwind()
  const [preset, setPreset] = useState<string>(presets[0])

  return (
    <View className="flex-1 bg-background">
      <View className="flex-row flex-wrap gap-2 border-border border-b p-3">
        {modes.map((mode) => (
          <Button
            key={mode}
            onPress={() => Uniwind.setTheme(mode)}
            size="sm"
            variant={theme === mode ? 'default' : 'outline'}
          >
            {mode}
          </Button>
        ))}
        {presets.map((name) => (
          <Button
            key={name}
            onPress={() => {
              applyPreset(name)
              setPreset(name)
            }}
            size="sm"
            variant={preset === name ? 'default' : 'outline'}
          >
            {name}
          </Button>
        ))}
      </View>
      <ScrollView contentContainerClassName="p-4">{children}</ScrollView>
    </View>
  )
}

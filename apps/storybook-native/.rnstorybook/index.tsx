import { LiteUI } from '@storybook/react-native-ui-lite'
import { registerRootComponent } from 'expo'
import { SafeAreaListener } from 'react-native-safe-area-context'
import { Uniwind } from 'uniwind'
import { view } from './storybook.requires'

const Storybook = view.getStorybookUI({
  CustomUIComponent: LiteUI,
  shouldPersistSelection: false,
})

registerRootComponent(() => (
  <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
    <Storybook />
  </SafeAreaListener>
))

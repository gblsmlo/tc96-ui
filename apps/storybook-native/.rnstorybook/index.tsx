import { LiteUI } from '@storybook/react-native-ui-lite'
import { registerRootComponent } from 'expo'
import { view } from './storybook.requires'

registerRootComponent(
  view.getStorybookUI({
    CustomUIComponent: LiteUI,
    shouldPersistSelection: false,
  }),
)

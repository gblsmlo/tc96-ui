import { Button } from '../../components/button'
import { Text } from '../../components/text'

export const surfaceIcon = (
  <Text foreground="inherit" leading="none" size="2xl">
    ☰
  </Text>
)

export const stateSurfaceArgs = {
  actions: <Button variant="outline">Add a task</Button>,
  description: 'Add the first task to see it here.',
  icon: surfaceIcon,
  kind: 'empty',
  title: 'No tasks yet',
} as const

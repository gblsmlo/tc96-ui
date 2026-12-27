import { Badge } from '../../components/badge'
import { Text } from '../../components/text'

export const listIcon = (
  <Text leading="none" size="sm">
    ♪
  </Text>
)

export const listArgs = {
  actions: <Badge variant="success">Done</Badge>,
  description: 'Added yesterday',
  icon: listIcon,
  title: 'Learn the chorus',
}

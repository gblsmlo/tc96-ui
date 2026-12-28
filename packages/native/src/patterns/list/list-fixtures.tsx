import { Text } from '../../components/text'
import { StatusBadge } from '../status-badge'

export const listIcon = (
  <Text leading="none" size="sm">
    ♪
  </Text>
)

export const listArgs = {
  actions: <StatusBadge status="success">Done</StatusBadge>,
  description: 'Added yesterday',
  icon: listIcon,
  title: 'Learn the chorus',
}

import { View } from 'react-native'
import { Button } from '../../components/button'
import { Text } from '../../components/text'
import {
  ActivityComment,
  type ActivityCommentProps,
  ActivityGroup,
  ActivityItem,
  ActivitySentence,
} from './activity'

const ana = { label: 'Ana Lima' }
const rui = { label: 'Rui Costa' }

const more = (label: string) => (
  <Button aria-label={label} size="icon-sm" variant="ghost">
    <Text foreground="inherit">⋯</Text>
  </Button>
)

export type FeedProps = Pick<ActivityCommentProps, 'variant'>

export const Feed = ({ variant = 'plain' }: FeedProps) => {
  const menu = more('More about the comment of Ana Lima')
  const card = variant === 'card'
  return (
    <View className="gap-6">
      <ActivityGroup label="Today">
        <ActivityItem
          icon={
            <Text leading="none" size="xs">
              ↻
            </Text>
          }
        >
          <ActivitySentence
            actor="Rui Costa"
            object="Done"
            preposition="to"
            subject="the status"
            time="10:20"
            verb="changed"
          />
        </ActivityItem>
        <ActivityItem
          person={ana}
          replies={
            <ActivityGroup>
              <ActivityItem person={rui}>
                <ActivityComment
                  actor="Rui Costa"
                  time="9:48"
                  variant={variant}
                  verb="answered"
                >
                  I will send it today.
                </ActivityComment>
              </ActivityItem>
            </ActivityGroup>
          }
          trailing={card ? undefined : menu}
        >
          <ActivityComment
            actions={menu}
            actor="Ana Lima"
            time="9:41"
            variant={variant}
            verb="commented"
          >
            The chorus is ready. Can you record the second voice?
          </ActivityComment>
        </ActivityItem>
      </ActivityGroup>
      <ActivityGroup label="Yesterday">
        <ActivityItem person={ana}>
          <ActivitySentence
            actor="Ana Lima"
            subject="the song"
            time="18:02"
            verb="created"
          />
        </ActivityItem>
      </ActivityGroup>
    </View>
  )
}

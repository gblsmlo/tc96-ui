import {
  ChatIcon,
  DeviceMobileIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { List } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'

const ReportActions = () => (
  <>
    <Button
      aria-label="Download Quarterly report"
      size="icon-sm"
      variant="ghost"
    >
      <DownloadSimpleIcon aria-hidden="true" />
    </Button>
    <Menu>
      <MenuTrigger
        aria-label="More actions for Quarterly report"
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>
          <PencilSimpleIcon aria-hidden="true" />
          Rename
        </MenuItem>
        <MenuItem variant="destructive">
          <TrashIcon aria-hidden="true" />
          Delete
        </MenuItem>
      </MenuPopup>
    </Menu>
  </>
)

export const listArgs = {
  actions: <ReportActions />,
  description: 'Updated 2 hours ago by Anna',
  icon: <FileTextIcon aria-hidden="true" />,
  title: 'Quarterly report',
}

export const listParameters = {
  controls: { include: ['description', 'iconColor', 'title', 'variant'] },
}

export const ListCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

const channels = [
  {
    description: 'A message to your inbox',
    icon: EnvelopeSimpleIcon,
    id: 'email',
    title: 'Email',
  },
  {
    description: 'A text message to your phone',
    icon: ChatIcon,
    id: 'sms',
    title: 'SMS',
  },
  {
    description: 'A notification on the mobile app',
    icon: DeviceMobileIcon,
    id: 'push',
    title: 'Push',
  },
]

export const ChannelRows = ({
  onValueChange,
}: Readonly<{ onValueChange?: (value: string[]) => void }>) => (
  <CheckboxGroup
    aria-label="Channels"
    className="items-stretch gap-2"
    defaultValue={['email']}
    onValueChange={onValueChange}
  >
    {channels.map((channel) => (
      <List
        actions={<Checkbox value={channel.id} />}
        description={channel.description}
        icon={<channel.icon aria-hidden="true" />}
        key={channel.id}
        render={(props) => (
          // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the Checkbox in actions is the control
          <label {...props} />
        )}
        title={channel.title}
      />
    ))}
  </CheckboxGroup>
)

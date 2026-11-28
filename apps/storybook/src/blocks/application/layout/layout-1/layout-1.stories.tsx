import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState1 } from '@tc96/ui/blocks/application/empty-state/empty-state-1'
import {
  Layout1 as Layout1Block,
  type Layout1Props,
} from '@tc96/ui/blocks/application/layout/layout-1'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import { guides } from '../../empty-state/fixtures/empty-state-1.ts'

const onCreate = fn()
const onImport = fn()

type EmptyContactsProps = Pick<Layout1Props, 'centered'>

function EmptyContacts({ centered }: Readonly<EmptyContactsProps>) {
  return (
    <Layout1Block centered={centered}>
      <EmptyState1 guides={guides} onCreate={onCreate} onImport={onImport} />
    </Layout1Block>
  )
}

const meta = {
  args: { centered: true },
  argTypes: {
    centered: {
      control: 'boolean',
      description:
        'Fills the height of the parent and centers the `children` on both axes. Off by default, the common case: the content sits at the top, at its own height.',
    },
  },
  component: EmptyContacts,
  decorators: [
    withAppShell({
      breadcrumbs: [{ label: 'Pessoas' }],
      href: '/contacts',
      scrollArea: false,
    }),
  ],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Layout/Layout1',
} satisfies Meta<typeof EmptyContacts>

export default meta

type Story = StoryObj<typeof meta>

export const Layout1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'One slot, the `children` of the page (`data-slot="layout-body"`), in the content of `AppShell1`, here `EmptyState1`. The consumer decides whether the page fills: by default the content sits at the top at its own height, and `centered`, on in this story, takes the height of the parent and centers the content, the focus of an empty state. Centering needs a parent with a height, so the shell runs with `scrollArea={false}`.',
      },
    },
  },
}

import { Frame, FrameHeader, FrameTitle } from '@tc96/primitives/frame'
import preview from '../../../.storybook/preview'
import {
  FrameCanvas,
  FrameHeading,
  frameArgs,
  InvitesPanel,
  ListInPanelSection,
  MembersFooter,
  MembersPanel,
} from './frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Frame/Layouts',
  component: Frame,
  tags: ['!autodocs'],
  decorators: [FrameCanvas],
  args: frameArgs,
  argTypes: { children: { control: false } },
})

/** When the title says enough on its own. */
export const WithoutDescription = meta.story({
  args: {
    children: (
      <>
        <FrameHeader>
          <FrameTitle>Project members</FrameTitle>
        </FrameHeader>
        <MembersPanel />
      </>
    ),
  },
})

/** When the page already names what the panel holds. */
export const WithoutHeader = meta.story({
  args: {
    children: (
      <>
        <MembersPanel />
        <MembersFooter />
      </>
    ),
  },
})

/** When no note or action applies to the panels. */
export const WithoutFooter = meta.story({
  args: {
    children: (
      <>
        <FrameHeading />
        <MembersPanel />
      </>
    ),
  },
})

/** When the frame only groups related panels. */
export const WithoutHeaderAndFooter = meta.story({
  args: {
    children: (
      <>
        <MembersPanel />
        <InvitesPanel />
      </>
    ),
  },
})

/** When one frame holds separate groups under one title. */
export const StackedPanels = meta.story({
  args: {
    children: (
      <>
        <FrameHeading />
        <MembersPanel />
        <InvitesPanel />
        <MembersFooter />
      </>
    ),
  },
})

/** When the panel holds rows that reach its edges, inside a named section. */
export const ListInPanel = meta.story({
  render: () => <ListInPanelSection />,
})

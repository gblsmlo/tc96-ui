import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@tc96/primitives/frame'
import type { ComponentType } from 'react'

export const FrameCanvas = (Story: ComponentType) => (
  <div className="w-lg max-w-full">
    <Story />
  </div>
)

export const FrameHeading = () => (
  <FrameHeader>
    <FrameTitle>Project members</FrameTitle>
    <FrameDescription>People who can open this project.</FrameDescription>
  </FrameHeader>
)

export const MembersPanel = () => (
  <FramePanel>
    <p className="text-sm">Three people have access.</p>
  </FramePanel>
)

export const InvitesPanel = () => (
  <FramePanel>
    <p className="text-sm">One invitation is waiting.</p>
  </FramePanel>
)

export const MembersFooter = () => (
  <FrameFooter>
    <p className="text-muted-foreground text-sm">Changes apply at once.</p>
  </FrameFooter>
)

export const frameArgs = {
  children: (
    <>
      <FrameHeading />
      <MembersPanel />
      <MembersFooter />
    </>
  ),
}

export const LabelledPanels = () => (
  <Frame>
    <FramePanel aria-label="Members" role="group">
      <p className="text-sm">Three people have access.</p>
    </FramePanel>
    <FramePanel aria-label="Invitations" role="group">
      <p className="text-sm">One invitation is waiting.</p>
    </FramePanel>
  </Frame>
)

export const ListInPanelSection = () => (
  <section aria-labelledby="members-frame-title">
    <Frame>
      <FrameHeader>
        <FrameTitle>
          <h2 id="members-frame-title">Members</h2>
        </FrameTitle>
        <FrameDescription>People who can open this project.</FrameDescription>
      </FrameHeader>
      <FramePanel aria-label="Member list" className="p-0" role="group">
        <ul className="divide-y">
          {['Ada Park', 'Bruno Reis', 'Chen Wu'].map((name) => (
            <li className="px-5 py-3 text-sm" key={name}>
              {name}
            </li>
          ))}
        </ul>
      </FramePanel>
      <MembersFooter />
    </Frame>
  </section>
)

import { CheckIcon, LinkIcon, UserPlusIcon } from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import { teamInvite1Labels } from '@tc96/locales/pt-BR/blocks/application/team-invite'
import { Button } from '@tc96/primitives/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@tc96/primitives/empty'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { projectWithoutTeam } from './fixtures/team-invite-1.ts'

/** The place of the team while a person still works alone. */
const meta = preview.meta({
  component: Empty,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Team Invite',
})

/** For a project with no team yet, where a person invites someone or copies the link of the invitation. */
export const TeamInvite1 = meta.story({
  name: 'TeamInvite1',
  render: function Render() {
    const [copied, setCopied] = useState(false)

    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <IconFrame size="xl">
              <UserPlusIcon />
            </IconFrame>
          </EmptyMedia>
          <EmptyTitle>{projectWithoutTeam.title}</EmptyTitle>
          <EmptyDescription>{projectWithoutTeam.description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center">
          <Button size="sm">
            <UserPlusIcon aria-hidden="true" />
            {teamInvite1Labels.invite}
          </Button>
          <Button
            onClick={() =>
              void copyToClipboard(projectWithoutTeam.inviteLink)?.then(() =>
                setCopied(true),
              )
            }
            size="sm"
            variant="outline"
          >
            {copied ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              <LinkIcon aria-hidden="true" />
            )}
            {copied ? teamInvite1Labels.copied : teamInvite1Labels.copyLink}
          </Button>
        </EmptyContent>
      </Empty>
    )
  },
})

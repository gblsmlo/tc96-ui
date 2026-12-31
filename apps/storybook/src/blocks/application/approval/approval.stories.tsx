import { getInitials } from '@tc96/core/helpers/initials'
import { approval1Labels } from '@tc96/locales/pt-BR/blocks/application/approval'
import { StatusBadge } from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { approvalSteps, approvalTones } from './fixtures/approval-1.ts'

/** The path of a request through the people who approve it, one step after the other. */
const meta = preview.meta({
  component: Stack,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Approval',
})

/** For a request that passes through several people, where the one of the current step approves or rejects it. */
export const Approval1 = meta.story({
  args: {
    children: (
      <>
        <Text render={<h3 />} weight="medium">
          {approval1Labels.title}
        </Text>
        <ScrollArea>
          <Stack
            align="start"
            className="w-max pb-3"
            direction="row"
            gap="0"
            render={<ol aria-label={approval1Labels.title} />}
          >
            {approvalSteps.map((step, index) => (
              <Stack
                align="start"
                aria-current={step.current ? 'step' : undefined}
                direction="row"
                gap="0"
                key={step.id}
                render={<li />}
              >
                <Stack
                  className={cn(
                    'w-64 rounded-xl border bg-card p-4',
                    step.current && 'border-primary ring-1 ring-primary',
                  )}
                  gap="3"
                >
                  <Stack align="center" direction="row">
                    <Avatar>
                      <AvatarFallback>{getInitials(step.owner)}</AvatarFallback>
                    </Avatar>
                    <Text size="sm" truncate>
                      {step.owner}
                    </Text>
                  </Stack>
                  <Stack gap="1">
                    <Text size="sm" weight="medium">
                      {step.name}
                    </Text>
                    <Text foreground="muted" size="xs">
                      {step.date}
                    </Text>
                  </Stack>
                  <Stack align="center" direction="row">
                    <StatusBadge status={approvalTones[step.status]}>
                      {approval1Labels.statuses[step.status]}
                    </StatusBadge>
                    {step.current ? (
                      <Text className="text-primary" size="xs" weight="medium">
                        {approval1Labels.currentStep}
                      </Text>
                    ) : null}
                  </Stack>
                  {step.current ? (
                    <Stack direction="row">
                      <Button onClick={fn()} size="sm">
                        {approval1Labels.approve}
                      </Button>
                      <Button onClick={fn()} size="sm" variant="outline">
                        {approval1Labels.reject}
                      </Button>
                    </Stack>
                  ) : null}
                </Stack>
                {index < approvalSteps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="mt-8 h-px w-6 shrink-0 bg-border"
                  />
                ) : null}
              </Stack>
            ))}
          </Stack>
        </ScrollArea>
      </>
    ),
  },
  name: 'Approval1',
  render: (args) => (
    <Stack gap="3" render={<section aria-label={approval1Labels.title} />}>
      {args.children}
    </Stack>
  ),
})

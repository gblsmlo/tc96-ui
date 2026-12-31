import { RocketLaunchIcon, SquaresFourIcon } from '@phosphor-icons/react'
import { projectStart1Labels } from '@tc96/locales/pt-BR/blocks/application/project-start'
import { List } from '@tc96/patterns'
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
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { projectTemplates } from './fixtures/project-start-1.ts'

/** The first screen of someone who has no project yet. */
const meta = preview.meta({
  component: Empty,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Project Start',
})

/** For a workspace with no project yet, where a person creates one, imports one or starts from a template. */
export const ProjectStart1 = meta.story({
  args: {
    children: (
      <>
        <EmptyHeader>
          <EmptyMedia>
            <IconFrame shape="rounded" size="xl">
              <RocketLaunchIcon aria-hidden="true" />
            </IconFrame>
          </EmptyMedia>
          <EmptyTitle>{projectStart1Labels.title}</EmptyTitle>
          <EmptyDescription>{projectStart1Labels.description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="max-w-md">
          <Stack direction="row" justify="center" wrap>
            <Button onClick={fn()} size="sm">
              {projectStart1Labels.create}
            </Button>
            <Button onClick={fn()} size="sm" variant="outline">
              {projectStart1Labels.import}
            </Button>
          </Stack>
          <Stack className="w-full">
            <Text
              align="start"
              foreground="muted"
              id="project-templates"
              render={<p />}
              size="xs"
            >
              {projectStart1Labels.templates}
            </Text>
            <Stack render={<ul aria-labelledby="project-templates" />}>
              {projectTemplates.map((template) => (
                <li key={template.id}>
                  <List
                    description={template.description}
                    icon={<SquaresFourIcon aria-hidden="true" />}
                    render={<button onClick={fn()} type="button" />}
                    title={template.title}
                  />
                </li>
              ))}
            </Stack>
          </Stack>
        </EmptyContent>
      </>
    ),
  },
  name: 'ProjectStart1',
  render: (args) => (
    <section aria-label={projectStart1Labels.title}>
      <Empty>{args.children}</Empty>
    </section>
  ),
})

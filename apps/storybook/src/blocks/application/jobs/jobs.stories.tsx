import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { jobs1Labels } from '@tc96/locales/pt-BR/blocks/application/jobs'
import { Widget } from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { Toggle } from '@tc96/primitives/toggle'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { jobs, savedJobs, wholeReais } from './fixtures/jobs-1.ts'

/** Job openings for a person to look at, save and apply to. */
const meta = preview.meta({
  component: Widget,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Jobs',
})

/** For a few openings recommended to a person, one card each, to save for later or apply to. */
export const Jobs1 = meta.story({
  name: 'Jobs1',
  render: function Render() {
    const [saved, setSaved] = useState(savedJobs)

    return (
      <section aria-label={jobs1Labels.title}>
        <Grid className="md:grid-cols-2 xl:grid-cols-3" gap="4" render={<ul />}>
          {jobs.map((job) => {
            const isSaved = saved.includes(job.id)

            return (
              <li key={job.id}>
                <Widget aria-labelledby={`${job.id}-title`} density="medium">
                  <Stack align="start" direction="row" gap="3">
                    <IconFrame shape="rounded" size="lg">
                      <Text size="sm" weight="medium">
                        {getInitials(job.company)}
                      </Text>
                    </IconFrame>
                    <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
                      <Text
                        id={`${job.id}-title`}
                        render={<h3 />}
                        truncate
                        weight="medium"
                      >
                        {job.title}
                      </Text>
                      <Text
                        foreground="muted"
                        render={<p />}
                        size="sm"
                        truncate
                      >
                        {job.company}
                      </Text>
                    </Stack>
                    <Toggle
                      aria-label={
                        isSaved
                          ? jobs1Labels.unsave(job.title)
                          : jobs1Labels.save(job.title)
                      }
                      onPressedChange={(pressed) =>
                        setSaved((current) =>
                          pressed
                            ? [...current, job.id]
                            : current.filter((id) => id !== job.id),
                        )
                      }
                      pressed={isSaved}
                      size="sm"
                      variant="outline"
                    >
                      <BookmarkSimpleIcon
                        weight={isSaved ? 'fill' : 'regular'}
                      />
                    </Toggle>
                  </Stack>
                  <Stack align="center" direction="row" wrap>
                    <Badge size="large" variant="secondary">
                      {jobs1Labels.workModes[job.workMode]}
                    </Badge>
                    <Text foreground="muted" size="sm">
                      {job.location}
                    </Text>
                  </Stack>
                  <Stack align="center" direction="row" gap="3">
                    {job.salary ? (
                      <Text
                        className="tabular-nums"
                        render={<p />}
                        size="sm"
                        weight="medium"
                      >
                        {jobs1Labels.salary(
                          formatAmount(job.salary.min, wholeReais),
                          formatAmount(job.salary.max, wholeReais),
                        )}
                      </Text>
                    ) : null}
                    <Button
                      aria-label={jobs1Labels.applyTo(job.title, job.company)}
                      className="ms-auto"
                      size="sm"
                    >
                      {jobs1Labels.apply}
                    </Button>
                  </Stack>
                </Widget>
              </li>
            )
          })}
        </Grid>
      </section>
    )
  },
})

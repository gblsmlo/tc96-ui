import { formatDate } from '@tc96/core/helpers/date'
import { changelog1Labels } from '@tc96/locales/pt-BR/blocks/application/changelog'
import { Badge } from '@tc96/primitives/badge'
import { Grid } from '@tc96/primitives/grid'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import preview from '../../../../.storybook/preview'
import { releases } from './fixtures/changelog-1.ts'

/** The versions of a product and what changed in each one. */
const meta = preview.meta({
  component: Stack,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Changelog',
})

/** For a page that tells people what changed in each version, the newest first. */
export const Changelog1 = meta.story({
  name: 'Changelog1',
  render: () => (
    <Stack gap="4" render={<section aria-label={changelog1Labels.title} />}>
      <Text render={<h3 />} weight="medium">
        {changelog1Labels.title}
      </Text>
      <ol aria-label={changelog1Labels.title}>
        {releases.map((release, index) => {
          const last = index === releases.length - 1

          return (
            <Stack direction="row" gap="3" key={release.id} render={<li />}>
              <Stack align="center" aria-hidden="true" gap="1">
                <span className="mt-1.5 size-2.5 rounded-full bg-primary" />
                {last ? null : <span className="w-px flex-1 bg-border" />}
              </Stack>
              <Grid
                className={cn(
                  'min-w-0 flex-1 sm:grid-cols-[7rem_1fr]',
                  last ? '' : 'pb-6',
                )}
                gap="3"
              >
                <Text
                  foreground="muted"
                  render={<time dateTime={release.date} />}
                  size="sm"
                >
                  {formatDate(new Date(release.date), 'day', {
                    locale: 'pt-BR',
                    timeZone: 'UTC',
                  })}
                </Text>
                <Stack gap="3">
                  <Text render={<h4 />} size="sm" weight="medium">
                    {release.version}
                  </Text>
                  {release.entries.map((entry) => (
                    <Stack
                      align="start"
                      className="gap-1.5"
                      gap="0"
                      key={entry.id}
                    >
                      <Badge variant="secondary">
                        {changelog1Labels.types[entry.type]}
                      </Badge>
                      <Stack className="list-disc pl-5" gap="1" render={<ul />}>
                        {entry.items.map((item) => (
                          <Text key={item} render={<li />} size="sm">
                            {item}
                          </Text>
                        ))}
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </Grid>
            </Stack>
          )
        })}
      </ol>
    </Stack>
  ),
})

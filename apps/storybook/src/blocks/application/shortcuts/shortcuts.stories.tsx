import { shortcuts1Labels } from '@tc96/locales/pt-BR/blocks/application/shortcuts'
import { Card } from '@tc96/primitives/card'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { shortcuts } from './fixtures/shortcuts-1.ts'

/** The actions a person does most, one tile each. */
const meta = preview.meta({
  component: Grid,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Shortcuts',
})

/** For the start of a page, with a few actions to run or pages to open in one click. */
export const Shortcuts1 = meta.story({
  args: {
    children: shortcuts.map(
      ({ description, href, icon: ShortcutIcon, id, title }) => (
        <li key={id}>
          <Card className="h-full">
            <Stack
              align="start"
              className="flex-1 rounded-[inherit] p-5 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring"
              gap="3"
              render={
                href ? (
                  renderAnchor(href)
                ) : (
                  <button onClick={fn()} type="button" />
                )
              }
            >
              <IconFrame shape="rounded">
                <ShortcutIcon />
              </IconFrame>
              <Stack gap="1" render={<span />}>
                <Text weight="medium">{title}</Text>
                <Text foreground="muted" size="sm">
                  {description}
                </Text>
              </Stack>
            </Stack>
          </Card>
        </li>
      ),
    ),
  },
  name: 'Shortcuts1',
  render: (args) => (
    <section aria-label={shortcuts1Labels.title}>
      <Grid className="sm:grid-cols-2 xl:grid-cols-4" gap="4" render={<ul />}>
        {args.children}
      </Grid>
    </section>
  ),
})

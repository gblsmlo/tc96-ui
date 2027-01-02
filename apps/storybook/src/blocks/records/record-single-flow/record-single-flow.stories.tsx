import { CopyIcon, ListIcon } from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import { formatDate } from '@tc96/core/helpers/date'
import { recordSingleFlow1Labels } from '@tc96/locales/pt-BR/blocks/records/record-single-flow'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  PageFrame,
  RecordGroup,
  RecordGroupItem,
  RecordProperties,
  SidePanel,
  SingleShell,
  SingleShellSections,
  StatusBadge,
  TextProperty,
} from '@tc96/patterns'
import { Alert, AlertAction, AlertDescription } from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { Card, CardPanel } from '@tc96/primitives/card'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { Separator } from '@tc96/primitives/separator'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { Stack } from '@tc96/primitives/stack'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  flowRequests,
  requestSchema,
  requestsTitle,
  requestTones,
} from './fixtures/record-single-flow-1.ts'

/** The whole page of one record: its properties, what waits for the person, the activity and, at the side, what is linked to it. */
const meta = preview.meta({
  component: SingleShell,
  decorators: [
    (Story) => (
      <Stack className="h-dvh" gap="0" render={<main />}>
        <Story />
      </Stack>
    ),
  ],
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

type ResponseBodyProps = NonNullable<(typeof flowRequests)[number]['body']>

function ResponseBody({ fields, json }: Readonly<ResponseBodyProps>) {
  const [view, setView] = useState('fields')
  return (
    <Stack gap="3">
      <Stack align="center" direction="row" justify="between">
        <Text id="response-body" render={<h2 />} size="sm" weight="medium">
          {recordSingleFlow1Labels.response}
        </Text>
        <SegmentedControl
          render={
            <RadioGroupPrimitive
              aria-label={recordSingleFlow1Labels.view}
              onValueChange={(next: string) => setView(next)}
              value={view}
            />
          }
          size="sm"
        >
          {(['fields', 'json'] as const).map((value) => (
            <SegmentedControlItem
              key={value}
              render={<RadioPrimitive.Root value={value} />}
            >
              {recordSingleFlow1Labels.views[value]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Stack>
      {view === 'json' ? (
        <Card density="compact">
          <CardPanel>
            <Stack align="start" direction="row" justify="between">
              <ScrollArea className="min-w-0 flex-1">
                <Text
                  family="mono"
                  leading="relaxed"
                  render={<pre />}
                  size="xs"
                >
                  <code>{json}</code>
                </Text>
              </ScrollArea>
              <Button
                aria-label={recordSingleFlow1Labels.copy}
                onClick={() => copyToClipboard(json)}
                size="icon-sm"
                variant="ghost"
              >
                <CopyIcon aria-hidden="true" />
              </Button>
            </Stack>
          </CardPanel>
        </Card>
      ) : (
        <Table
          aria-labelledby="response-body"
          render={
            <section
              aria-labelledby="response-body"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a container that scrolls must be reachable by keyboard (axe scrollable-region-focusable)
              tabIndex={0}
            />
          }
        >
          <TableHeader>
            <TableRow>
              <TableHead>{recordSingleFlow1Labels.columnField}</TableHead>
              <TableHead>{recordSingleFlow1Labels.columnFormat}</TableHead>
              <TableHead>{recordSingleFlow1Labels.columnValue}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fields.map(({ expected, format, name, value }) => (
              <TableRow key={name}>
                <TableHead scope="row">
                  <Text family="mono" size="sm" weight="medium">
                    {name}
                  </Text>
                </TableHead>
                <TableCell>
                  {expected ? (
                    <StatusBadge status="warning">
                      {recordSingleFlow1Labels.mismatch(
                        recordSingleFlow1Labels.formats[format],
                        recordSingleFlow1Labels.formats[expected],
                      )}
                    </StatusBadge>
                  ) : (
                    recordSingleFlow1Labels.formats[format]
                  )}
                </TableCell>
                <TableCell>
                  <TextProperty
                    copyable={format !== 'empty'}
                    labels={{ copy: recordSingleFlow1Labels.copyValue(name) }}
                    value={value}
                    variant="plain"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Stack>
  )
}

function RequestList({
  onOpen,
  selectedId,
}: Readonly<{ onOpen: (id: string) => void; selectedId: string }>) {
  return (
    <RecordGroup>
      <Stack aria-label={requestsTitle} gap="1" render={<ul />}>
        {flowRequests.map(({ id, name, sentAt, status, subject }) => (
          <li key={id}>
            <RecordGroupItem
              active={id === selectedId}
              className="py-2"
              meta={
                <StatusBadge status={requestTones[status]}>
                  {recordSingleFlow1Labels.statuses[status]}
                </StatusBadge>
              }
              onClick={() => onOpen(id)}
              render={
                <button
                  aria-current={id === selectedId ? 'true' : undefined}
                  type="button"
                />
              }
              title={
                <>
                  <Text className="block" size="sm" truncate>
                    {name}
                  </Text>
                  <Text className="block" foreground="muted" size="xs" truncate>
                    {subject},{' '}
                    {formatDate(new Date(sentAt), 'time', {
                      locale: 'pt-BR',
                      timeZone: 'America/Sao_Paulo',
                    })}
                  </Text>
                </>
              }
            />
          </li>
        ))}
      </Stack>
    </RecordGroup>
  )
}

/** For one request of a flow to a connected service: the status the service answered, how long it took and in which format, with a panel at the side to go through the other requests. */
export const RecordSingleFlow1 = meta
  .type<{ args: { children?: never; header?: never } }>()
  .story({
    name: 'RecordSingleFlow1',
    render: function Render() {
      const [selectedId, setSelectedId] = useState('req-01')
      const [listOpen, setListOpen] = useState(false)
      const request = flowRequests.find(({ id }) => id === selectedId)
      if (!request) return <></>
      const { advice, body, name, properties, subject } = request
      return (
        <PageFrame>
          <Stack className="min-h-0 flex-1" direction="row" gap="0">
            <SidePanel
              className="hidden @4xl/page-frame:flex"
              defaultSize={340}
              resize={{
                label: recordSingleFlow1Labels.resizeList,
                maxSize: 460,
                minSize: 300,
              }}
              side="left"
              title={requestsTitle}
            >
              <RequestList onOpen={setSelectedId} selectedId={selectedId} />
            </SidePanel>
            <Stack className="min-h-0 min-w-0 flex-1" gap="0">
              <div className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden">
                <Sheet onOpenChange={setListOpen} open={listOpen}>
                  <SheetTrigger render={<Button size="sm" variant="ghost" />}>
                    <ListIcon aria-hidden="true" />
                    {requestsTitle}
                  </SheetTrigger>
                  <SheetPopup
                    closeProps={{
                      'aria-label': recordSingleFlow1Labels.closeList,
                    }}
                    side="left"
                  >
                    <SheetHeader>
                      <SheetTitle>{requestsTitle}</SheetTitle>
                    </SheetHeader>
                    <SheetPanel>
                      <RequestList
                        onOpen={(id) => {
                          setListOpen(false)
                          setSelectedId(id)
                        }}
                        selectedId={selectedId}
                      />
                    </SheetPanel>
                  </SheetPopup>
                </Sheet>
              </div>
              <ScrollArea className="min-h-0 flex-1" key={selectedId}>
                <SingleShell
                  aria-label={`${name}, ${subject}`}
                  header={
                    <Stack gap="1">
                      <Text
                        family="heading"
                        render={<h1 />}
                        size="2xl"
                        tracking="tight"
                        weight="semibold"
                      >
                        {name}
                      </Text>
                      <Text foreground="muted" render={<p />}>
                        {subject}
                      </Text>
                    </Stack>
                  }
                >
                  <RecordProperties
                    ariaLabel={recordSingleLabels.properties}
                    schema={requestSchema}
                    value={properties}
                  />
                  <Separator />
                  {advice ? (
                    <Alert role="status" variant={advice.tone}>
                      <AlertDescription>{advice.text}</AlertDescription>
                      <AlertAction>
                        <Button onClick={fn()} size="sm" variant="outline">
                          {advice.action}
                        </Button>
                      </AlertAction>
                    </Alert>
                  ) : null}
                  {body ? (
                    <SingleShellSections>
                      <ResponseBody {...body} />
                    </SingleShellSections>
                  ) : null}
                </SingleShell>
              </ScrollArea>
            </Stack>
          </Stack>
        </PageFrame>
      )
    },
  })

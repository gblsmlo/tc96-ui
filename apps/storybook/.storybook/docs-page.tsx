import {
  ArgTypes,
  Description,
  Heading,
  Markdown,
  Primary,
  PureArgsTable,
  Source,
  Stories,
  Subheading,
  Subtitle,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks'
import {
  Fragment,
  type ReactElement,
  useCallback,
  useRef,
  useSyncExternalStore,
} from 'react'
import {
  getServiceSubcomponentArgTypes,
  mergeServiceArgTypes,
} from 'storybook/internal/docs-tools'
import type { DocgenPayload, StrictArgTypes } from 'storybook/internal/types'
import { seedQueryState } from 'storybook/open-service'
import { filterArgTypes, getService } from 'storybook/preview-api'

export interface ApiReferenceEntry {
  description: string
  name: string
}

export interface UsageDocsParameters {
  api?: readonly ApiReferenceEntry[]
  usage?: string
}

type Of = Parameters<typeof useOf>[0]

interface UsageBlockProps {
  of?: Of
}

function useUsageDocs(of: Of): UsageDocsParameters {
  const resolved = useOf(of, ['meta'])
  return (resolved.preparedMeta.parameters.docs ?? {}) as UsageDocsParameters
}

export function Usage({
  of = 'meta',
}: Readonly<UsageBlockProps>): ReactElement | null {
  const { usage } = useUsageDocs(of)
  if (!usage) return null

  return (
    <>
      <Heading>Usage</Heading>
      <Source code={usage.trim()} language="tsx" />
    </>
  )
}

export function ApiReference({
  of = 'meta',
}: Readonly<UsageBlockProps>): ReactElement | null {
  const { api } = useUsageDocs(of)
  if (!api?.length) return null

  return (
    <>
      <Heading>API Reference</Heading>
      {api.map((entry) => (
        <Fragment key={entry.name}>
          <Subheading>{entry.name}</Subheading>
          <Markdown>{entry.description}</Markdown>
        </Fragment>
      ))}
    </>
  )
}

interface DocgenQueryState {
  data: DocgenPayload | undefined
  isInitialLoading: boolean
}

interface DocgenQuery {
  subscribe: (
    input: { id: string },
    onState: (state: DocgenQueryState) => void,
  ) => () => void
}

const serverDocgen = () =>
  Boolean(
    (globalThis as { FEATURES?: { docgenServer?: boolean } }).FEATURES
      ?.docgenServer,
  )

function useDocgen(componentId: string): DocgenQueryState {
  const query = (
    getService('core/docgen', { internal: true }) as {
      queries: { docgen: DocgenQuery }
    }
  ).queries.docgen
  const cache = useRef<{ id: string; state: DocgenQueryState } | null>(null)
  if (cache.current?.id !== componentId) {
    cache.current = {
      id: componentId,
      state: seedQueryState(query as never, {
        id: componentId,
      }) as DocgenQueryState,
    }
  }
  const subscribe = useCallback(
    (listener: () => void) =>
      query.subscribe({ id: componentId }, (state) => {
        cache.current = { id: componentId, state }
        listener()
      }),
    [componentId, query],
  )
  const getSnapshot = useCallback(() => {
    const current = cache.current
    if (!current) throw new Error('Missing docgen snapshot.')
    return current.state
  }, [])
  return useSyncExternalStore(subscribe, getSnapshot)
}

function rowsOf(rows: StrictArgTypes, parameters: object | undefined) {
  const filter = (
    parameters as
      | {
          docs?: { argTypes?: { exclude?: string[]; include?: string[] } }
        }
      | undefined
  )?.docs?.argTypes
  return filterArgTypes(
    rows,
    filter?.include,
    filter?.exclude,
  ) as StrictArgTypes
}

function LegacyProps(): ReactElement {
  const { preparedMeta } = useOf('meta', ['meta'])
  const parts = Object.entries(preparedMeta.subcomponents ?? {})

  return (
    <>
      <Subheading>{preparedMeta.title.split('/').at(-1)}</Subheading>
      <ArgTypes of={preparedMeta.component} />
      {parts.map(([name, part]) => (
        <Fragment key={name}>
          <Subheading>{name}</Subheading>
          <ArgTypes of={part} />
        </Fragment>
      ))}
    </>
  )
}

// `ArgTypes` of a bare part only resolves when that part is some story's
// `meta.component`. The server stores parts on the parent entry.
function ServerProps(): ReactElement {
  const { preparedMeta } = useOf('meta', ['meta'])
  const docgen = useDocgen(preparedMeta.id.split('--')[0] ?? preparedMeta.id)
  const name = preparedMeta.title.split('/').at(-1)
  const partNames = Object.keys(preparedMeta.subcomponents ?? {})

  if (docgen.isInitialLoading || !docgen.data) {
    return (
      <>
        <Subheading>{name}</Subheading>
        <PureArgsTable isLoading />
      </>
    )
  }

  const docsParameters = preparedMeta.parameters?.docs as
    { extractArgTypes?: (component: unknown) => StrictArgTypes } | undefined
  const mainRows = mergeServiceArgTypes({
    payload: docgen.data,
    storyId: preparedMeta.id,
    // `controls.include` picks the knobs of the panel; the table lists every prop.
    parameters: { ...preparedMeta.parameters, controls: undefined },
    customArgTypes: preparedMeta.component
      ? docsParameters?.extractArgTypes?.(preparedMeta.component)
      : undefined,
  })
  const partRows = getServiceSubcomponentArgTypes(docgen.data)

  return (
    <>
      <Subheading>{name}</Subheading>
      <PureArgsTable rows={rowsOf(mainRows, preparedMeta.parameters ?? {})} />
      {partNames.map((partName) => {
        const rows = rowsOf(
          partRows[partName] ?? {},
          preparedMeta.parameters ?? {},
        )
        return (
          <Fragment key={partName}>
            <Subheading>{partName}</Subheading>
            {Object.keys(rows).length > 0 ? (
              <PureArgsTable rows={rows} />
            ) : null}
          </Fragment>
        )
      })}
    </>
  )
}

export function Props(): ReactElement {
  return serverDocgen() ? <ServerProps /> : <LegacyProps />
}

export function DocsPage(): ReactElement {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Props />
      <Usage />
      <Stories />
      <ApiReference />
    </>
  )
}

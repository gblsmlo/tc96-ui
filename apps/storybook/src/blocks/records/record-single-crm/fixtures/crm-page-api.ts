import type { StoryContext } from '@storybook/react-vite'
import type { RecordSingleCrm4Props } from '@tc96/blocks/records/record-single'
import type { CrmWidget8Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { delay, http, HttpResponse } from 'msw'
import { type RecordActivitySeed } from '../../shared/record-single/record-activity-api.ts'
import { recordActivityStory } from '../../shared/record-single/record-activity-story.ts'
import type { PageArgs } from '../../shared/record-single/record-single-story.tsx'
import type { CrmNotesValue } from './crm-notes.ts'
import { nextTask } from './crm-record-data.ts'

/** What the mocked server answers for one page of the CRM: only data, since it travels as JSON. */
export interface CrmPage
  extends
    Pick<
      PageArgs,
      'attention' | 'groupOptions' | 'groups' | 'properties' | 'propertyOptions'
    >,
    Pick<RecordSingleCrm4Props, 'moreActions' | 'outcome' | 'subtitle'> {
  /** How long the opportunity has been in its stage. */
  readonly daysInStage?: number
  readonly imageUrl?: string
  readonly notes?: CrmNotesValue
  readonly summary?: Pick<
    CrmWidget8Props,
    'email' | 'periods' | 'phone' | 'stats' | 'whatsapp'
  >
  readonly title: string
  /** The website of each company of the list, by its value. */
  readonly websites?: Readonly<Record<string, string>>
}

export type CrmPageChange = Partial<
  Pick<CrmPage, 'groups' | 'notes' | 'outcome' | 'properties'>
>

export const crmPagePath = (record: string) => `/api/crm/records/${record}`

const latency = 400

/** A page after a change: a new stage starts its days over, and a closed opportunity has no next step. */
const changed = (page: CrmPage, change: CrmPageChange): CrmPage => ({
  ...page,
  ...change,
  attention: change.outcome ? [] : page.attention,
  daysInStage:
    change.properties && change.properties.stage !== page.properties?.stage
      ? 0
      : page.daysInStage,
})

/** The endpoints of one page of the CRM, in memory: a reload starts over from `seed`. */
function crmPageHandlers(record: string, seed: CrmPage) {
  const path = crmPagePath(record)
  let page = seed
  const answer = async () => {
    await delay(latency)
    return HttpResponse.json(page)
  }

  return [
    http.get(path, answer),
    http.patch(path, async ({ request }) => {
      page = changed(page, (await request.json()) as CrmPageChange)
      return answer()
    }),
    http.post(`${path}/next-step`, () => {
      page = { ...page, attention: [nextTask] }
      return answer()
    }),
    http.delete(`${path}/attention/:id`, ({ params }) => {
      page = {
        ...page,
        attention: page.attention?.filter(({ id }) => id !== params.id),
      }
      return answer()
    }),
    http.post(`${path}/companies`, async ({ request }) => {
      const { name } = (await request.json()) as { name: string }
      const companies = page.propertyOptions?.company ?? []
      const value = `company-${companies.length + 1}`
      page = {
        ...page,
        properties: { ...page.properties, company: value },
        propertyOptions: {
          ...page.propertyOptions,
          company: [...companies, { label: name || 'Nova empresa', value }],
        },
      }
      return answer()
    }),
  ]
}

/** A story whose page and activity come from the mocked server. */
export function crmPageStory(
  record: string,
  page: CrmPage,
  activity: RecordActivitySeed,
) {
  const story = recordActivityStory(record, activity)
  return {
    ...story,
    beforeEach: (context: Pick<StoryContext, 'msw'>) => {
      story.beforeEach(context)
      context.msw.use(...crmPageHandlers(record, page))
    },
  }
}

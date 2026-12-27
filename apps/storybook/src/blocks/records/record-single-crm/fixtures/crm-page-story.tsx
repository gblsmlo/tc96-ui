import { PlusIcon } from '@phosphor-icons/react'
import {
  RecordSingleCrm2,
  type RecordSingleCrm2Props,
} from '@tc96/blocks/records/record-single-crm/record-single-crm-2'
import {
  RecordSingleCrm3,
  type RecordSingleCrm3Props,
} from '@tc96/blocks/records/record-single-crm/record-single-crm-3'
import {
  RecordSingleCrm4,
  type RecordSingleCrm4Props,
} from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { CrmWidget9 } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'
import { StatefulCrmWidget8 } from '../../../widgets/crm-widget/fixtures/crm-widget-8-story.tsx'
import { crmWidget8PtBr } from '../../../widgets/crm-widget/fixtures/crm-widget-8-texts.ts'
import { crmWidget9PtBr } from '../../../widgets/crm-widget/fixtures/crm-widget-9-texts.ts'
import {
  type PageArgs,
  RecordSingleCanvas,
} from '../../shared/record-single/record-single-story.tsx'
import type { CrmPage } from './crm-page-api.ts'
import { crm4Stages } from './record-single-crm-4.ts'
import { useCrmPage } from './use-crm-page.ts'

function Relationship({
  onAction,
  page,
  pending,
  title,
}: Readonly<{
  onAction: () => void
  page?: CrmPage
  pending?: boolean
  title: string
}>) {
  return (
    <StatefulCrmWidget8
      actionIcon={<PlusIcon />}
      labels={{
        ...crmWidget8PtBr.labels,
        action: 'Nova oportunidade',
        chart: 'Interações por semana',
      }}
      locale="pt-BR"
      onAction={onAction}
      pending={pending}
      periods={[]}
      stats={[]}
      title={title}
      {...page?.summary}
    />
  )
}

export function StoredCompanyPage(args: Readonly<RecordSingleCrm2Props>) {
  const { page, props } = useCrmPage('exemplo-alimentos', args as PageArgs)

  return (
    <RecordSingleCanvas
      block={RecordSingleCrm2}
      props={{
        ...props,
        summary: (
          <Relationship
            onAction={() => args.onAdd?.('opportunities')}
            page={page}
            pending={props.pending}
            title="Situação da conta"
          />
        ),
      }}
    />
  )
}

export function StoredPersonPage(args: Readonly<RecordSingleCrm3Props>) {
  const { page, props, send } = useCrmPage('marta-vilela', args as PageArgs)

  return (
    <RecordSingleCanvas
      block={RecordSingleCrm3}
      props={{
        ...props,
        companyHref: (company: string) => page?.websites?.[company],
        onCompanyCreate: (name: string) => {
          args.onCompanyCreate?.(name)
          void send('POST', 'companies', { name })
        },
        summary: (
          <Relationship
            onAction={() => args.onAdd?.('opportunities')}
            page={page}
            pending={props.pending}
            title="Relacionamento"
          />
        ),
      }}
    />
  )
}

const day = 86_400_000
const today = Date.parse('2026-11-18')

function closeStatOf({ outcome, properties }: CrmPage) {
  if (outcome || !properties?.closeDate) return []
  const days = Math.round(
    (Date.parse(String(properties.closeDate)) - today) / day,
  )
  return [
    {
      id: 'close',
      label: days < 0 ? 'Atraso' : 'Para fechar',
      value: `${Math.abs(days)} dias`,
    },
  ]
}

export function StoredOpportunityPage(args: Readonly<RecordSingleCrm4Props>) {
  const { change, page, props, send } = useCrmPage(
    'plano-anual',
    args as PageArgs,
  )
  const outcome = page?.outcome

  return (
    <RecordSingleCanvas
      block={RecordSingleCrm4}
      props={{
        ...props,
        moreActions: page?.moreActions?.filter(
          ({ id }) => id !== 'lose' || !outcome,
        ),
        onMoreAction: (id: string) => {
          args.onMoreAction?.(id)
          if (id === 'lose') void change({ outcome: 'lost' })
        },
        onNextStepAdd: () => {
          args.onNextStepAdd?.()
          void send('POST', 'next-step')
        },
        summary: (
          <CrmWidget9
            {...crmWidget9PtBr}
            onAdvance={(stage) =>
              void change({ properties: { ...page?.properties, stage } })
            }
            onWin={() => void change({ outcome: 'won' })}
            outcome={outcome}
            pending={props.pending}
            stage={String(page?.properties?.stage ?? '')}
            stages={crm4Stages}
            stats={
              page
                ? [
                    {
                      id: 'inStage',
                      label: 'Na etapa',
                      value: `${page.daysInStage ?? 0} dias`,
                    },
                    ...closeStatOf(page),
                  ]
                : []
            }
            title="Andamento"
          />
        ),
      }}
    />
  )
}

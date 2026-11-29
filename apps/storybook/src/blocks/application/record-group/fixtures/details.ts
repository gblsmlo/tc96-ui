import {
  BriefcaseIcon,
  CakeIcon,
  IdentificationCardIcon,
  MegaphoneIcon,
  UserCircleIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupDetails1Field,
  RecordGroupDetails1Labels,
} from '@tc96/ui/blocks/application/record-group/details/record-group-details-1'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { shellLabels } from './shell.tsx'

export type ContactDetails = Readonly<Record<string, string | null>>

export const contactDetails: ContactDetails = {
  birthDate: '1988-03-14T12:00:00.000Z',
  cpf: '123.456.789-09',
  occupation: null,
  owner: 'gabriel',
  source: 'referral',
}

const sourceOptions: readonly PropertyOption[] = [
  { label: 'Instagram', value: 'instagram' },
  { label: 'Indicação', value: 'referral' },
  { label: 'Google', value: 'google' },
]

const ownerOptions: readonly PersonPropertyOption[] = [
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
]

export const detailsFields = (
  values: ContactDetails,
): readonly RecordGroupDetails1Field[] => [
  {
    icon: CakeIcon,
    id: 'birthDate',
    label: 'Nascimento',
    type: 'date',
    value: values.birthDate ?? null,
  },
  {
    copyable: true,
    icon: IdentificationCardIcon,
    id: 'cpf',
    label: 'CPF',
    type: 'text',
    value: values.cpf ?? null,
  },
  {
    icon: BriefcaseIcon,
    id: 'occupation',
    label: 'Profissão',
    placeholder: 'Sem profissão',
    type: 'text',
    value: values.occupation ?? null,
  },
  {
    icon: MegaphoneIcon,
    id: 'source',
    label: 'Origem',
    options: sourceOptions,
    type: 'select',
    value: values.source ?? null,
  },
  {
    icon: UserCircleIcon,
    id: 'owner',
    label: propertyLabels.owner,
    options: ownerOptions,
    placeholder: 'Sem responsável',
    type: 'person',
    value: values.owner ?? null,
  },
]

export const detailsLabels: Partial<RecordGroupDetails1Labels> = {
  ...shellLabels,
  date: ptBRPropertyLabels.date,
  empty: 'Nenhuma informação ainda',
  loading: 'Carregando informações',
  select: ptBRPropertyLabels.select,
  text: { ...ptBRPropertyLabels.text, copy: 'Copiar CPF' },
  title: 'Mais informações',
}

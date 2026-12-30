import type { PropertyOption } from '@tc96/patterns/properties/core'
import { useState } from 'react'

const companies: readonly PropertyOption[] = [
  { label: 'Padaria Estrela', value: 'padaria-estrela' },
  { label: 'Clínica Aurora', value: 'clinica-aurora' },
  { label: 'Studio Risine', value: 'studio-risine' },
]

const roles: readonly PropertyOption[] = [
  { label: 'Sócio-fundador', value: 'socio-fundador' },
  { label: 'Diretora comercial', value: 'diretora-comercial' },
  { label: 'Analista financeiro', value: 'analista-financeiro' },
]

function useCreatableOptions(initial: readonly PropertyOption[]) {
  const [options, setOptions] = useState(initial)
  const create = (label: string) => {
    if (label === '') return null
    const known = options.find(
      (option) => option.label.toLowerCase() === label.toLowerCase(),
    )
    if (known) return known.value
    setOptions((current) => [...current, { label, value: label }])
    return label
  }
  return [options, create] as const
}

/** The companies and job titles of the contact dialog, with the ones created in it. */
export function useRecordDialogContacts1Options() {
  const [company, createCompany] = useCreatableOptions(companies)
  const [role, createRole] = useCreatableOptions(roles)
  return {
    onCreateOption: { company: createCompany, role: createRole },
    options: { company, role },
  }
}

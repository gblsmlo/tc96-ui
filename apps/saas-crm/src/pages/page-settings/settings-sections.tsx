import {
  Button,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
  Switch,
} from '@tc96/ui/web'
import { useState } from 'react'
import type {
  WorkspaceDetails,
  WorkspacePreferences,
} from '../../api/settings.ts'

interface SettingOption {
  label: string
  value: string
}

const landingViewOptions: SettingOption[] = [
  { label: 'Painel', value: 'dashboard' },
  { label: 'Pipeline de vendas', value: 'pipeline' },
  { label: 'Contatos', value: 'contacts' },
]

const currencyOptions: SettingOption[] = [
  { label: 'Real (BRL)', value: 'BRL' },
  { label: 'Dólar (USD)', value: 'USD' },
  { label: 'Euro (EUR)', value: 'EUR' },
]

function SettingSelect({
  ariaLabel,
  items,
  onValueChange,
  value,
}: Readonly<{
  ariaLabel: string
  items: SettingOption[]
  onValueChange: (value: string) => void
  value: string
}>) {
  return (
    <Select
      items={items}
      onValueChange={(next) => {
        if (next) onValueChange(next)
      }}
      value={value}
    >
      <SelectTrigger aria-label={ariaLabel} className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup listProps={{ 'aria-label': ariaLabel }}>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

const sameValues = <T extends object>(a: T, b: T) =>
  JSON.stringify(a) === JSON.stringify(b)

interface SectionProps<T> {
  onSave: (values: T) => void
  saved: T
  saving: boolean
}

export function DetailsSection({
  onSave,
  saved,
  saving,
}: Readonly<SectionProps<WorkspaceDetails>>) {
  const [details, setDetails] = useState(saved)
  const update = (patch: Partial<WorkspaceDetails>) =>
    setDetails((current) => ({ ...current, ...patch }))

  return (
    <SettingsSection
      header={
        <SettingsSectionHeader
          actions={
            <Button
              disabled={saving || sameValues(details, saved)}
              onClick={() => onSave(details)}
              size="sm"
            >
              Salvar workspace
            </Button>
          }
        >
          <SettingsSectionTitle>Workspace</SettingsSectionTitle>
          <SettingsSectionDescription>
            Nome e contato exibidos para o time e para clientes.
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      <SettingsRow
        description="Aparece na navegação e nos links compartilhados"
        endSlot={
          <Input
            aria-label="Nome do workspace"
            className="w-56"
            onChange={(event) => update({ name: event.target.value })}
            value={details.name}
          />
        }
        title="Nome do workspace"
      />
      <SettingsRow
        description="Endereço para o time e para clientes"
        endSlot={
          <InputGroup className="w-56">
            <InputGroupInput
              aria-label="Endereço do workspace"
              onChange={(event) => update({ slug: event.target.value })}
              value={details.slug}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>.crm.app</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        }
        title="Endereço do workspace"
      />
      <SettingsRow
        description="Exibido nas telas de ajuda"
        endSlot={
          <Input
            aria-label="E-mail de suporte"
            className="w-56"
            onChange={(event) => update({ supportEmail: event.target.value })}
            type="email"
            value={details.supportEmail}
          />
        }
        title="E-mail de suporte"
      />
    </SettingsSection>
  )
}

export function PreferencesSection({
  onSave,
  saved,
  saving,
}: Readonly<SectionProps<WorkspacePreferences>>) {
  const [preferences, setPreferences] = useState(saved)
  const update = (patch: Partial<WorkspacePreferences>) =>
    setPreferences((current) => ({ ...current, ...patch }))

  return (
    <SettingsSection
      header={
        <SettingsSectionHeader
          actions={
            <Button
              disabled={saving || sameValues(preferences, saved)}
              onClick={() => onSave(preferences)}
              size="sm"
            >
              Salvar preferências
            </Button>
          }
        >
          <SettingsSectionTitle>Preferências</SettingsSectionTitle>
          <SettingsSectionDescription>
            Padrões de navegação, valores e avisos.
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      <SettingsRow
        description="A primeira tela depois de entrar"
        endSlot={
          <SettingSelect
            ariaLabel="Tela inicial"
            items={landingViewOptions}
            onValueChange={(landingView) => update({ landingView })}
            value={preferences.landingView}
          />
        }
        title="Tela inicial"
      />
      <SettingsRow
        description="Moeda dos valores de negócios e relatórios"
        endSlot={
          <SettingSelect
            ariaLabel="Moeda"
            items={currencyOptions}
            onValueChange={(currency) => update({ currency })}
            value={preferences.currency}
          />
        }
        title="Moeda"
      />
      <SettingsRow
        description="Resumo do pipeline toda segunda-feira por e-mail"
        endSlot={
          <Switch
            aria-label="Resumo semanal"
            checked={preferences.weeklyDigest}
            onCheckedChange={(weeklyDigest) => update({ weeklyDigest })}
          />
        }
        title="Resumo semanal"
      />
    </SettingsSection>
  )
}

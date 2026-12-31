import { CameraIcon, DownloadSimpleIcon } from '@phosphor-icons/react'
import { useForm } from '@tanstack/react-form'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  settingsAccount1Labels,
  settingsAccount2Labels,
  settingsAccount3Labels,
  settingsAccount4Labels,
  settingsAccount5Labels,
  settingsAccount6Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-account'
import {
  BarChart,
  ChartLegend,
  chartColor,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
  StatusBadge,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Field, FieldError } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { Meter } from '@tc96/primitives/meter'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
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
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  account,
  billingPeriod,
  brl,
  creditGrants,
  credits,
  dailyCosts,
  invoices,
  invoiceStatuses,
  plan,
  planUsage,
  products,
  profile,
  profileSettings,
  usageGrouping,
} from './fixtures/settings-accounts.ts'

/** Settings sections for the account of a person: profile, access, plan, invoices, credits and usage. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Account',
})

/** For how a person appears to the team: a picture to upload and fields saved as they change. */
export const SettingsAccount1 = meta.story({
  args: {
    children: (
      <SettingsFields
        onValueChange={fn()}
        schema={profileSettings}
        slots={{
          avatar: (
            <SettingsRow
              description={settingsAccount1Labels.avatarDescription}
              title={settingsAccount1Labels.avatarTitle}
              trailing={
                <Avatar
                  aria-label={settingsAccount1Labels.uploadAvatar}
                  className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
                  onClick={fn()}
                  render={<button type="button" />}
                >
                  <AvatarFallback>{profile.initials}</AvatarFallback>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-foreground/64 text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <CameraIcon aria-hidden="true" className="size-4" />
                  </span>
                </Avatar>
              }
            />
          ),
        }}
      />
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsAccount1Labels.profileTitle}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsAccount1Labels.profileDescription}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAccount1',
})

/** For the plan a person pays and how much of each limit is used. */
export const SettingsAccount2 = meta.story({
  args: {
    children: (
      <>
        <SettingsRow
          description={`${plan.name} · ${formatAmount(plan.price, brl)} ${settingsAccount2Labels.perMonth} · ${settingsAccount2Labels.renewsOn(plan.renewsOn)}`}
          title={settingsAccount2Labels.planTitle}
          trailing={
            <Button onClick={fn()} size="sm" variant="outline">
              {settingsAccount2Labels.changePlan}
            </Button>
          }
        />
        <Stack
          className="divide-y"
          gap="0"
          render={<ul aria-label={settingsAccount2Labels.usageTitle} />}
        >
          {planUsage.map(({ id, label, limit, unit, used }) => (
            <li key={id}>
              <SettingsRow
                description={settingsAccount2Labels.usage(used, limit, unit)}
                title={label}
                trailing={
                  <Meter
                    aria-label={label}
                    className="w-24 sm:w-44"
                    getAriaValueText={() =>
                      settingsAccount2Labels.usage(used, limit, unit)
                    }
                    max={limit}
                    percent="tip"
                    value={used}
                  />
                }
              />
            </li>
          ))}
        </Stack>
      </>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsAccount2Labels.title}
        </SettingsSectionTitle>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAccount2',
})

/** For the invoices of a subscription, each with its payment status and its file. */
export const SettingsAccount3 = meta.story({
  args: {
    children: (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{settingsAccount3Labels.columnDate}</TableHead>
            <TableHead>{settingsAccount3Labels.columnStatus}</TableHead>
            <TableHead>{settingsAccount3Labels.columnAmount}</TableHead>
            <TableHead>
              <span className="sr-only">
                {settingsAccount3Labels.columnActions}
              </span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell>{invoice.date}</TableCell>
              <TableCell>
                <StatusBadge status={invoiceStatuses[invoice.status]}>
                  {settingsAccount3Labels.statuses[invoice.status]}
                </StatusBadge>
              </TableCell>
              <TableCell className="tabular-nums">
                {formatAmount(invoice.amount, brl)}
              </TableCell>
              <TableCell className="text-end">
                <Button
                  aria-label={settingsAccount3Labels.download(invoice.date)}
                  onClick={fn()}
                  size="icon-sm"
                  variant="ghost"
                >
                  <DownloadSimpleIcon aria-hidden="true" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsAccount3Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsAccount3Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAccount3',
})

/** For the access of a person: the e-mail, saved on leaving the field, the open sessions and the end of the account. */
export const SettingsAccount4 = meta.story({
  name: 'SettingsAccount4',
  render: function Render() {
    const [savedEmail, setSavedEmail] = useState(account.email)
    const form = useForm({
      defaultValues: { email: savedEmail },
      onSubmit: ({ value }) => {
        const email = value.email.trim()
        form.reset({ email })
        setSavedEmail(email)
      },
    })

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAccount4Labels.accountTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAccount4Labels.accountDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          description={settingsAccount4Labels.emailDescription}
          title={settingsAccount4Labels.emailTitle}
          trailing={
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault()
                event.stopPropagation()
                form.handleSubmit()
              }}
            >
              <form.Field
                name="email"
                validators={{
                  onSubmit: ({ value }) =>
                    /^\S+@\S+\.\S+$/.test(value.trim())
                      ? undefined
                      : settingsAccount4Labels.emailInvalid,
                }}
              >
                {(field) => (
                  <Field
                    invalid={field.state.meta.errors.length > 0}
                    name={field.name}
                  >
                    <Input
                      aria-label={settingsAccount4Labels.emailLabel}
                      className="w-56"
                      onBlur={() => {
                        field.handleBlur()
                        form.handleSubmit()
                      }}
                      onChange={(event) =>
                        field.handleChange(event.currentTarget.value)
                      }
                      onKeyDown={(event) => {
                        if (event.key === 'Escape')
                          form.reset({ email: savedEmail })
                      }}
                      type="email"
                      value={field.state.value}
                    />
                    <FieldError match={field.state.meta.errors.length > 0}>
                      {field.state.meta.errors.join(' ')}
                    </FieldError>
                  </Field>
                )}
              </form.Field>
            </form>
          }
        />
        <SettingsRow
          description={settingsAccount4Labels.sessionsDescription(
            account.sessionCount,
          )}
          title={settingsAccount4Labels.sessionsTitle}
          trailing={
            <Button size="sm" variant="outline">
              {settingsAccount4Labels.signOutEverywhere}
            </Button>
          }
        />
        <SettingsRow
          description={settingsAccount4Labels.deleteAccountDescription}
          title={settingsAccount4Labels.deleteAccountTitle}
          trailing={
            <Button size="sm" variant="destructive">
              {settingsAccount4Labels.deleteAccount}
            </Button>
          }
        />
      </SettingsSection>
    )
  },
})

/** For prepaid credit: the balance, the rule that buys more and what is left of each grant. */
export const SettingsAccount5 = meta.story({
  name: 'SettingsAccount5',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsAccount5Labels.buyCredits}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsAccount5Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAccount5Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <Stack className="py-3" gap="1">
          <Text foreground="muted" render={<p />} size="sm">
            {settingsAccount5Labels.balance}
          </Text>
          <Text
            className="tabular-nums"
            render={<p />}
            size="3xl"
            weight="semibold"
          >
            {formatAmount(credits.balance, brl)}
          </Text>
        </Stack>
        <SettingsRow
          description={settingsAccount5Labels.autoReloadRule(
            formatAmount(credits.autoReload.threshold, brl),
            formatAmount(credits.autoReload.target, brl),
          )}
          title={settingsAccount5Labels.autoReloadTitle}
          trailing={
            <Stack align="center" direction="row" gap="3">
              <Switch
                aria-label={settingsAccount5Labels.autoReloadTitle}
                defaultChecked={credits.autoReload.enabled}
              />
              <Button
                aria-label={settingsAccount5Labels.editAutoReload}
                size="sm"
                variant="outline"
              >
                {settingsAccount5Labels.edit}
              </Button>
            </Stack>
          }
        />
        <SettingsRow
          description={settingsAccount5Labels.monthlyLimitDescription}
          title={settingsAccount5Labels.monthlyLimitTitle}
          trailing={
            <Text className="tabular-nums" size="sm">
              {formatAmount(credits.monthlyLimit, brl)}
            </Text>
          }
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAccount5Labels.grantsTitle}
            </SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{settingsAccount5Labels.columnDate}</TableHead>
              <TableHead>{settingsAccount5Labels.columnAmount}</TableHead>
              <TableHead>{settingsAccount5Labels.columnRemaining}</TableHead>
              <TableHead>{settingsAccount5Labels.columnExpires}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {creditGrants.map((grant) => (
              <TableRow key={grant.id}>
                <TableCell>{grant.date}</TableCell>
                <TableCell className="tabular-nums">
                  {formatAmount(grant.amount, brl)}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatAmount(grant.remaining, brl)}
                </TableCell>
                <TableCell>
                  {grant.expired ? (
                    <Stack align="center" direction="row">
                      {grant.expiresAt}
                      <Badge variant="outline">
                        {settingsAccount5Labels.expired}
                      </Badge>
                    </Stack>
                  ) : (
                    grant.expiresAt
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SettingsSection>
    </Stack>
  ),
})

/** For what each product cost in a billing period, day by day and in total. */
export const SettingsAccount6 = meta.story({
  args: {
    children: (
      <>
        <Stack
          align="end"
          className="py-3"
          direction="row"
          gap="3"
          justify="between"
          wrap
        >
          <Stack gap="1">
            <Text foreground="muted" render={<p />} size="sm">
              {settingsAccount6Labels.total}
            </Text>
            <Text
              className="tabular-nums"
              render={<p />}
              size="3xl"
              weight="semibold"
            >
              {formatAmount(billingPeriod.total, brl)}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {settingsAccount6Labels.resetsOn(billingPeriod.resetsOn)}
            </Text>
          </Stack>
          <Select
            items={usageGrouping.options}
            onValueChange={fn()}
            defaultValue={usageGrouping.value}
          >
            <SelectTrigger
              aria-label={settingsAccount6Labels.groupBy}
              className="w-44"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectPopup
              listProps={{ 'aria-label': settingsAccount6Labels.groupBy }}
            >
              {usageGrouping.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Stack>
        <Stack className="py-4" gap="3">
          <BarChart
            ariaLabel={settingsAccount6Labels.chartLabel}
            data={dailyCosts}
            formatValue={(cost) => formatAmount(cost, brl)}
            height={220}
            series={products.map(({ id, name }) => ({
              id,
              label: name,
              value: (day: (typeof dailyCosts)[number]) => day[id],
            }))}
            stacked
            x={(day) => day.label}
          />
          <ChartLegend
            className="justify-center"
            items={products.map(({ id, name }, index) => ({
              color: chartColor(index),
              id,
              label: name,
            }))}
          />
        </Stack>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{settingsAccount6Labels.columnName}</TableHead>
              <TableHead>{settingsAccount6Labels.columnQuantity}</TableHead>
              <TableHead>{settingsAccount6Labels.columnIncluded}</TableHead>
              <TableHead>{settingsAccount6Labels.columnOnDemand}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="tabular-nums">
                  {settingsAccount6Labels.quantity(
                    formatAmount(product.quantity, {
                      locale: 'pt-BR',
                      style: 'decimal',
                    }),
                    product.unit,
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  {settingsAccount6Labels.quantity(
                    formatAmount(product.included, {
                      locale: 'pt-BR',
                      style: 'decimal',
                    }),
                    product.unit,
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatAmount(product.onDemandCost, brl)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Stack align="center" direction="row">
            <Select
              items={billingPeriod.options}
              onValueChange={fn()}
              defaultValue={billingPeriod.value}
            >
              <SelectTrigger
                aria-label={settingsAccount6Labels.period}
                className="w-44"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectPopup
                listProps={{ 'aria-label': settingsAccount6Labels.period }}
              >
                {billingPeriod.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
            <Button
              aria-label={settingsAccount6Labels.downloadCsv}
              onClick={fn()}
              size="icon"
              variant="outline"
            >
              <DownloadSimpleIcon aria-hidden="true" />
            </Button>
          </Stack>
        }
      >
        <SettingsSectionTitle>
          {settingsAccount6Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsAccount6Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAccount6',
})

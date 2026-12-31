import {
  BellIcon,
  CircleHalfIcon,
  PaletteIcon,
  TextTIcon,
  TranslateIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  settingsPreference1Labels,
  settingsPreference2Labels,
  settingsPreference3Labels,
  settingsPreference4Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-preference'
import {
  defineSettings,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Stack } from '@tc96/primitives/stack'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  displayNameOptions,
  fontSizeOptions,
  interfacePreferences,
  themeOptions,
} from './fixtures/settings-preference-1.ts'
import {
  languageOptions,
  languagePreferences,
  textSizeOptions,
} from './fixtures/settings-preference-2.ts'
import {
  appearance,
  colorThemes,
  modes,
} from './fixtures/settings-preference-3.ts'
import {
  amountFormats,
  amountSamples,
  calendarPreferences,
  currencies,
  dateFormats,
  financialMonths,
  moneyPreferences,
  today,
  weeks,
  weekStarts,
} from './fixtures/settings-preference-4.ts'

/** Sections of a settings page for what a person prefers: interface, language, appearance and how money and dates are written. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Preference',
})

const generalSettings = defineSettings({
  defaults: { displayNames: interfacePreferences.displayNames },
  fields: [
    {
      control: 'select',
      description: settingsPreference1Labels.displayNamesDescription,
      id: 'displayNames',
      options: displayNameOptions,
      title: settingsPreference1Labels.displayNames,
    },
  ],
})

const interfaceSettings = defineSettings({
  defaults: {
    fontSize: interfacePreferences.fontSize,
    theme: interfacePreferences.theme,
    underlineLinks: interfacePreferences.underlineLinks,
  },
  fields: [
    {
      control: 'select',
      description: settingsPreference1Labels.fontSizeDescription,
      id: 'fontSize',
      options: fontSizeOptions,
      title: settingsPreference1Labels.fontSize,
    },
    {
      control: 'switch',
      description: settingsPreference1Labels.underlineLinksDescription,
      id: 'underlineLinks',
      title: settingsPreference1Labels.underlineLinks,
    },
    {
      control: 'select',
      description: settingsPreference1Labels.themeDescription,
      id: 'theme',
      options: themeOptions,
      title: settingsPreference1Labels.theme,
    },
  ],
})

/** For how the interface looks to one person, in groups of selects and switches that save on change. */
export const SettingsPreference1 = meta.story({
  args: {
    children: (
      <>
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsPreference1Labels.generalTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            onValueChange={fn()}
            schema={generalSettings}
            value={generalSettings.defaults}
          />
        </SettingsSection>
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsPreference1Labels.interfaceTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            onValueChange={fn()}
            schema={interfaceSettings}
            value={interfaceSettings.defaults}
          />
        </SettingsSection>
      </>
    ),
  },
  name: 'SettingsPreference1',
  render: (args) => <Stack gap="8">{args.children}</Stack>,
})

const languageSettings = defineSettings({
  defaults: languagePreferences,
  fields: [
    {
      control: 'select',
      description: settingsPreference2Labels.fontSizeDescription,
      icon: 'fontSize',
      id: 'fontSize',
      options: textSizeOptions,
      title: settingsPreference2Labels.fontSize,
    },
    {
      control: 'select',
      description: settingsPreference2Labels.languageDescription,
      icon: 'language',
      id: 'language',
      options: languageOptions,
      title: settingsPreference2Labels.language,
    },
    {
      control: 'switch',
      description: settingsPreference2Labels.emailNotificationsDescription,
      icon: 'emailNotifications',
      id: 'emailNotifications',
      title: settingsPreference2Labels.emailNotifications,
    },
  ],
})

/** For a few preferences in one card, with an icon that tells each row apart. */
export const SettingsPreference2 = meta.story({
  args: {
    children: (
      <SettingsFields
        icons={{
          emailNotifications: BellIcon,
          fontSize: TextTIcon,
          language: TranslateIcon,
        }}
        onValueChange={fn()}
        schema={languageSettings}
        value={languageSettings.defaults}
      />
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsPreference2Labels.title}
        </SettingsSectionTitle>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsPreference2',
})

/** For the light or dark mode and the color theme, picked from a list that shows the colors of each one. */
export const SettingsPreference3 = meta.story({
  args: {
    children: (
      <>
        <SettingsRow
          description={settingsPreference3Labels.modeDescription}
          leading={<CircleHalfIcon aria-hidden="true" />}
          title={settingsPreference3Labels.mode}
          trailing={
            <Select items={modes} onValueChange={fn()} value={appearance.mode}>
              <SelectTrigger
                aria-label={settingsPreference3Labels.mode}
                className="w-52"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectPopup
                listProps={{ 'aria-label': settingsPreference3Labels.mode }}
              >
                {modes.map((mode) => (
                  <SelectItem key={mode.value} value={mode.value}>
                    {mode.label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          }
        />
        <SettingsRow
          description={settingsPreference3Labels.themeDescription}
          leading={<PaletteIcon aria-hidden="true" />}
          title={settingsPreference3Labels.theme}
          trailing={
            <Select
              items={colorThemes}
              onValueChange={fn()}
              value={appearance.theme}
            >
              <SelectTrigger
                aria-label={settingsPreference3Labels.theme}
                className="w-52"
              >
                <SelectValue>
                  {(current: string) => (
                    <Stack
                      align="center"
                      className="min-w-0"
                      direction="row"
                      render={<span />}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-7 shrink-0 overflow-hidden rounded-full border border-foreground/16 bg-background"
                        data-theme-preset={current}
                      >
                        <span className="flex-1" />
                        <span className="flex-1 bg-accent" />
                        <span className="flex-1 bg-primary" />
                      </span>
                      <span className="truncate">
                        {
                          colorThemes.find((theme) => theme.value === current)
                            ?.label
                        }
                      </span>
                    </Stack>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectPopup
                listProps={{ 'aria-label': settingsPreference3Labels.theme }}
              >
                {colorThemes
                  .filter((theme) => theme.source === 'tc96')
                  .map((theme) => (
                    <SelectItem key={theme.value} value={theme.value}>
                      <Stack align="center" direction="row" render={<span />}>
                        <span
                          aria-hidden="true"
                          className="flex h-4 w-7 shrink-0 overflow-hidden rounded-full border border-foreground/16 bg-background"
                          data-theme-preset={theme.value}
                        >
                          <span className="flex-1" />
                          <span className="flex-1 bg-accent" />
                          <span className="flex-1 bg-primary" />
                        </span>
                        {theme.label}
                      </Stack>
                    </SelectItem>
                  ))}
                <SelectSeparator />
                <SelectGroup>
                  <SelectGroupLabel>tweakcn</SelectGroupLabel>
                  {colorThemes
                    .filter((theme) => theme.source === 'tweakcn')
                    .map((theme) => (
                      <SelectItem key={theme.value} value={theme.value}>
                        <Stack align="center" direction="row" render={<span />}>
                          <span
                            aria-hidden="true"
                            className="flex h-4 w-7 shrink-0 overflow-hidden rounded-full border border-foreground/16 bg-background"
                            data-theme-preset={theme.value}
                          >
                            <span className="flex-1" />
                            <span className="flex-1 bg-accent" />
                            <span className="flex-1 bg-primary" />
                          </span>
                          {theme.label}
                        </Stack>
                      </SelectItem>
                    ))}
                </SelectGroup>
              </SelectPopup>
            </Select>
          }
        />
      </>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsPreference3Labels.title}
        </SettingsSectionTitle>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsPreference3',
})

/** For how a finance app writes money and dates, with a sample of each choice under its name. */
export const SettingsPreference4 = meta.story({
  name: 'SettingsPreference4',
  render: function Render() {
    const [money, setMoney] = useState<{
      amountFormat: (typeof amountFormats)[number]['value']
      currency: (typeof currencies)[number]['value']
    }>(moneyPreferences)
    const [calendar, setCalendar] = useState<{
      dateFormat: (typeof dateFormats)[number]
      monthStartDay: string
      weekStart: (typeof weekStarts)[number]
    }>(calendarPreferences)
    const locale = 'pt-BR'
    const sample = amountSamples[money.amountFormat][money.currency]
    const month = financialMonths[Number(calendar.monthStartDay) - 1]
    const week = weeks[calendar.weekStart]

    return (
      <Stack gap="8">
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsPreference4Labels.moneyTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            onValueChange={setMoney}
            schema={defineSettings({
              defaults: moneyPreferences,
              fields: [
                {
                  control: 'select',
                  description: settingsPreference4Labels.currencySample(
                    sample.small,
                  ),
                  id: 'currency',
                  options: currencies,
                  title: settingsPreference4Labels.currency,
                },
                {
                  control: 'select',
                  description: settingsPreference4Labels.amountFormatSample(
                    sample.large,
                  ),
                  id: 'amountFormat',
                  options: amountFormats,
                  title: settingsPreference4Labels.amountFormat,
                },
              ],
            })}
            value={money}
          />
        </SettingsSection>
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsPreference4Labels.calendarTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            onValueChange={setCalendar}
            schema={defineSettings({
              defaults: calendarPreferences,
              fields: [
                {
                  control: 'select',
                  description: settingsPreference4Labels.monthStartDaySample(
                    formatDate(month.start, 'monthLong', { locale }),
                    formatDate(month.start, 'day', { locale }),
                    formatDate(month.end, 'day', { locale }),
                  ),
                  id: 'monthStartDay',
                  options: financialMonths.map(({ start }) => ({
                    label: settingsPreference4Labels.monthStartDayOption(
                      start.day,
                    ),
                    value: String(start.day),
                  })),
                  title: settingsPreference4Labels.monthStartDay,
                },
                {
                  control: 'select',
                  description: settingsPreference4Labels.weekStartSample(
                    formatDate(week.start, 'weekdayDay', { locale }),
                    formatDate(week.end, 'weekdayDay', { locale }),
                  ),
                  id: 'weekStart',
                  options: weekStarts.map((value) => ({
                    label: settingsPreference4Labels.weekStartOption(value),
                    value,
                  })),
                  title: settingsPreference4Labels.weekStart,
                },
                {
                  control: 'select',
                  description: settingsPreference4Labels.dateFormatSample(
                    formatDate(today, calendar.dateFormat, { locale }),
                  ),
                  id: 'dateFormat',
                  options: dateFormats.map((value) => ({
                    label: settingsPreference4Labels.dateFormatOption(value),
                    value,
                  })),
                  title: settingsPreference4Labels.dateFormat,
                },
              ],
            })}
            value={calendar}
          />
        </SettingsSection>
      </Stack>
    )
  },
})

'use client'

import { ArrowsClockwiseIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarRow,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBreadcrumb } from '@tc96/patterns/navbar/composition/navbar-breadcrumb/navbar-breadcrumb'
import { NavbarMenu } from '@tc96/patterns/navbar/composition/navbar-menu/navbar-menu'
import { NavbarSearch } from '@tc96/patterns/navbar/composition/navbar-search/navbar-search'
import { Button } from '@tc96/primitives/button'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactElement, useMemo } from 'react'
import { defaultNavbar7Labels } from './labels'
import { Navbar7DateRange } from './navbar-7-date-range'
import type { Navbar7Props, Navbar7SearchItem } from './types'

const toSearchGroups = (items: Navbar7SearchItem[]) =>
  [...new Set(items.map((item) => item.group))].map((group) => ({
    items: items
      .filter((item) => item.group === group)
      .map(({ id, label }) => ({ label, value: id })),
    value: group,
  }))

/**
 * Analytics header with a breadcrumb trail, a command search, a date range
 * picker, a compare toggle, a refresh button with an interval select, a share
 * button and an overflow menu. Every control renders only when its props are
 * provided. It assembles the `navbar` pattern.
 */
export function Navbar7({
  breadcrumb,
  calendarLocale,
  compare = false,
  labels,
  locale = 'pt-BR',
  menu,
  onCompareChange,
  onRangeChange,
  onRefresh,
  onRefreshIntervalChange,
  onSearchSelect,
  onShare,
  range = {},
  refreshInterval,
  refreshOptions = [],
  renderLink,
  searchItems,
}: Readonly<Navbar7Props>): ReactElement {
  const texts = { ...defaultNavbar7Labels, ...labels }
  const searchGroups = useMemo(
    () => toSearchGroups(searchItems ?? []),
    [searchItems],
  )
  const showInterval = refreshOptions.length > 0 && onRefreshIntervalChange
  const showSearch = searchItems && onSearchSelect
  const showSecondRow = onRangeChange || onCompareChange || showSearch
  const selectItems = refreshOptions.map((option) => ({
    label: option.label,
    value: option.id,
  }))

  return (
    <Navbar labels={{ ...texts, actions: texts.menu }} renderLink={renderLink}>
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumb} />
      </NavbarStart>
      <NavbarEnd>
        {onRefresh ? (
          <Button
            aria-label={texts.refresh}
            onClick={onRefresh}
            size="icon-sm"
            variant="ghost"
          >
            <ArrowsClockwiseIcon aria-hidden="true" />
          </Button>
        ) : null}
        {showInterval ? (
          <Select
            items={selectItems}
            onValueChange={(next) => {
              if (next) onRefreshIntervalChange(next)
            }}
            value={refreshInterval ?? refreshOptions[0]?.id}
          >
            <SelectTrigger
              aria-label={texts.refreshInterval}
              className="w-32"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {selectItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        ) : null}
        {onShare ? (
          <Button onClick={onShare} size="sm" variant="outline">
            <ShareNetworkIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{texts.share}</span>
          </Button>
        ) : null}
        {menu ? <NavbarMenu>{menu}</NavbarMenu> : null}
      </NavbarEnd>
      {showSecondRow ? (
        <NavbarRow>
          {onRangeChange ? (
            <Navbar7DateRange
              calendarLocale={calendarLocale}
              label={texts.dateRange}
              locale={locale}
              onRangeChange={onRangeChange}
              placeholder={texts.dateRangePlaceholder}
              range={range}
            />
          ) : null}
          {onCompareChange ? (
            <Toggle
              onPressedChange={onCompareChange}
              pressed={compare}
              size="sm"
              variant="outline"
            >
              {texts.compare}
            </Toggle>
          ) : null}
          {showSearch ? (
            <div className="ms-auto">
              <NavbarSearch groups={searchGroups} onSelect={onSearchSelect} />
            </div>
          ) : null}
        </NavbarRow>
      ) : null}
    </Navbar>
  )
}

'use client'

import { MenuSeparator } from '@tc96/ui/menu'
import { Fragment, type ReactElement } from 'react'
import {
  ViewSettings,
  type ViewSettingsProps,
  ViewSettingsSection,
} from './view-settings'
import {
  type ViewSettingsField,
  ViewSettingsFieldSection,
} from './view-settings-field-section'
import { ViewSettingsShowAllFields } from './view-settings-show-all-fields'
import {
  ViewSettingsSubmenu,
  type ViewSettingsSubmenuProps,
} from './view-settings-submenu'

export interface ViewSettingsMenuSubmenu<TValue extends string = string>
  extends ViewSettingsSubmenuProps<TValue> {
  /** Key of the submenu among its siblings. */
  id: string
}

export interface ViewSettingsMenuSection {
  /** Key of the section among its siblings. */
  id: string
  /** Title of the section. */
  label: string
  /** Submenus of the section, one per property. The section does not render without them. */
  submenus: readonly ViewSettingsMenuSubmenu[]
}

/** Types one submenu of a section by its option values, so `onValueChange` receives the union instead of `string`. */
export function defineViewSettingsSubmenu<TValue extends string>(
  submenu: ViewSettingsMenuSubmenu<TValue>,
): ViewSettingsMenuSubmenu {
  return submenu as unknown as ViewSettingsMenuSubmenu
}

export interface ViewSettingsMenuShowAll {
  /** Number of hidden fields; the item stays disabled at zero. */
  hiddenCount: number
  /** Text of the item. */
  label?: string
  /** Called when the item is pressed. */
  onShowAll: () => void
}

export interface ViewSettingsMenuFields {
  /** Every field of the collection, shown or hidden, in one group. */
  fields: readonly ViewSettingsField[]
  /** Title of the group. */
  label: string
  /** Called with the field id and its next visibility. */
  onVisibleChange: (id: string, visible: boolean) => void
  /** Adds the item that shows every hidden field. */
  showAll?: ViewSettingsMenuShowAll
}

export interface ViewSettingsMenuProps<TMode extends string = string>
  extends Omit<ViewSettingsProps<TMode>, 'children'> {
  /** The fields group, with a switch per field. Does not render without fields. */
  fields?: ViewSettingsMenuFields
  /** Sections of submenus, in order, separated by a line. */
  sections?: readonly ViewSettingsMenuSection[]
}

/**
 * The whole display menu from data: layout tabs, sections of submenus, one
 * group with every field and its switch, and the footer. The default for a
 * collection; compose `ViewSettings` by hand only for a menu that does not
 * follow this shape.
 */
export function ViewSettingsMenu<TMode extends string = string>({
  fields,
  sections = [],
  ...settings
}: Readonly<ViewSettingsMenuProps<TMode>>): ReactElement {
  const visibleSections = sections.filter(({ submenus }) => submenus.length > 0)
  const hasFields = Boolean(fields && fields.fields.length > 0)

  return (
    <ViewSettings {...settings}>
      {visibleSections.map(({ id, label, submenus }, index) => (
        <Fragment key={id}>
          {index > 0 ? <MenuSeparator /> : null}
          <ViewSettingsSection label={label}>
            {submenus.map(({ id: submenuId, ...submenu }) => (
              <ViewSettingsSubmenu key={submenuId} {...submenu} />
            ))}
          </ViewSettingsSection>
        </Fragment>
      ))}
      {fields && hasFields ? (
        <>
          {visibleSections.length > 0 ? <MenuSeparator /> : null}
          <ViewSettingsFieldSection
            fields={fields.fields}
            label={fields.label}
            onVisibleChange={fields.onVisibleChange}
          />
          {fields.showAll ? (
            <ViewSettingsShowAllFields
              hiddenCount={fields.showAll.hiddenCount}
              label={fields.showAll.label}
              onShowAll={fields.showAll.onShowAll}
            />
          ) : null}
        </>
      ) : null}
    </ViewSettings>
  )
}

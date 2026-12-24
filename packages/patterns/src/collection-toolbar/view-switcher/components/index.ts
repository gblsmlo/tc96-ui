'use client'

export type {
  AnyViewSwitcherSchema,
  ViewIdOf,
  ViewSwitcherActionName,
  ViewSwitcherDefinition,
  ViewSwitcherGroup,
  ViewSwitcherIconName,
  ViewSwitcherLabels,
  ViewSwitcherRuntimeLoading,
  ViewSwitcherRuntimeViews,
  ViewSwitcherSchema,
  ViewSwitcherSchemaView,
  ViewSwitcherSearchDefinition,
  ViewSwitcherValue,
} from '../lib/view-switcher-schema'
export {
  defaultViewSwitcherValue,
  defineViewSwitcher,
  restoreViewSwitcherValue,
} from '../lib/view-switcher-schema'
export type {
  ViewSwitcherActionDetails,
  ViewSwitcherChangeDetails,
  ViewSwitcherIcon,
  ViewSwitcherIconMap,
  ViewSwitcherProps,
} from './view-switcher'
export { ViewSwitcher } from './view-switcher'

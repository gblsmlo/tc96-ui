import { defaultSettingsLoadLabels } from '../../shared/labels'
import type {
  SettingsWorkspace3Labels,
  SettingsWorkspace3OrganizationKind,
  SettingsWorkspace3SplitRule,
} from './types'

const organizationKinds: Record<SettingsWorkspace3OrganizationKind, string> = {
  family: 'Family',
  solo: 'Solo',
}

const organizationDescriptions: Record<
  SettingsWorkspace3OrganizationKind,
  string
> = {
  family:
    'A family shares one home, and each person keeps private workspaces of their own.',
  solo: 'One person, with private workspaces only.',
}

const splitRules: Record<SettingsWorkspace3SplitRule, string> = {
  custom: 'By hand: the house sets the part of each person',
  equal: 'Equally: each person pays the same part',
  income: 'By income: each person pays in proportion to what they earn',
}

export const defaultSettingsWorkspace3Labels: SettingsWorkspace3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the workspaces',
  loading: 'Loading workspaces',
  actions: (name) => `Actions for ${name}`,
  agreement: 'House agreement',
  archive: 'Archive',
  becomeFamily: 'Become a family',
  changeMembers: 'Change',
  changeMembersOf: (name) => `Change who takes part in ${name}`,
  default: 'Default',
  emptyDescription: 'Create one to keep your own money apart from the home.',
  emptyTitle: 'No private workspace yet',
  homeDescription:
    'Shared by the family: everyone who takes part sees its accounts, cards and budget.',
  homeTitle: 'Home',
  makeDefault: 'Make default',
  members: 'Who takes part',
  monthStartDay: 'Day the month starts',
  monthStartDayOf: (name) => `Day the month of ${name} starts`,
  monthStartDayOption: (day) => `Day ${day}`,
  newWorkspace: 'New private workspace',
  organizationDescription: (kind) => organizationDescriptions[kind],
  organizationKind: (kind) => organizationKinds[kind],
  organizationTitle: 'Organization',
  privateDescription:
    'A private workspace belongs to you alone. Nobody else in the organization sees it.',
  privateMembers: 'Only you',
  privateTitle: 'Private',
  rename: 'Rename',
  split: 'Split of expenses',
  splitNotSet: 'Not agreed yet',
  splitRule: (rule) => splitRules[rule],
}

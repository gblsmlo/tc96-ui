import {
  BankIcon,
  BooksIcon,
  BriefcaseIcon,
  BuildingIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  FlagIcon,
  HashIcon,
  MegaphoneIcon,
  NewspaperIcon,
  ScalesIcon,
  StackIcon,
  TrophyIcon,
  UserFocusIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

export const recordSingleIcons: Readonly<Record<string, PropertyIcon>> = {
  ...propertyIcons,
  action: ScalesIcon,
  answered: CalendarCheckIcon,
  appeal: StackIcon,
  campaign: MegaphoneIcon,
  company: BuildingsIcon,
  court: BankIcon,
  courtDivision: BuildingIcon,
  deadline: FlagIcon,
  lawyer: BriefcaseIcon,
  lead: UserFocusIcon,
  number: HashIcon,
  overdue: WarningCircleIcon,
  publication: NewspaperIcon,
  subject: BooksIcon,
  success: TrophyIcon,
}

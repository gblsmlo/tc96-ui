import { calendarHandlers } from './calendar.ts'
import { companyHandlers } from './companies.ts'
import { contactHandlers } from './contacts.ts'
import { dealHandlers } from './deals.ts'
import { sessionHandlers } from './session.ts'
import { settingsHandlers } from './settings.ts'
import { taskHandlers } from './tasks.ts'

export const handlers = [
  ...calendarHandlers,
  ...companyHandlers,
  ...contactHandlers,
  ...dealHandlers,
  ...sessionHandlers,
  ...settingsHandlers,
  ...taskHandlers,
]

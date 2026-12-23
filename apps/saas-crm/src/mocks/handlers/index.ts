import { contactHandlers } from './contacts.ts'
import { dealHandlers } from './deals.ts'
import { sessionHandlers } from './session.ts'
import { taskHandlers } from './tasks.ts'

export const handlers = [
  ...contactHandlers,
  ...dealHandlers,
  ...sessionHandlers,
  ...taskHandlers,
]

import { accountHandlers } from './accounts.ts'
import { authHandlers } from './auth.ts'
import { budgetHandlers } from './budget.ts'
import { cardHandlers } from './cards.ts'
import { closingHandlers } from './closing.ts'
import { goalHandlers } from './goals.ts'
import { notificationHandlers } from './notifications.ts'
import { overviewHandlers } from './overview.ts'
import { sessionHandlers } from './session.ts'
import { settingsHandlers } from './settings.ts'
import { transactionHandlers } from './transactions.ts'

export const handlers = [
  ...accountHandlers,
  ...authHandlers,
  ...budgetHandlers,
  ...cardHandlers,
  ...closingHandlers,
  ...goalHandlers,
  ...notificationHandlers,
  ...overviewHandlers,
  ...sessionHandlers,
  ...settingsHandlers,
  ...transactionHandlers,
]

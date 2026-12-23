import { sessionHandlers } from './session.ts'
import { taskHandlers } from './tasks.ts'

export const handlers = [...sessionHandlers, ...taskHandlers]

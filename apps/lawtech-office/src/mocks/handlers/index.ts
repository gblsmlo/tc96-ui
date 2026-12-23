import { inboxHandlers } from './inbox.ts'
import { matterHandlers } from './matters.ts'

export const handlers = [...inboxHandlers, ...matterHandlers]

import type { DataPerson } from '../../shared/properties/types'

export type RuntimeStatus = 'offline' | 'online'

/** A runtime as `runtimes1Definition` lists it: the machine or daemon where agents execute. */
export interface Runtime {
  /** The agents bound to the runtime. */
  agents: readonly DataPerson[]
  /** How many tasks the runtime accepts at the same time. */
  concurrency: number
  /** The instant of the last heartbeat, in ISO 8601; `null` when the runtime never sent one. */
  heartbeatAt: string | null
  /** The address of the machine or of the sandbox. */
  host: string
  id: string
  /** The id of an option of the `kinds` catalog. */
  kind: string
  name: string
  /** The row opens the runtime (reports `open`) only when `true`. */
  openable?: boolean
  /** The row menu offers Restart; without it, only while the runtime is online. */
  restartable?: boolean
  /** How many tasks run now. */
  runningTasks: number
  status: RuntimeStatus
  version: string
}

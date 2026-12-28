import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { runtimes1Definition } from './runtimes-1-definition'
import {
  RuntimeAgentsCell,
  RuntimeHeartbeatCell,
  RuntimeHostCell,
  RuntimeKindCell,
  RuntimeNameCell,
  RuntimeStatusCell,
  RuntimeTasksCell,
  RuntimeVersionCell,
} from './runtimes-cells'

export const runtimes1Parts = defineCollectionParts(runtimes1Definition, {
  cells: {
    name: RuntimeNameCell,
    kind: RuntimeKindCell,
    host: RuntimeHostCell,
    status: RuntimeStatusCell,
    version: RuntimeVersionCell,
    agents: RuntimeAgentsCell,
    tasks: RuntimeTasksCell,
    heartbeat: RuntimeHeartbeatCell,
  },
  icons: { kind: propertyIcons.type, status: propertyIcons.status },
})

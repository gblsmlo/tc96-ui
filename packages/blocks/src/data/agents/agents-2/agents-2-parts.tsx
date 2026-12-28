import { RobotIcon, UserIcon, UsersIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { agents2Definition } from './agents-2-definition'
import { MyAgentCard } from './agents-card'
import {
  MyAgentLastConversationCell,
  MyAgentModelCell,
  MyAgentNameCell,
  MyAgentStatusCell,
} from './agents-cells'

export const agents2Parts = defineCollectionParts(agents2Definition, {
  cells: {
    agent: MyAgentNameCell,
    status: MyAgentStatusCell,
    model: MyAgentModelCell,
    lastConversation: MyAgentLastConversationCell,
  },
  icons: {
    all: RobotIcon,
    created: UserIcon,
    shared: UsersIcon,
    status: propertyIcons.status,
  },
  records: { gallery: MyAgentCard },
})

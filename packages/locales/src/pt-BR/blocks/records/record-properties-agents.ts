import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesAgents1Texts = {
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
        idle: {
          label: vocabulary.state.idle,
        },
        running: {
          label: vocabulary.state.running,
        },
        paused: {
          label: 'Pausada',
        },
        failed: {
          label: vocabulary.state.failed,
        },
      },
    },
    owner: {
      label: vocabulary.property.owner,
    },
    team: {
      label: vocabulary.property.team,
      placeholder: 'Sem time',
    },
    createdAt: {
      label: vocabulary.property.createdAt,
    },
  },
} satisfies TextTree

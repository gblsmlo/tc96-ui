import { SidePanel } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import preview from '../../../.storybook/preview'
import {
  BesideContent,
  sidePanelControls,
  sidePanelParameters,
} from './side-panel-fixtures.tsx'

const meta = preview.meta({
  args: {
    children: (
      <p className="text-sm">
        Envia a mensagem de boas-vindas quando o contato entra no fluxo.
      </p>
    ),
    closeLabel: 'Fechar',
    description: 'Mensagem',
    footer: (
      <Button size="sm" variant="secondary">
        Testar passo
      </Button>
    ),
    resize: { label: 'Largura do painel' },
    title: 'Boas-vindas',
  },
  component: SidePanel,
  decorators: [BesideContent],
  parameters: { controls: sidePanelControls, ...sidePanelParameters },
  tags: ['!autodocs'],
  title: 'Patterns/SidePanel/Variants',
})

export const Fixed = meta.story({ args: { side: 'left', variant: 'fixed' } })

export const Floating = meta.story({ args: { variant: 'floating' } })

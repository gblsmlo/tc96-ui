import type { SidePanelProps } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import type { Decorator } from '@storybook/react-vite'

export const sidePanelArgs = {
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
} satisfies SidePanelProps

export const sidePanelParameters = {
  docs: { story: { height: '26rem', inline: false } },
  layout: 'fullscreen' as const,
}

export const BesideContent: Decorator<SidePanelProps> = (Story, { args }) => (
  <div
    className={
      args.side === 'left'
        ? 'relative flex h-96 flex-row-reverse border-b'
        : 'relative flex h-96 border-b'
    }
  >
    <div className="min-w-0 flex-1 bg-muted/40 p-4 text-muted-foreground text-sm">
      Conteúdo da página
    </div>
    <Story />
  </div>
)

import { CodeIcon, PlugsConnectedIcon } from '@phosphor-icons/react'

export const product = {
  announcement: { href: '#novidades', label: 'A versão 2 está no ar' },
  description:
    'Blocks prontos para produção, patterns reutilizáveis e um registro para montar interfaces bem acabadas em menos tempo.',
  highlights: [
    {
      icon: (
        <CodeIcon aria-hidden="true" className="size-5 text-muted-foreground" />
      ),
      id: 'source',
      label: 'Instalado como código-fonte',
    },
    {
      icon: (
        <PlugsConnectedIcon
          aria-hidden="true"
          className="size-5 text-muted-foreground"
        />
      ),
      id: 'agents',
      label: 'Pronto para agentes',
    },
  ],
  primaryAction: { href: '#planos', label: 'Começar agora' },
  secondaryAction: { href: '#blocks', label: 'Ver os blocks' },
  title: 'Interfaces de produto',
  titleAccent: 'feitas para agentes',
}

export const artworkStats = ['a', 'b', 'c']

export const artworkBars = [
  'h-10',
  'h-16',
  'h-12',
  'h-20',
  'h-14',
  'h-24',
  'h-18',
]

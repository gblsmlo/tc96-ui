import {
  BrainIcon,
  CodeIcon,
  FolderOpenIcon,
  GlobeIcon,
  ImageIcon,
  TerminalWindowIcon,
} from '@phosphor-icons/react'

export const approvalModes = [
  { label: 'Sempre permitir', value: 'always' },
  { label: 'Perguntar antes', value: 'ask' },
  { label: 'Nunca permitir', value: 'never' },
]

export const agentCapabilities = [
  {
    approval: 'always',
    description: 'Pesquisa e lê páginas públicas para responder.',
    enabled: true,
    icon: GlobeIcon,
    id: 'web-search',
    title: 'Busca na web',
  },
  {
    approval: 'ask',
    description: 'Executa Python em um ambiente isolado.',
    enabled: true,
    icon: CodeIcon,
    id: 'code-execution',
    title: 'Execução de código',
  },
  {
    approval: 'ask',
    description: 'Lê e edita os arquivos da pasta de trabalho.',
    enabled: true,
    icon: FolderOpenIcon,
    id: 'file-access',
    title: 'Acesso a arquivos',
  },
  {
    approval: 'always',
    description: 'Guarda preferências e fatos entre conversas.',
    enabled: true,
    icon: BrainIcon,
    id: 'memory',
    title: 'Memória',
  },
  {
    approval: 'ask',
    description: 'Cria imagens a partir de uma descrição.',
    enabled: false,
    icon: ImageIcon,
    id: 'image-generation',
    title: 'Geração de imagens',
  },
  {
    approval: 'never',
    description: 'Roda comandos no terminal do runtime.',
    enabled: false,
    icon: TerminalWindowIcon,
    id: 'shell',
    title: 'Terminal',
  },
]

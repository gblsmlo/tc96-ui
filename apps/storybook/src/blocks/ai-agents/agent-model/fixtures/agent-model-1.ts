import {
  BrainIcon,
  ImageIcon,
  MicrophoneIcon,
  WrenchIcon,
} from '@phosphor-icons/react'

const tools = { icon: WrenchIcon, id: 'tools', label: 'Usa ferramentas' }
const reasoning = { icon: BrainIcon, id: 'reasoning', label: 'Raciocínio' }
const vision = { icon: ImageIcon, id: 'vision', label: 'Lê imagens' }
const audio = { icon: MicrophoneIcon, id: 'audio', label: 'Ouve áudio' }

export const modelCapabilities = [tools, reasoning, vision, audio]

interface AgentModel {
  badge?: string
  capabilities: typeof modelCapabilities
  contextWindow: number
  disabledReason?: string
  id: string
  inputPrice: number | null
  name: string
  outputPrice: number | null
  summary: string
}

interface ModelProvider {
  id: string
  models: AgentModel[]
  name: string
}

export const modelProviders: ModelProvider[] = [
  {
    id: 'anthropic',
    models: [
      {
        capabilities: [tools, reasoning, vision],
        contextWindow: 200_000,
        id: 'claude-opus-5-6',
        inputPrice: 5,
        name: 'Claude Opus 5.6',
        outputPrice: 25,
        summary: 'Tarefas longas, com muitas etapas e decisões.',
      },
      {
        badge: 'Recomendado',
        capabilities: [tools, reasoning, vision],
        contextWindow: 200_000,
        id: 'claude-sonnet-5-6',
        inputPrice: 3,
        name: 'Claude Sonnet 5.6',
        outputPrice: 15,
        summary: 'Atendimento e análise no dia a dia.',
      },
      {
        capabilities: [tools, vision],
        contextWindow: 200_000,
        id: 'claude-haiku-5-5',
        inputPrice: 1,
        name: 'Claude Haiku 5.5',
        outputPrice: 5,
        summary: 'Triagem e respostas curtas em grande volume.',
      },
    ],
    name: 'Anthropic',
  },
  {
    id: 'openai',
    models: [
      {
        capabilities: [tools, reasoning, vision],
        contextWindow: 400_000,
        id: 'gpt-5',
        inputPrice: 1.25,
        name: 'GPT-5',
        outputPrice: 10,
        summary: 'Uso geral, com boa escrita e código.',
      },
      {
        capabilities: [tools, reasoning],
        contextWindow: 400_000,
        disabledReason: 'A chave da OpenAI deste espaço não dá acesso a ele.',
        id: 'gpt-5-codex',
        inputPrice: 1.25,
        name: 'GPT-5 Codex',
        outputPrice: 10,
        summary: 'Escrever e revisar código em repositórios.',
      },
    ],
    name: 'OpenAI',
  },
  {
    id: 'google',
    models: [
      {
        capabilities: [tools, reasoning, vision, audio],
        contextWindow: 1_000_000,
        id: 'gemini-2-5-pro',
        inputPrice: 1.25,
        name: 'Gemini 2.5 Pro',
        outputPrice: 10,
        summary: 'Documentos extensos, áudio e vídeo.',
      },
    ],
    name: 'Google',
  },
  {
    id: 'self-hosted',
    models: [
      {
        capabilities: [tools],
        contextWindow: 128_000,
        id: 'llama-3-3-70b',
        inputPrice: null,
        name: 'Llama 3.3 70B',
        outputPrice: null,
        summary: 'Dados que não podem sair da empresa.',
      },
    ],
    name: 'Servidor próprio',
  },
]

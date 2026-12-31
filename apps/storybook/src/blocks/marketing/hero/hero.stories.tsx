import type { Meta, StoryObj } from '@storybook/react-vite'
import { Hero1 as Hero1Block } from '@tc96/blocks/marketing/hero/hero-1'
import { Hero2 as Hero2Block } from '@tc96/blocks/marketing/hero/hero-2'
import {
  hero1Actions,
  hero1Announcement,
  hero1Highlights,
  hero1Media,
} from './fixtures/hero-1.tsx'
import {
  hero2Actions,
  hero2Features,
  hero2Integrations,
} from './fixtures/hero-2.tsx'
import { hero2Labels } from '@tc96/locales/pt-BR/blocks/marketing/hero'

const meta = {
  component: Hero1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: { Hero2: Hero2Block },
  title: 'Blocks/Marketing/Hero',
} satisfies Meta<typeof Hero1Block>

export default meta

export const Hero1: StoryObj<typeof Hero1Block> = {
  args: {
    actions: hero1Actions,
    announcement: hero1Announcement,
    description:
      'Blocks prontos para produção, patterns reutilizáveis e um registro para montar interfaces bem acabadas em menos tempo.',
    highlights: hero1Highlights,
    media: hero1Media,
    title: 'Interfaces de produto',
    titleAccent: 'feitas para agentes',
  },
  name: 'Hero1',
}

export const Hero2: StoryObj<typeof Hero2Block> = {
  args: {
    actions: hero2Actions,
    caption: 'Feito para a sua stack',
    description:
      'Ligue as ferramentas do seu time e dê aos agentes acesso aos serviços de que eles precisam em cada etapa do trabalho.',
    eyebrow: 'Seu ecossistema',
    features: hero2Features,
    integrations: hero2Integrations,
    title: 'Conecte as ferramentas do seu time',
  },
  name: 'Hero2',
  render: (args) => <Hero2Block labels={hero2Labels} {...args} />,
}

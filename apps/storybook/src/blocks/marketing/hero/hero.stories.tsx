import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRightIcon, HexagonIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarBrand,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarStart,
} from '@tc96/patterns'
import type { NavbarLinksItem } from '@tc96/patterns/navbar/core'
import { Button } from '@tc96/primitives/button'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { Hero1 as Hero1Block } from '@tc96/blocks/marketing/hero/hero-1'
import { Hero2 as Hero2Block } from '@tc96/blocks/marketing/hero/hero-2'
import { hero2PtBr } from '../../../vocabulary/pt-br/blocks/marketing/hero/hero-2.ts'
import { navbarPtBr } from '../../../vocabulary/pt-br/patterns/navbar.ts'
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

const meta = {
  component: Hero1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: { Hero2: Hero2Block },
  title: 'Blocks/Marketing/Hero',
} satisfies Meta<typeof Hero1Block>

export default meta

const siteMenu: NavbarLinksItem[] = [
  { href: '#produto', label: 'Produto' },
  { href: '#integracoes', label: 'Integrações' },
  { href: '#blog', label: 'Blog' },
  { href: '#precos', label: 'Preços' },
]

const siteNavbar = (
  <Navbar {...navbarPtBr}>
    <NavbarStart>
      <NavbarBrand
        href="#inicio"
        logo={<HexagonIcon className="size-5" weight="fill" />}
        name="Orbit"
      />
    </NavbarStart>
    <NavbarCenter align="start">
      <NavbarLinks items={siteMenu} />
    </NavbarCenter>
    <NavbarEnd>
      <Button render={renderAnchor('#cadastro')} size="sm">
        Começar agora
        <ArrowRightIcon aria-hidden="true" />
      </Button>
      <NavbarLinksMenu items={siteMenu} />
    </NavbarEnd>
  </Navbar>
)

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
  render: (args) => <Hero2Block {...hero2PtBr} {...args} />,
}

/** The header of a landing page: the site lays the `Navbar` pattern above the block, which brings no bar of its own. */
export const Hero1WithNavbar: StoryObj<typeof Hero1Block> = {
  args: Hero1.args,
  render: (args) => (
    <>
      {siteNavbar}
      <main>
        <Hero1Block {...args} />
      </main>
    </>
  ),
  tags: ['!dev'],
}

/** The same header over the integrations hero. */
export const Hero2WithNavbar: StoryObj<typeof Hero2Block> = {
  args: Hero2.args,
  render: (args) => (
    <>
      {siteNavbar}
      <main>
        <Hero2Block {...hero2PtBr} {...args} />
      </main>
    </>
  ),
  tags: ['!dev'],
}

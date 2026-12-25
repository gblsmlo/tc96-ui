import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlogSection1 as BlogSection1Block } from '@tc96/blocks/marketing/blog/section/blog-section-1'
import { BlogSection2 as BlogSection2Block } from '@tc96/blocks/marketing/blog/section/blog-section-2'
import { blogSection1PtBr } from '../../../../vocabulary/pt-br/blocks/marketing/blog/section/blog-section-1.ts'
import { blogSection2PtBr } from '../../../../vocabulary/pt-br/blocks/marketing/blog/section/blog-section-2.ts'
import { posts } from './fixtures/blog-section-1.ts'
import { stories } from './fixtures/blog-section-2.ts'

const meta = {
  component: BlogSection1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: { BlogSection2: BlogSection2Block },
  title: 'Blocks/Marketing/Blog/Section',
} satisfies Meta<typeof BlogSection1Block>

export default meta

export const BlogSection1: StoryObj<typeof BlogSection1Block> = {
  args: {
    description:
      'Novidades do produto, relatos de engenharia e notas de design do nosso time.',
    eyebrow: 'Blog',
    posts,
    title: 'Notícias, ideias e notas de campo',
  },
  name: 'BlogSection1',
  render: (args) => (
    <BlogSection1Block {...blogSection1PtBr} locale="pt-BR" {...args} />
  ),
}

export const BlogSection2: StoryObj<typeof BlogSection2Block> = {
  args: {
    description:
      'Notas originais sobre experiência, lançamentos e estratégia para produtos que duram.',
    eyebrow: 'Diário de campo',
    stories,
    title: 'Ideias e notas de campo.',
  },
  name: 'BlogSection2',
  render: (args) => <BlogSection2Block {...blogSection2PtBr} {...args} />,
}

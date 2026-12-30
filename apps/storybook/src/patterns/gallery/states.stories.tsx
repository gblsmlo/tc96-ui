import { DotsThreeIcon } from '@phosphor-icons/react'
import { GalleryView } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import preview from '../../../.storybook/preview'
import {
  type CollectionItem,
  collectionItems,
  createItemCollection,
} from '../collection/fixtures/default-collection'
import { FixedGalleryCanvas, galleryControls } from './gallery-fixtures'

const meta = preview.meta({
  args: {
    collection: createItemCollection(collectionItems),
    emptyMessage: 'Nenhum registro para exibir.',
    loadingAnatomy: { action: true, descriptionLines: 2 },
    loadingLabel: 'Carregando registro',
    renderRecord: (record: CollectionItem) => <RecordCard record={record} />,
  },
  component: GalleryView<CollectionItem>,
  decorators: [FixedGalleryCanvas],
  parameters: { controls: galleryControls },
  render: (args) => <GalleryView {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/States',
})

function RecordCard({ record }: Readonly<{ record: CollectionItem }>) {
  return (
    <Card className="h-full min-h-52" render={<article />}>
      <CardHeader>
        <div className="flex min-w-0 items-center justify-between gap-2">
          <Text foreground="muted" size="xs">
            Categoria
          </Text>
          <Button
            aria-label={`Ações de ${record.title}`}
            size="icon-sm"
            variant="ghost"
          >
            <DotsThreeIcon aria-hidden="true" />
          </Button>
        </div>
        <CardTitle className="truncate" render={(props) => <h2 {...props} />}>
          {record.title}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          Descrição do registro, longa o bastante para ocupar as linhas que o
          card mostra antes de cortar o texto com reticências, e mais algumas
          palavras para chegar à quarta linha do card.
        </CardDescription>
      </CardHeader>
      <Separator className="mt-auto" />
      <CardFooter className="justify-between gap-3">
        <Text foreground="muted" size="xs">
          Atualizado hoje
        </Text>
        <Text foreground="muted" size="xs">
          Ana Souza
        </Text>
      </CardFooter>
    </Card>
  )
}

/** The records are on their way; the user waits on cards of the same shape. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no record to open; the message says so. */
export const Empty = meta.story({
  args: { collection: createItemCollection([]) },
})

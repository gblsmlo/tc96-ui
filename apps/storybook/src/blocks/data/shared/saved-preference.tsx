import type { ReactNode } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import type {
  CollectionRecord,
  CollectionResource,
} from './collection-resource.ts'
import { collectionPath } from './collection-api.ts'
import {
  collectionDraftKey,
  type CollectionSettings,
  type StoredCollection,
} from './collection-storage.ts'
import { Reloadable } from './reloadable.tsx'
import { expectLoaded, freshStory } from './stored-story.ts'

const openDisplay = async () => {
  await userEvent.click(
    await screen.findByRole('button', {
      name: /^(Configurações|Exibição|Visualização)/,
    }),
  )
  return within(await screen.findByRole('menu'))
}

interface StoredStory<TArgs, TContext> {
  readonly args?: Partial<TArgs>
  readonly render?: (args: TArgs, context: TContext) => ReactNode
}

/** A test that a change of the screen, saved from the display menu, opens the next visit from the server alone. */
export const savedPreferenceStory = <
  TRecord extends CollectionRecord,
  TArgs,
  TContext,
>(
  resource: CollectionResource<TRecord>,
  changed: Partial<
    Pick<CollectionSettings, 'density' | 'groupBy' | 'layout' | 'pageSize'>
  >,
  { args, render }: StoredStory<TArgs, TContext>,
) => {
  const { definition } = resource
  const draft = collectionDraftKey(definition)
  const expectChanged = async () => {
    await expectLoaded(document.body)
    if (changed.pageSize)
      await expect(
        await screen.findByRole('combobox', { name: 'Linhas por página' }),
      ).toHaveTextContent(String(changed.pageSize))
    if (changed.density) {
      const menu = await openDisplay()
      await expect(
        menu.getByRole('menuitem', { name: /^Altura das linhas/ }),
      ).toHaveTextContent('Compacta')
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    }
  }
  return {
    ...freshStory(resource, changed),
    args,
    play: async () => {
      await expectChanged()
      await userEvent.click(
        (await openDisplay()).getByRole('menuitem', {
          name: 'Salvar preferência',
        }),
      )
      await screen.findByText('Preferência salva')
      await expect(localStorage.getItem(draft)).toBeNull()
      const saved = await fetch(collectionPath(definition.key))
      const { preference } = (await saved.json()) as StoredCollection
      await expect(preference).toMatchObject(changed)

      await userEvent.click(
        screen.getByRole('button', { name: 'Recarregar a página' }),
      )
      await expectChanged()
    },
    render: (props: TArgs, context: TContext) => (
      <Reloadable>{render?.(props, context)}</Reloadable>
    ),
  }
}

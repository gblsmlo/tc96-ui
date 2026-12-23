import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Badge,
  Button,
  PageFrame,
  RecordDialogForm,
  ScrollArea,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import {
  createWorkspace,
  updateOrganization,
  updateWorkspace,
} from '../../api/settings.ts'
import { formatRange } from '../../domain/format.ts'
import { financialMonthOf, startDayOf } from '../../domain/months.ts'
import type { Workspace } from '../../domain/types.ts'
import {
  useCanManage,
  useCanWrite,
  useChangeWorkspace,
} from '../../shell/session.tsx'
import {
  organizationKindLabels,
  workspaceKindLabels,
} from '../../vocabulary.ts'
import { HomeSection } from './home-section.tsx'
import {
  nameSchema,
  sharePreview,
  splitInputOf,
  splitSchema,
  splitValuesOf,
} from './schemas.ts'
import { useWorkspaces } from './use-workspaces.ts'

type Naming =
  | { type: 'new-workspace' }
  | { type: 'organization' }
  | { type: 'workspace'; workspace: Workspace }

export function PageWorkspaces() {
  const { change, error, save, session } = useWorkspaces()
  const { members, organization, person, today, workspaceId, workspaces } =
    session
  const canManage = useCanManage()
  const canWrite = useCanWrite()
  const changeWorkspace = useChangeWorkspace()
  const [naming, setNaming] = useState<Naming | null>(null)
  const [editingSplit, setEditingSplit] = useState(false)
  const [turningFamily, setTurningFamily] = useState(false)
  const home = workspaces.find(({ kind }) => kind === 'home')
  const failure = error ?? changeWorkspace.error

  const namingTexts = {
    'new-workspace': { submit: 'Criar workspace', title: 'Novo workspace' },
    organization: { title: 'Renomear organização' },
    workspace: { title: 'Renomear workspace' },
  }
  const currentName = () => {
    if (naming?.type === 'organization') return organization.name
    return naming?.type === 'workspace' ? naming.workspace.name : ''
  }

  return (
    <PageFrame
      header={
        failure ? (
          <Text
            className="mx-auto w-full max-w-2xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            {failure.message}
          </Text>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-1 pb-6">
          <SettingsSection
            header={
              <SettingsSectionHeader>
                <SettingsSectionTitle>Organização</SettingsSectionTitle>
                <SettingsSectionDescription>
                  Quem divide o app.
                </SettingsSectionDescription>
              </SettingsSectionHeader>
            }
          >
            <SettingsRow
              description={organizationKindLabels[organization.kind]}
              endSlot={
                canManage ? (
                  <Button
                    onClick={() => setNaming({ type: 'organization' })}
                    size="sm"
                    variant="ghost"
                  >
                    Renomear organização
                  </Button>
                ) : undefined
              }
              title={organization.name}
            />
            {organization.kind === 'solo' && canManage ? (
              <SettingsRow
                description="Cria a casa, para dividir as despesas com outras pessoas."
                endSlot={
                  <Button
                    onClick={() => setTurningFamily(true)}
                    size="sm"
                    variant="outline"
                  >
                    Transformar em família
                  </Button>
                }
                title="Dividir com alguém"
              />
            ) : null}
          </SettingsSection>

          <SettingsSection
            header={
              <SettingsSectionHeader
                actions={
                  canWrite ? (
                    <Button
                      onClick={() => setNaming({ type: 'new-workspace' })}
                      size="sm"
                    >
                      Novo workspace
                    </Button>
                  ) : undefined
                }
              >
                <SettingsSectionTitle>Seus workspaces</SettingsSectionTitle>
                <SettingsSectionDescription>
                  Cada um tem contas, cartões e orçamento próprios.
                </SettingsSectionDescription>
              </SettingsSectionHeader>
            }
          >
            {workspaces.map((workspace) => {
              const { id, kind, name } = workspace
              const month = financialMonthOf(
                today,
                startDayOf(workspace, person),
              )
              const renames = kind === 'home' ? canManage && canWrite : canWrite
              return (
                <SettingsRow
                  description={
                    <span className="tabular-nums">
                      {workspaceKindLabels[kind]} ·{' '}
                      {kind === 'home' ? 'da família' : 'sua'} · mês atual:{' '}
                      {formatRange(month)}
                    </span>
                  }
                  endSlot={
                    <>
                      {renames ? (
                        <Button
                          aria-label={`Renomear ${name}`}
                          onClick={() =>
                            setNaming({ type: 'workspace', workspace })
                          }
                          size="sm"
                          variant="ghost"
                        >
                          Renomear
                        </Button>
                      ) : null}
                      {id === workspaceId ? (
                        <Badge variant="secondary">Atual</Badge>
                      ) : (
                        <Button
                          aria-label={`Usar ${name}`}
                          onClick={() => changeWorkspace.mutate(id)}
                          size="sm"
                          variant="outline"
                        >
                          Usar
                        </Button>
                      )}
                    </>
                  }
                  key={id}
                  title={name}
                />
              )
            })}
          </SettingsSection>

          {home ? (
            <HomeSection
              home={home}
              members={members}
              onChangeStartDay={
                canManage
                  ? (monthStartDay) =>
                      change(() => updateWorkspace(home.id, { monthStartDay }))
                  : undefined
              }
              onEditSplit={canManage ? () => setEditingSplit(true) : undefined}
              today={today}
            />
          ) : null}
        </div>
      </ScrollArea>

      {naming ? (
        <RecordDialogForm
          defaultValues={{ title: currentName() }}
          onCreate={({ title }) =>
            save(() => {
              if (naming.type === 'organization')
                return updateOrganization({ name: title })
              return naming.type === 'workspace'
                ? updateWorkspace(naming.workspace.id, { name: title })
                : createWorkspace(title)
            })
          }
          onOpenChange={(open) => {
            if (!open) setNaming(null)
          }}
          open
          schema={nameSchema}
          texts={namingTexts[naming.type]}
        />
      ) : null}

      {home?.split && editingSplit ? (
        <RecordDialogForm
          defaultValues={splitValuesOf(home.split, members)}
          layout="row"
          locale="pt-BR"
          onCreate={(values) =>
            save(() =>
              updateWorkspace(home.id, {
                split: splitInputOf(values, members),
              }),
            )
          }
          onOpenChange={setEditingSplit}
          open
          schema={splitSchema(members)}
        >
          {(values) => (
            <ul
              aria-label="Prévia da divisão"
              className="flex flex-wrap gap-x-4 gap-y-1"
            >
              {sharePreview(splitInputOf(values, members)).map(
                ({ part, personId }) => (
                  <li key={personId}>
                    <Text className="tabular-nums" size="sm">
                      {members.find(({ id }) => id === personId)?.name}: {part}
                    </Text>
                  </li>
                ),
              )}
            </ul>
          )}
        </RecordDialogForm>
      ) : null}

      <AlertDialog onOpenChange={setTurningFamily} open={turningFamily}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Transformar em família?</AlertDialogTitle>
            <AlertDialogDescription>
              A casa é criada e você passa a poder convidar pessoas. Uma família
              não volta a ser solo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() =>
                change(() => updateOrganization({ kind: 'family' }))
              }
              render={<Button size="sm" />}
            >
              Criar a casa
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </PageFrame>
  )
}

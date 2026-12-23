import { http, HttpResponse } from 'msw/http'
import type { GoalDetails, NewContribution } from '../../api/goals.ts'
import { goalProgress } from '../../domain/goals.ts'
import type { Contribution, Goal } from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireOpenMonth,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { notify } from '../notify.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const path = '/api/workspaces/:workspaceId/goals'

const isDay = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

const requireGoal = ({ workspace }: InWorkspace, goalId: unknown) =>
  requireFound(
    store.goals.find(
      ({ id, workspaceId }) => id === goalId && workspaceId === workspace.id,
    ),
    'Meta não encontrada.',
  )

function detailsFrom(body: GoalDetails, current?: Goal): GoalDetails {
  const name = body.name?.trim()
  const { dueOn, targetCents } = body
  if (!name) throw refusal(422, 'Informe o nome da meta.')
  if (!Number.isInteger(targetCents) || targetCents <= 0)
    throw refusal(422, 'Informe um valor alvo maior que zero.')
  if (!isDay(dueOn)) throw refusal(422, 'Informe o prazo da meta.')
  // A late goal keeps its date until the person chooses another one.
  if (dueOn !== current?.dueOn && dueOn < today)
    throw refusal(422, 'O prazo não pode ser no passado.')
  return { dueOn, name, targetCents }
}

/** Who may set money aside: the people who write in this workspace. */
const contributorsOf = ({ organization, workspace }: InWorkspace) =>
  store.members
    .filter(
      ({ organizationId, personId, role }) =>
        organizationId === organization.id &&
        role !== 'viewer' &&
        (workspace.ownerId === null || workspace.ownerId === personId),
    )
    .map(({ personId }) => personId)

export const goalHandlers = [
  http.get(path, ({ params }) => {
    const { workspace } = requireWorkspace(params)
    const goals = store.goals
      .filter(({ workspaceId }) => workspaceId === workspace.id)
      .map((goal) => ({ ...goal, progress: goalProgress(goal, today) }))
      .toSorted(
        (a, b) =>
          Number(a.progress.status === 'reached') -
            Number(b.progress.status === 'reached') ||
          a.dueOn.localeCompare(b.dueOn),
      )
    return HttpResponse.json({
      accounts: store.accounts.filter(
        ({ workspaceId }) => workspaceId === workspace.id,
      ),
      goals,
    })
  }),
  http.post(path, async ({ params, request }) => {
    const { workspace } = requireWritable(params)
    const goal: Goal = {
      ...detailsFrom((await request.json()) as GoalDetails),
      contributions: [],
      id: crypto.randomUUID(),
      workspaceId: workspace.id,
    }
    store.goals.push(goal)
    return HttpResponse.json(goal, { status: 201 })
  }),
  http.patch(`${path}/:goalId`, async ({ params, request }) => {
    const access = requireWritable(params)
    const goal = requireGoal(access, params.goalId)
    Object.assign(
      goal,
      detailsFrom((await request.json()) as GoalDetails, goal),
    )
    return HttpResponse.json(goal)
  }),
  http.delete(`${path}/:goalId`, ({ params }) => {
    const access = requireWritable(params)
    const goal = requireGoal(access, params.goalId)
    // The closing that sent its surplus here would point to nothing.
    if (goal.contributions.some(({ fromClosingMonth }) => fromClosingMonth))
      return refusal(
        409,
        'Esta meta recebeu a sobra de um mês fechado. Reabra o mês antes de excluir a meta.',
      )
    store.goals = store.goals.filter((other) => other !== goal)
    return HttpResponse.json(null)
  }),
  http.post(`${path}/:goalId/contributions`, async ({ params, request }) => {
    const access = requireWritable(params)
    const goal = requireGoal(access, params.goalId)
    const { accountId, amountCents, date, personId } =
      (await request.json()) as NewContribution
    if (!Number.isInteger(amountCents) || amountCents <= 0)
      return refusal(422, 'Informe um valor maior que zero.')
    if (
      !store.accounts.some(
        ({ archived, id, workspaceId }) =>
          !archived && id === accountId && workspaceId === access.workspace.id,
      )
    )
      return refusal(422, 'Escolha a conta que guarda o dinheiro.')
    if (!contributorsOf(access).includes(personId))
      return refusal(422, 'Escolha quem está guardando.')
    if (!isDay(date)) return refusal(422, 'Informe a data.')
    if (date > today) return refusal(422, 'A data não pode ser no futuro.')
    requireOpenMonth(access, date)

    const contribution: Contribution = {
      accountId,
      amountCents,
      date,
      fromClosingMonth: null,
      id: crypto.randomUUID(),
      personId,
    }
    const before = goalProgress(goal, today).status
    goal.contributions.push(contribution)
    if (before !== 'reached' && goalProgress(goal, today).status === 'reached')
      notify(access.workspace, {
        description: `A meta ${goal.name} chegou ao valor planejado.`,
        event: 'goal_reached',
        href: '/goals',
        title: 'Meta alcançada',
      })
    return HttpResponse.json(contribution, { status: 201 })
  }),
  http.delete(`${path}/:goalId/contributions/:contributionId`, ({ params }) => {
    const access = requireWritable(params)
    const goal = requireGoal(access, params.goalId)
    const contribution = requireFound(
      goal.contributions.find(({ id }) => id === params.contributionId),
      'Aporte não encontrado.',
    )
    if (contribution.fromClosingMonth)
      return refusal(
        409,
        'Este aporte veio do fechamento de um mês. Reabra o mês para desfazer.',
      )
    requireOpenMonth(access, contribution.date)
    goal.contributions = goal.contributions.filter(
      (other) => other !== contribution,
    )
    return HttpResponse.json(null)
  }),
]

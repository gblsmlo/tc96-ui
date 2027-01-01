import { describe, expect, test } from 'bun:test'
import { join } from 'node:path'
import { Glob } from 'bun'
import {
  agentPageLabels,
  resolveFlowPageLabels,
  workflowPageLabels,
} from '@tc96/blocks/application/flow/shared/labels'
import {
  recordDialogCalendarDisplayLabels,
  recordDialogCalendarMessages,
} from '@tc96/blocks/records/shared/record-dialog/calendar-labels'
import { defaultCampaignPeriodRecordDialogLabels } from '@tc96/blocks/records/shared/record-dialog/campaign-labels'
import { defaultRecordDialogDocumentLabels } from '@tc96/blocks/records/shared/record-dialog/document-labels'
import {
  financeRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '@tc96/blocks/records/shared/record-dialog/finance-labels'
import { defaultRecordDialogNoteLabels } from '@tc96/blocks/records/shared/record-dialog/note-labels'
import { recordDialogTaskDisplayLabels } from '@tc96/blocks/records/shared/record-dialog/task-labels'
import { recordDialogWeblinkFields } from '@tc96/blocks/records/shared/record-dialog/weblink-labels'
import {
  defaultRecordSingleHeadingLabels,
  defaultRecordSingleLabels,
} from '@tc96/blocks/records/shared/record-single/labels'
import { defaultContactProposalLabels } from '@tc96/blocks/widgets/crm-widget/shared/contact-proposal-labels'
import { placeholdersOf, sampleOf, textsByPath, textsOf } from './coverage'

const blocks = join(import.meta.dir, '../../blocks/src')

/** English sets that no numbered constant of a block exports, by the name of the block that shows them. */
const unnumbered: Readonly<Record<string, object>> = {
  crmWidget6Labels: defaultContactProposalLabels,
  flow1Labels: resolveFlowPageLabels(workflowPageLabels),
  flow2Labels: resolveFlowPageLabels(agentPageLabels),
  recordDialogCalendar1DisplayLabels: recordDialogCalendarDisplayLabels,
  recordDialogCalendar1Labels: recordDialogCalendarMessages,
  recordDialogCampaigns1Labels: defaultCampaignPeriodRecordDialogLabels,
  recordDialogCampaigns2Labels: defaultCampaignPeriodRecordDialogLabels,
  recordDialogDocuments1Labels: defaultRecordDialogNoteLabels,
  recordDialogDocuments2Labels: defaultRecordDialogDocumentLabels,
  recordDialogDocuments3Labels: recordDialogWeblinkFields,
  recordDialogFinanceDisplayLabels: financeRecordDialogDisplayLabels,
  recordDialogFinanceLabels: resolveFinanceRecordDialogLabels(),
  recordDialogTasks1DisplayLabels: recordDialogTaskDisplayLabels,
  recordSingleCampaign1Labels: defaultRecordSingleLabels,
  recordSingleCrm2Labels: defaultRecordSingleHeadingLabels,
  recordSingleFinance2Labels: defaultRecordSingleHeadingLabels,
  recordSingleFinance3Labels: defaultRecordSingleHeadingLabels,
  recordSingleTask1Labels: defaultRecordSingleLabels,
}

/** Sets of the blocks that are only a story, which have no English to compare with. */
const storyOnly: ReadonlySet<string> = new Set([
  'agentMemory1Labels',
  'agentMemory2Labels',
  'agentMemory3Labels',
  'agentModel1Labels',
  'agentTeams1Labels',
  'agentTools1Labels',
  'agentTools2Labels',
  'agents1Texts',
  'agents2Texts',
  'agentsSummary1Texts',
  'approval1Labels',
  'blogSection1Labels',
  'blogSection2Labels',
  'campaignWidget1Labels',
  'campaignWidget2Labels',
  'campaigns1Texts',
  'campaigns2Texts',
  'campaigns3Texts',
  'changelog1Labels',
  'chatConversation1Labels',
  'chatConversation2Labels',
  'commentEmail1Labels',
  'confirmationEmail1Labels',
  'contentEditor1Labels',
  'contentEditor2Labels',
  'crmSummary1Texts',
  'customerConversation1Labels',
  'customerConversation1Texts',
  'customerConversation2Labels',
  'customerConversation2Texts',
  'dashboard1Texts',
  'dashboard2Texts',
  'dashboard3Texts',
  'deliveryWidget1Labels',
  'deliveryWidget2Labels',
  'financeSummary1Texts',
  'financeSummary2Texts',
  'financeSummary3Texts',
  'gamificationWidget1Labels',
  'gamificationWidget2Labels',
  'gamificationWidget3Labels',
  'gamificationWidget4Labels',
  'gamificationWidget5Labels',
  'gamificationWidget6Labels',
  'hero2Labels',
  'hero3Labels',
  'hero4Labels',
  'hero5Labels',
  'inbox1Texts',
  'inventory1Texts',
  'inviteEmail1Labels',
  'jobs1Labels',
  'kpiWidget1Labels',
  'legalSummary1Texts',
  'mailing1Labels',
  'modules1Texts',
  'notificationEmail1Labels',
  'onboarding1Labels',
  'onboarding2Labels',
  'onboardingInviteLabels',
  'passwordEmail1Labels',
  'passwordEmail2Labels',
  'productivityWidget1Labels',
  'productivityWidget2Labels',
  'productivityWidget3Labels',
  'productivityWidget4Labels',
  'productivityWidget5Labels',
  'productivityWidget6Labels',
  'productivityWidget7Labels',
  'projectStart1Labels',
  'projectWidget1Labels',
  'projectWidget2Labels',
  'projectsQueueTexts',
  'projectsSummary1Texts',
  'projectsTasksTexts',
  'revenue1Texts',
  'revenue2Texts',
  'revenueWidget1Labels',
  'runtimes1Texts',
  'settingsAccount1Labels',
  'settingsAccount2Labels',
  'settingsAccount3Labels',
  'settingsAccount4Labels',
  'settingsAccount5Labels',
  'settingsAccount6Labels',
  'settingsAgent1Labels',
  'settingsAgent2Labels',
  'settingsAgent3Labels',
  'settingsAgent4Labels',
  'settingsAgent5Labels',
  'settingsAgent6Labels',
  'settingsAgent7Labels',
  'settingsAgent8Labels',
  'settingsAgent9Labels',
  'settingsCatalog10Labels',
  'settingsCatalog1Labels',
  'settingsCatalog2Labels',
  'settingsCatalog3Labels',
  'settingsCatalog4Labels',
  'settingsCatalog5Labels',
  'settingsCatalog6Labels',
  'settingsCatalog7Labels',
  'settingsCatalog8Labels',
  'settingsCatalog9Labels',
  'settingsIntegration1Labels',
  'settingsIntegration2Labels',
  'settingsIntegration3Labels',
  'settingsIntegration4Labels',
  'settingsIntegration5Labels',
  'settingsIntegration6Labels',
  'settingsIntegration7Labels',
  'settingsIntegration8Labels',
  'settingsIntegration9Labels',
  'settingsModule1Labels',
  'settingsNotificationChannel1Labels',
  'settingsNotificationChannel2Labels',
  'settingsPreference1Labels',
  'settingsPreference2Labels',
  'settingsPreference3Labels',
  'settingsPreference4Labels',
  'settingsRolePermission1Labels',
  'settingsSecurity1Labels',
  'settingsSecurity2Labels',
  'settingsSecurity3Labels',
  'settingsWorkspace1Labels',
  'settingsWorkspace2Labels',
  'settingsWorkspace3Labels',
  'shortcuts1Labels',
  'support1Texts',
  'support2Texts',
  'taskEmail1Labels',
  'taskEmail2Labels',
  'tasksSummary1Texts',
  'team1Texts',
  'team2Texts',
  'teamInvite1Labels',
  'teamWidget1Labels',
])

const isTextSet = (value: unknown): value is object =>
  typeof value === 'object' && value !== null

async function exportsOf(folder: string, pattern: string) {
  const files = [...new Glob(pattern).scanSync(folder)].sort()
  const modules = await Promise.all(
    files.map((file) => import(join(folder, file))),
  )
  return modules.flatMap((module) => Object.entries(module))
}

const nameOf = (name: string) =>
  name
    .replace(/^default(.)/, (_, first: string) => first.toLowerCase())
    .replace(/(Definition|Schemas?)$/, 'Texts')

/** The texts of every block that has a number, by the name its translation takes. */
async function englishTexts() {
  const sets = new Map<string, Map<string, unknown>>()
  for (const [name, value] of [
    ...(await exportsOf(blocks, '*/*/*/index.ts')),
    ...(await exportsOf(blocks, '*/*/*/labels.ts')),
  ]) {
    if (!isTextSet(value) || !/\d/.test(name)) continue
    const texts = /(Definition|Schemas?)$/.test(name)
      ? textsOf(value)
      : name.endsWith('Labels')
        ? value
        : {}
    if (Object.keys(texts).length > 0)
      sets.set(nameOf(name), textsByPath(texts))
  }
  for (const [name, texts] of Object.entries(unnumbered))
    sets.set(name, textsByPath(texts))
  return sets
}

/** A language may need a plural where English has one text, and the reverse. */
const singular = (path: string) => path.replace(/\.(one|other)$/, '')

const paths = (texts: Map<string, unknown>) => [
  ...new Set([...texts.keys()].map(singular)),
]

/** The words of a text without its placeholders and the sample values, or nothing for symbols, keys and numbers. */
const wordsOf = (text: string) => {
  const words = text
    .split(' | ')[0]
    .replace(/\{\w+\}|Alfa|Beta|Gama|undefined/g, '')
    .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')
  return /\p{L}{2,}/u.test(words) ? words : ''
}

const english = await englishTexts()

type Language = 'pt-BR'

const languages: Language[] = ['pt-BR']

/** Texts equal in both languages: names, codes, symbols and the words Portuguese took from English. */
const sameInEnglish: Readonly<Record<Language, ReadonlySet<string>>> = {
  'pt-BR': new Set([
    'Backlog',
    'Boleto',
    'CNPJ',
    'CPF',
    'DJEN',
    'DataJud',
    'Federal',
    'Final',
    'Google',
    'Google Ads',
    'ID',
    'Instagram',
    'Landing page',
    'Lead',
    'Leads',
    'Link',
    'LinkedIn',
    'Meta',
    'Newsletter',
    'OAB',
    'Online',
    'Original',
    'PDF',
    'Pix',
    'Runtime',
    'STF',
    'Skills',
    'Status',
    'Tag',
    'Tags',
    'TikTok',
    'Total',
    'URL',
    'VIP',

    'Weblink',
    'Weblinks',
    'WhatsApp',
    'https',
    'item',
    'lead',
    'leads',
    'tag',
    'tags',
  ]),
}

describe.each(languages)('blocks in %s', (language) => {
  const load = async () =>
    new Map(
      (
        await exportsOf(
          join(import.meta.dir, language, 'blocks'),
          '**/!(shared)/*.ts',
        )
      )
        .filter(([name, value]) => isTextSet(value) && !storyOnly.has(name))
        .map(([name, value]) => [name, textsByPath(value)]),
    )

  test('has the texts of every block, and no other', async () => {
    expect([...(await load()).keys()].sort()).toEqual(
      [...english.keys()].sort(),
    )
  })

  test('has every text of each block, and no other', async () => {
    const texts = await load()
    const wrong = [...english].flatMap(([name, source]) => {
      const translated = paths(texts.get(name) ?? new Map())
      const original = paths(source)
      return [
        ...original
          .filter((path) => !translated.includes(path))
          .map((path) => `missing ${name}.${path}`),
        ...translated
          .filter((path) => !original.includes(path))
          .map((path) => `unknown ${name}.${path}`),
      ]
    })
    expect(wrong).toEqual([])
  })

  test('keeps the placeholders of each text', async () => {
    const texts = await load()
    const broken = [...english].flatMap(([name, source]) =>
      [...source]
        .filter(([path, text]) => {
          const translated = texts.get(name)?.get(path)
          return (
            typeof text === 'string' &&
            translated !== undefined &&
            placeholdersOf(text).join() !==
              placeholdersOf(String(translated)).join()
          )
        })
        .map(([path]) => `${name}.${path}`),
    )
    expect(broken).toEqual([])
  })

  test('leaves no text in English', async () => {
    const texts = await load()
    const same = [...english].flatMap(([name, source]) =>
      [...source]
        .filter(([path]) => !path.endsWith('.id'))
        .map(([path, text]) => [sampleOf(text), texts.get(name)?.get(path)])
        .filter(([text, translated]) => sampleOf(translated) === text)
        .map(([text]) => wordsOf(text as string))
        .filter((text) => text !== ''),
    )
    expect([...new Set(same)].sort()).toEqual(
      [...sameInEnglish[language]].sort(),
    )
  })
})

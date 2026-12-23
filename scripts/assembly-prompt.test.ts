import { expect, test } from 'bun:test'
import { defaultConfig } from '../packages/registry/src/manifest'
import { renderPrompt } from '../packages/registry/src/prompt'
import { buildPrompt, collectPrompt } from './assembly-prompt'

test('the prompt the registry ships renders as the script prints it', async () => {
  const shipped = JSON.parse(JSON.stringify(await collectPrompt('login-6')))
  expect(renderPrompt(shipped, defaultConfig, 'tc96-mono defaults')).toBe(
    (await buildPrompt('login-6')).prompt,
  )
})

test('a block in its entity folder keeps the shared folder and the family of its group', async () => {
  const { prompt } = await buildPrompt('login-6')
  expect(prompt).toContain("auth/login/login-6/` and its group's `shared/`")
  expect(prompt).toContain(
    '`login-6`, `signup-6`, `reset-password-6`, `forgot-password-6`, `magic-link-6` mount the same `AuthSplitLayout`',
  )
  expect((await buildPrompt('tasks-1')).prompt).not.toContain('mount the same')
})

test('a consumer prompt never names the Storybook or its stories', async () => {
  for (const item of ['login-6', 'checklist'] as const)
    expect((await buildPrompt(item)).prompt).not.toMatch(
      /\bstor(?:y|ies)\b|storybook/i,
    )
})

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

test('a block keeps the shared folder and the family of its category', async () => {
  const { prompt } = await buildPrompt('login-6')
  expect(prompt).toContain(
    "auth/login/login-6/` and its group's or category's `shared/`",
  )
  expect(prompt).toContain(
    '`forgot-password-6`, `login-6`, `magic-link-6`, `reset-password-6`, `signup-6` mount the same `AuthSplitLayout`',
  )
  expect((await buildPrompt('tasks-2')).prompt).not.toContain('mount the same')
})

test('a consumer prompt never names the Storybook or its stories', async () => {
  for (const item of ['login-6', 'checklist'] as const)
    expect((await buildPrompt(item)).prompt).not.toMatch(
      /\bstor(?:y|ies)\b|storybook/i,
    )
})

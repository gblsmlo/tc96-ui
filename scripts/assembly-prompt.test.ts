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

test('a consumer prompt never names the Storybook or its stories', async () => {
  for (const item of ['login-6', 'checklist'])
    expect((await buildPrompt(item)).prompt).not.toMatch(
      /\bstor(?:y|ies)\b|storybook/i,
    )
})

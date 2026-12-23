import { http, HttpResponse } from 'msw/http'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { worker } from '../mocks/browser.ts'
import { holdResponse } from './held-response.ts'
import { renderApp } from './render-app.tsx'

const signIn = async () => {
  await page.getByLabelText('E-mail').fill('marina@tc96.example')
  await page.getByRole('textbox', { name: 'Senha' }).fill('segredo-123')
  await userEvent.keyboard('{Enter}')
}

describe('PageLogin', () => {
  const submit = () => page.getByRole('button', { name: 'Entrar' })

  test('keeps the form busy while the session is being opened', async () => {
    const held = holdResponse()
    worker.use(http.post('/api/session', held.resolver))
    const { router } = renderApp('/login')
    await signIn()
    await expect.element(submit()).toHaveAttribute('aria-disabled', 'true')
    held.release()
    await expect.poll(() => router.state.location.pathname).toBe('/tasks')
  })

  test('says that the sign in failed and stays', async () => {
    worker.use(
      http.post('/api/session', () => HttpResponse.json(null, { status: 401 })),
    )
    const { router } = renderApp('/login')
    await signIn()
    await expect
      .element(page.getByRole('alert'))
      .toHaveTextContent('Não foi possível entrar. Tente de novo.')
    expect(router.state.location.pathname).toBe('/login')
  })
})

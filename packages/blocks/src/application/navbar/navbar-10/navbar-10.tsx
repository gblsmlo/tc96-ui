'use client'

import { CubeIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarCenter,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBrand } from '@tc96/patterns/navbar/composition/navbar-brand/navbar-brand'
import { NavbarSwitcher } from '@tc96/patterns/navbar/composition/navbar-switcher/navbar-switcher'
import { NavbarUserMenu } from '@tc96/patterns/navbar/composition/navbar-user-menu/navbar-user-menu'
import { Button } from '@tc96/primitives/button'
import { Group } from '@tc96/primitives/group'
import { Input } from '@tc96/primitives/input'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Separator } from '@tc96/primitives/separator'
import type { FormEvent, ReactElement } from 'react'
import { defaultNavbar10Labels } from './labels'
import type { Navbar10Method, Navbar10Props } from './types'

const methods: Navbar10Method[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']

const methodItems = methods.map((method) => ({ label: method, value: method }))

/**
 * API console header with a logo, a service switcher, a request bar (method
 * select, path input and send button) and an account menu. It assembles the
 * `navbar` pattern and never sends the request itself.
 */
export function Navbar10({
  labels: labelsProp,
  logo,
  menu,
  method,
  name,
  onMethodChange,
  onPathChange,
  onSend,
  onServiceChange,
  path,
  sending = false,
  service,
  services = [],
  user,
}: Readonly<Navbar10Props>): ReactElement {
  const labels = { ...defaultNavbar10Labels, ...labelsProp }
  const activeService = services.find((item) => item.id === service)
  const showMethod = method !== undefined && onMethodChange !== undefined
  const showPath = path !== undefined && onPathChange !== undefined

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    onSend?.({ method: method ?? 'GET', path: path ?? '' })
  }

  return (
    <Navbar labels={{ account: labels.account }}>
      <NavbarStart>
        <NavbarBrand logo={logo} name={name} />
        {activeService && onServiceChange ? (
          <>
            <Separator className="h-6" orientation="vertical" />
            <NavbarSwitcher
              groups={[{ label: labels.service, options: services }]}
              icon={<CubeIcon aria-hidden="true" />}
              label={labels.serviceTrigger(activeService.label)}
              onValueChange={onServiceChange}
              value={activeService.id}
            />
          </>
        ) : null}
      </NavbarStart>
      {onSend ? (
        <NavbarCenter align="end">
          <form
            aria-label={labels.request}
            className="flex min-w-0 max-w-xl flex-1"
            onSubmit={submit}
          >
            <Group className="w-full min-w-0">
              {showMethod ? (
                <Select
                  items={methodItems}
                  onValueChange={(next) => {
                    if (next) onMethodChange(next as Navbar10Method)
                  }}
                  value={method}
                >
                  <SelectTrigger
                    aria-label={labels.method}
                    className="w-28 shrink-0 min-w-0 font-mono"
                    size="sm"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopup>
                    {methodItems.map((item) => (
                      <SelectItem
                        className="font-mono"
                        key={item.value}
                        value={item.value}
                      >
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              ) : null}
              {showPath ? (
                <Input
                  aria-label={labels.path}
                  autoCapitalize="off"
                  autoComplete="off"
                  className="min-w-0 flex-1 font-mono"
                  onChange={(event) => onPathChange(event.target.value)}
                  placeholder={labels.pathPlaceholder}
                  size="sm"
                  spellCheck={false}
                  type="text"
                  value={path}
                />
              ) : null}
              <Button disabled={sending} size="sm" type="submit">
                {labels.send}
              </Button>
            </Group>
          </form>
        </NavbarCenter>
      ) : null}
      <NavbarEnd>
        {user ? (
          <NavbarUserMenu
            user={{
              avatarUrl: user.image,
              email: user.email,
              name: user.name,
            }}
          >
            {menu}
          </NavbarUserMenu>
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}

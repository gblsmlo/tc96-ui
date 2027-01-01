import { CheckCircleIcon, CircleIcon, TrashIcon } from '@phosphor-icons/react'
import {
  onboarding1Labels,
  onboarding2Labels,
  onboardingInviteLabels,
} from '@tc96/locales/pt-BR/blocks/application/onboarding'
import { List } from '@tc96/patterns'
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@tc96/primitives/accordion'
import { Button } from '@tc96/primitives/button'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Frame, FrameFooter, FramePanel } from '@tc96/primitives/frame'
import { Grid } from '@tc96/primitives/grid'
import { Input } from '@tc96/primitives/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@tc96/primitives/input-group'
import { Meter } from '@tc96/primitives/meter'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import preview from '../../../../.storybook/preview'
import { defaultInviteRole } from './fixtures/onboarding-1.ts'
import {
  account,
  addressPrefix,
  organization,
} from './fixtures/onboarding-2.ts'

/** The first setup of an organization: its data, the account of the person and the members. */
const meta = preview.meta({
  component: Form,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Application/Onboarding',
})

type Invite = { email: string; role: string }

const inviteRoles = Object.entries(onboardingInviteLabels.roles).map(
  ([value, label]) => ({ label, value }),
)

/** Tells the button that adds an e-mail from the one that moves on, since both submit the same form. */
const isInvite = (event: Event) =>
  event instanceof SubmitEvent &&
  event.submitter?.getAttribute('value') === 'invite'

function SetupSteps({
  current,
  label,
  steps,
  value,
  valueText,
}: Readonly<{
  current: string | null
  label: string
  steps: readonly { id: string; label: string }[]
  value: number
  valueText: string
}>) {
  return (
    <Stack className="w-full">
      <Meter
        aria-label={label}
        getAriaValueText={() => valueText}
        max={steps.length}
        segments={steps.length}
        size="sm"
        value={value}
        variant="segmented"
      />
      <Grid columns={3} gap="1" render={<ol />}>
        {steps.map((step) => (
          <Text
            aria-current={step.id === current ? 'step' : undefined}
            foreground={step.id === current ? 'base' : 'muted'}
            key={step.id}
            render={<li />}
            size="xs"
          >
            {step.label}
          </Text>
        ))}
      </Grid>
    </Stack>
  )
}

function InviteMembers({
  email,
  emailRef,
  members,
  name,
  onEmailChange,
  onMembersChange,
  size,
}: Readonly<{
  email: string
  emailRef: RefObject<HTMLElement | null>
  members: Invite[]
  name: ReactNode
  onEmailChange: (email: string) => void
  onMembersChange: (members: Invite[]) => void
  size?: 'default' | 'lg'
}>) {
  return (
    <>
      <Field
        name="email"
        validate={(value) =>
          members.some((member) => member.email === value)
            ? onboardingInviteLabels.alreadyInvited
            : null
        }
      >
        {name}
        <Stack className="w-full" direction="row">
          <Input
            aria-label={name ? undefined : onboardingInviteLabels.email}
            autoComplete="off"
            onValueChange={onEmailChange}
            placeholder={onboardingInviteLabels.emailPlaceholder}
            ref={(element: HTMLElement | null) => {
              emailRef.current = element
            }}
            required={members.length === 0}
            size={size}
            type="email"
            value={email}
          />
          <Button size={size} type="submit" value="invite" variant="outline">
            {onboardingInviteLabels.invite}
          </Button>
        </Stack>
        <FieldError />
      </Field>
      {members.length > 0 ? (
        <Stack
          gap="0"
          render={<ul aria-label={onboardingInviteLabels.invited} />}
        >
          {members.map((member) => (
            <List
              actions={
                <>
                  <Select
                    items={inviteRoles}
                    onValueChange={(role) =>
                      onMembersChange(
                        members.map((item) =>
                          item === member && role ? { ...item, role } : item,
                        ),
                      )
                    }
                    value={member.role}
                  >
                    <SelectTrigger
                      aria-label={onboardingInviteLabels.roleOf(member.email)}
                      className="w-36"
                      size="sm"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectPopup
                      listProps={{
                        'aria-label': onboardingInviteLabels.roleOf(
                          member.email,
                        ),
                      }}
                    >
                      {inviteRoles.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                  <Button
                    aria-label={onboardingInviteLabels.remove(member.email)}
                    onClick={() => {
                      onMembersChange(members.filter((item) => item !== member))
                      emailRef.current?.focus()
                    }}
                    size="icon-sm"
                    variant="destructive-outline"
                  >
                    <TrashIcon aria-hidden="true" />
                  </Button>
                </>
              }
              key={member.email}
              render={<li />}
              title={member.email}
              variant="grouped"
            />
          ))}
        </Stack>
      ) : null}
    </>
  )
}

/** For someone who has just signed up, often on a phone: one question on each screen, and nothing else. */
export const Onboarding1 = meta.story({
  name: 'Onboarding1',
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const steps = ['organization', 'name', 'members'] as const
    const [position, setPosition] = useState(0)
    const [answers, setAnswers] = useState({ name: '', organization: '' })
    const [email, setEmail] = useState('')
    const [members, setMembers] = useState<Invite[]>([])
    const titleId = useId()
    const focusTarget = useRef<HTMLElement>(null)
    const moved = useRef(false)
    const step = steps[position]

    useEffect(() => {
      if (moved.current) focusTarget.current?.focus()
    }, [position])

    function setFocusTarget(element: HTMLElement | null) {
      focusTarget.current = element
    }

    function move(next: number) {
      moved.current = true
      setPosition(next)
    }

    function submit(event: Event) {
      if (step === 'members' && email) {
        setMembers([...members, { email, role: defaultInviteRole }])
        setEmail('')
      }
      if (isInvite(event)) focusTarget.current?.focus()
      else move(position + 1)
    }

    return (
      <Stack align="center" className="min-h-svh p-4 sm:p-6" render={<main />}>
        {step ? (
          <Stack className="w-full max-w-lg flex-1">
            <SetupSteps
              current={step}
              label={onboarding1Labels.progress}
              steps={steps.map((id) => ({
                id,
                label: onboarding1Labels[id].part,
              }))}
              value={position + 1}
              valueText={onboarding1Labels.progressText(
                position + 1,
                steps.length,
              )}
            />
            <Stack className="my-auto" gap="6">
              <Form key={step} onFormSubmit={(_, { event }) => submit(event)}>
                <Text
                  family="heading"
                  id={titleId}
                  render={<h1 />}
                  size="3xl"
                  weight="semibold"
                >
                  {onboarding1Labels[step].title}
                </Text>
                <Text foreground="muted" render={<p />}>
                  {onboarding1Labels[step].description}
                </Text>
                {step === 'members' ? (
                  <InviteMembers
                    email={email}
                    emailRef={focusTarget}
                    members={members}
                    name={null}
                    onEmailChange={setEmail}
                    onMembersChange={setMembers}
                    size="lg"
                  />
                ) : (
                  <Field name={step}>
                    <Input
                      aria-labelledby={titleId}
                      autoComplete={step}
                      onValueChange={(value) =>
                        setAnswers({ ...answers, [step]: value })
                      }
                      placeholder={onboarding1Labels[step].placeholder}
                      ref={setFocusTarget}
                      required
                      size="lg"
                      value={answers[step]}
                    />
                    <FieldError />
                  </Field>
                )}
                <Stack direction="row">
                  {position > 0 ? (
                    <Button
                      onClick={() => move(position - 1)}
                      size="lg"
                      variant="ghost"
                    >
                      {onboarding1Labels.back}
                    </Button>
                  ) : null}
                  <Button className="ms-auto" size="lg" type="submit">
                    {onboarding1Labels.next}
                  </Button>
                </Stack>
              </Form>
              {step === 'members' && members.length === 0 ? (
                <Button
                  className="self-center"
                  onClick={() => {
                    setEmail('')
                    move(position + 1)
                  }}
                  size="sm"
                  variant="link"
                >
                  <Text className="underline" foreground="muted" size="sm">
                    {onboarding1Labels.skip}
                  </Text>
                </Button>
              ) : null}
            </Stack>
          </Stack>
        ) : (
          <Stack align="start" className="my-auto w-full max-w-lg" gap="4">
            <Text
              className="wrap-anywhere outline-none"
              family="heading"
              render={<h1 ref={setFocusTarget} tabIndex={-1} />}
              size="3xl"
              weight="semibold"
            >
              {onboarding1Labels.successTitle(answers.organization)}
            </Text>
            <Text foreground="muted" render={<p />}>
              {members.length > 0
                ? onboarding1Labels.invitationsSent
                : onboarding1Labels.invitationsLater}
            </Text>
            <Button size="lg">{onboarding1Labels.start}</Button>
          </Stack>
        )}
      </Stack>
    )
  },
})

/** For someone already inside the app: the parts that are left, opened in place, in any order and on any day. */
export const Onboarding2 = meta.story({
  name: 'Onboarding2',
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const [current, setCurrent] = useState<string | null>('account')
    const [details, setDetails] = useState(organization)
    const [profile, setProfile] = useState(account)
    const [email, setEmail] = useState('')
    const [members, setMembers] = useState<Invite[]>([])
    const formId = useId()
    const triggers = useRef<Record<string, HTMLButtonElement | null>>({})
    const emailField = useRef<HTMLElement>(null)

    const parts = [
      {
        done: details.address !== '',
        hint: details.address
          ? `${addressPrefix}${details.address}`
          : onboarding2Labels.organizationHint,
        id: 'organization',
        label: onboarding2Labels.organizationPart,
        title: onboarding2Labels.organizationTitle,
      },
      {
        done: profile.firstName !== '',
        hint: profile.firstName
          ? `${profile.firstName} ${profile.lastName}`
          : onboarding2Labels.accountHint,
        id: 'account',
        label: onboarding2Labels.accountPart,
        title: onboarding2Labels.accountTitle,
      },
      {
        done: members.length > 0,
        hint:
          members.length > 0
            ? onboarding2Labels.membersInvited(members.length)
            : onboarding2Labels.membersHint,
        id: 'members',
        label: onboarding2Labels.membersPart,
        title: onboarding2Labels.membersTitle,
      },
    ]
    const position = parts.findIndex((part) => part.id === current)
    const reached = current ? position + 1 : parts.length

    const skipsInvites = current === 'members' && !email && members.length === 0

    function openNext() {
      const next = parts.slice(position + 1).find((part) => !part.done)
      setCurrent(next?.id ?? null)
      triggers.current[next?.id ?? parts[position].id]?.focus()
    }

    const forms = {
      account: (
        <Form
          id={formId}
          key={Object.values(profile).join()}
          onFormSubmit={(values) => {
            setProfile({
              email: String(values.email),
              firstName: String(values.firstName),
              lastName: String(values.lastName),
            })
            openNext()
          }}
        >
          <Grid className="sm:grid-cols-2" gap="4">
            <Field name="firstName">
              <FieldLabel>{onboarding2Labels.name}</FieldLabel>
              <Input
                autoComplete="given-name"
                defaultValue={profile.firstName}
                required
              />
              <FieldError />
            </Field>
            <Field name="lastName">
              <FieldLabel>{onboarding2Labels.lastName}</FieldLabel>
              <Input
                autoComplete="family-name"
                defaultValue={profile.lastName}
                required
              />
              <FieldError />
            </Field>
          </Grid>
          <Field name="email">
            <FieldLabel>{onboarding2Labels.email}</FieldLabel>
            <Input
              autoComplete="email"
              defaultValue={profile.email}
              required
              type="email"
            />
            <FieldError />
          </Field>
        </Form>
      ),
      members: (
        <Form
          id={formId}
          onFormSubmit={(_, { event }) => {
            if (email) {
              setMembers([...members, { email, role: defaultInviteRole }])
              setEmail('')
            }
            if (isInvite(event)) emailField.current?.focus()
            else openNext()
          }}
        >
          <InviteMembers
            email={email}
            emailRef={emailField}
            members={members}
            name={<FieldLabel>{onboardingInviteLabels.email}</FieldLabel>}
            onEmailChange={setEmail}
            onMembersChange={setMembers}
          />
        </Form>
      ),
      organization: (
        <Form
          id={formId}
          key={Object.values(details).join()}
          onFormSubmit={(values) => {
            setDetails({
              address: String(values.address),
              name: String(values.organization),
            })
            openNext()
          }}
        >
          <Grid className="sm:grid-cols-2" gap="4">
            <Field name="organization">
              <FieldLabel>{onboarding2Labels.name}</FieldLabel>
              <Input
                autoComplete="organization"
                defaultValue={details.name}
                required
              />
              <FieldError />
            </Field>
            <Field name="address">
              <FieldLabel>{onboarding2Labels.address}</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>{addressPrefix}</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput defaultValue={details.address} required />
              </InputGroup>
              <FieldError />
            </Field>
          </Grid>
        </Form>
      ),
    }

    return (
      <Stack className="min-h-svh p-4 sm:p-6" justify="center">
        <Stack
          className="mx-auto w-full max-w-2xl"
          gap="6"
          render={<section aria-label={onboarding2Labels.title} />}
        >
          <Stack gap="1" render={<header />}>
            <Text family="heading" render={<h2 />} size="2xl" weight="semibold">
              {onboarding2Labels.title}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {onboarding2Labels.description}
            </Text>
          </Stack>
          <SetupSteps
            current={current}
            label={onboarding2Labels.progress}
            steps={parts}
            value={reached}
            valueText={onboarding2Labels.progressText(reached, parts.length)}
          />
          <Frame>
            <FramePanel className="px-5 py-0">
              <Accordion
                onValueChange={([id]: string[]) => {
                  if (id) setCurrent(id)
                }}
                value={current ? [current] : []}
              >
                {parts.map((part) => (
                  <AccordionItem key={part.id} value={part.id}>
                    <AccordionTrigger
                      ref={(element) => {
                        triggers.current[part.id] = element
                      }}
                    >
                      <Stack align="center" direction="row" gap="3">
                        {part.done ? (
                          <CheckCircleIcon
                            aria-label={onboarding2Labels.done}
                            className="size-5 shrink-0"
                            role="img"
                            weight="fill"
                          />
                        ) : (
                          <CircleIcon
                            aria-hidden="true"
                            className="size-5 shrink-0 text-muted-foreground"
                          />
                        )}
                        <Stack gap="0">
                          <Text size="sm" weight="medium">
                            {part.title}
                          </Text>
                          <Text
                            className="wrap-anywhere"
                            foreground="muted"
                            size="sm"
                          >
                            {part.hint}
                          </Text>
                        </Stack>
                      </Stack>
                    </AccordionTrigger>
                    <AccordionPanel className="px-1 pt-1 sm:ps-8">
                      {forms[part.id as keyof typeof forms]}
                    </AccordionPanel>
                  </AccordionItem>
                ))}
              </Accordion>
            </FramePanel>
            <FrameFooter>
              <Stack direction="row">
                {current && !skipsInvites && !parts[position].done ? (
                  <Button onClick={openNext} variant="ghost">
                    {onboarding2Labels.skip}
                  </Button>
                ) : null}
                {skipsInvites ? (
                  <Button className="ms-auto" key="finish" onClick={openNext}>
                    {onboarding2Labels.skipAndSave}
                  </Button>
                ) : current ? (
                  <Button
                    className="ms-auto"
                    form={formId}
                    key="save"
                    type="submit"
                  >
                    {onboarding2Labels.save}
                  </Button>
                ) : (
                  <Button className="ms-auto" key="start">
                    {onboarding2Labels.start}
                  </Button>
                )}
              </Stack>
            </FrameFooter>
          </Frame>
        </Stack>
      </Stack>
    )
  },
})

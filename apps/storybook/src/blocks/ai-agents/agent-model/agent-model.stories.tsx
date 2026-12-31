import { agentModel1Labels } from '@tc96/locales/pt-BR/blocks/ai-agents/agent-model'
import { Amount } from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Card } from '@tc96/primitives/card'
import { Grid } from '@tc96/primitives/grid'
import { Label } from '@tc96/primitives/label'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { modelCapabilities, modelProviders } from './fixtures/agent-model-1.ts'

const modelColumns =
  '@3xl:grid @3xl:grid-cols-[minmax(0,1fr)_5rem_6.5rem_6.5rem_6.5rem] @3xl:items-center @3xl:gap-x-4'

/** The model an agent runs on: what each one is best for, how much it reads, what it costs and what it can do. */
const meta = preview.meta({
  component: RadioGroup,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/AI & Agents/Agent Model',
})

/** For the choice of one model among many, grouped by provider, with context, prices and capabilities side by side. */
export const AgentModel1 = meta.story({
  name: 'AgentModel1',
  render: function Render() {
    const [modelId, setModelId] = useState('claude-sonnet-5-6')
    return (
      <Stack
        className="@container"
        gap="4"
        render={<section aria-labelledby="agent-model-title" />}
      >
        <Text
          family="heading"
          id="agent-model-title"
          render={<h2 />}
          size="xl"
          weight="semibold"
        >
          {agentModel1Labels.title}
        </Text>
        <Stack gap="3">
          <Card className="overflow-hidden">
            <Grid
              aria-hidden="true"
              className={cn('hidden border-b px-4 py-2', modelColumns)}
              gap="0"
            >
              <Text className="ps-6" foreground="muted" size="xs">
                {agentModel1Labels.model}
              </Text>
              {[
                agentModel1Labels.contextWindow,
                agentModel1Labels.inputPrice,
                agentModel1Labels.outputPrice,
                agentModel1Labels.capabilities,
              ].map((title) => (
                <Text align="end" foreground="muted" key={title} size="xs">
                  {title}
                </Text>
              ))}
            </Grid>
            <RadioGroup
              aria-labelledby="agent-model-title"
              className="gap-0 divide-y"
              onValueChange={setModelId}
              value={modelId}
            >
              {modelProviders.map((provider) => (
                <fieldset
                  aria-labelledby={`provider-${provider.id}`}
                  className="min-w-0 divide-y"
                  key={provider.id}
                >
                  <Text
                    className="bg-muted/50 px-4 py-2"
                    id={`provider-${provider.id}`}
                    render={<h3 />}
                    size="sm"
                    weight="semibold"
                  >
                    {provider.name}
                  </Text>
                  {provider.models.map((model) => (
                    <Stack
                      className={cn(
                        'relative px-4 py-3 has-data-checked:bg-accent',
                        modelColumns,
                        !model.disabledReason && 'hover:bg-accent/50',
                      )}
                      key={model.id}
                    >
                      <Stack className="min-w-0" gap="1">
                        <Stack align="center" direction="row" wrap>
                          <Label
                            className={cn(
                              'after:absolute after:inset-0',
                              !model.disabledReason && 'cursor-pointer',
                            )}
                          >
                            <Radio
                              aria-describedby={cn(
                                `${model.id}-summary`,
                                model.disabledReason && `${model.id}-reason`,
                                `${model.id}-facts`,
                              )}
                              disabled={Boolean(model.disabledReason)}
                              value={model.id}
                            />
                            {model.name}
                          </Label>
                          {model.badge ? (
                            <Badge variant="outline">{model.badge}</Badge>
                          ) : null}
                        </Stack>
                        <Text
                          className="ps-6.5 sm:ps-6"
                          foreground="muted"
                          id={`${model.id}-summary`}
                          render={<p />}
                          size="sm"
                        >
                          {model.summary}
                        </Text>
                        {model.disabledReason ? (
                          <Text
                            className="ps-6.5 sm:ps-6"
                            id={`${model.id}-reason`}
                            render={<p />}
                            size="sm"
                          >
                            {model.disabledReason}
                          </Text>
                        ) : null}
                      </Stack>
                      <Stack
                        className="gap-x-4 gap-y-1 ps-6.5 sm:ps-6 @3xl:contents"
                        direction="row"
                        gap="0"
                        id={`${model.id}-facts`}
                        render={<dl />}
                        wrap
                      >
                        <Stack
                          align="center"
                          className="gap-1.5 @3xl:block @3xl:text-end"
                          direction="row"
                          gap="0"
                        >
                          <Text
                            className="@3xl:sr-only"
                            foreground="muted"
                            render={<dt />}
                            size="sm"
                          >
                            {agentModel1Labels.contextWindow}
                          </Text>
                          <Text render={<dd />} size="sm">
                            <Amount
                              format={{
                                maximumFractionDigits: 1,
                                notation: 'compact',
                                style: 'decimal',
                              }}
                              value={model.contextWindow}
                            />
                          </Text>
                        </Stack>
                        {[
                          {
                            label: agentModel1Labels.inputPrice,
                            price: model.inputPrice,
                          },
                          {
                            label: agentModel1Labels.outputPrice,
                            price: model.outputPrice,
                          },
                        ].map(({ label, price }) => (
                          <Stack
                            align="center"
                            className="gap-1.5 @3xl:block @3xl:text-end"
                            direction="row"
                            gap="0"
                            key={label}
                          >
                            <Text
                              className="@3xl:sr-only"
                              foreground="muted"
                              render={<dt />}
                              size="sm"
                            >
                              {label}
                            </Text>
                            <Text render={<dd />} size="sm">
                              {price === null ? (
                                agentModel1Labels.noPrice
                              ) : (
                                <Amount
                                  format={{
                                    currency: 'USD',
                                    style: 'currency',
                                  }}
                                  value={price}
                                />
                              )}
                            </Text>
                          </Stack>
                        ))}
                        <Stack
                          align="center"
                          className="@3xl:block"
                          direction="row"
                          gap="0"
                        >
                          <dt className="sr-only">
                            {agentModel1Labels.capabilities}
                          </dt>
                          <dd>
                            <Stack
                              className="@3xl:justify-end"
                              direction="row"
                              render={<ul />}
                            >
                              {model.capabilities.map(
                                ({ icon: Icon, id, label }) => (
                                  <li key={id}>
                                    <Icon
                                      aria-hidden="true"
                                      className="size-4"
                                    />
                                    <span className="sr-only">{label}</span>
                                  </li>
                                ),
                              )}
                            </Stack>
                          </dd>
                        </Stack>
                      </Stack>
                    </Stack>
                  ))}
                </fieldset>
              ))}
            </RadioGroup>
          </Card>
          <Stack
            aria-label={agentModel1Labels.capabilities}
            className="gap-x-4 gap-y-1 text-muted-foreground"
            direction="row"
            gap="0"
            render={<ul />}
            wrap
          >
            {modelCapabilities.map(({ icon: Icon, id, label }) => (
              <Stack
                align="center"
                className="gap-1.5"
                direction="row"
                gap="0"
                key={id}
                render={<li />}
              >
                <Icon aria-hidden="true" className="size-4" />
                <Text foreground="inherit" size="xs">
                  {label}
                </Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Stack>
    )
  },
})

import { useState } from 'react'
import { Button } from '../../components/button'
import { Text } from '../../components/text'
import {
  Wizard,
  WizardFooter,
  WizardNext,
  WizardPrevious,
  type WizardProps,
} from './wizard'

export const wizardArgs = {
  label: 'Steps to add a song',
  onValueChange: () => {},
  steps: [
    { description: 'Paste the link.', title: 'Song', value: 'song' },
    { description: 'Check the words.', title: 'Lyrics', value: 'lyrics' },
    { title: 'Review', value: 'review' },
  ],
  value: 'song',
}

export const SongWizard = ({
  onValueChange,
  value: initial,
  ...props
}: WizardProps) => {
  const [value, setValue] = useState(initial)
  const last = props.steps.at(-1)?.value === value

  return (
    <Wizard
      {...props}
      onValueChange={(next) => {
        setValue(next)
        onValueChange(next)
      }}
      value={value}
    >
      <Text>{`The content of the step ${value}.`}</Text>
      <WizardFooter>
        <WizardPrevious>Back</WizardPrevious>
        {last ? <Button>Add song</Button> : <WizardNext>Next</WizardNext>}
      </WizardFooter>
    </Wizard>
  )
}

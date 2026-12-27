import type { Meta, StoryObj } from '@storybook/react'
import { SECTIONS } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventStageBadge } from './EventStageBadge'

const meta: Meta<typeof EventStageBadge> = {
  title: 'Primitives/EventStageBadge',
  component: EventStageBadge,
}
export default meta

type Story = StoryObj<typeof EventStageBadge>

export const Planned: Story = { args: { stage: 'planned' } }
export const DateConfirmed: Story = { args: { stage: 'date-confirmed' } }
export const GetInvolved: Story = { args: { stage: 'get-involved' } }
export const Finished: Story = { args: { stage: 'finished' } }

/** Stages look the same everywhere, so they don't change with the section. */
const inSection = (index: number): Story => ({
  args: DateConfirmed.args,
  decorators: [
    (Story) => (
      <SectionProvider section={SECTIONS[index].slug}>
        <Story />
      </SectionProvider>
    ),
  ],
})

export const InSquirrels: Story = inSection(0)
export const InBeavers: Story = inSection(1)
export const InCubs: Story = inSection(2)
export const InScouts: Story = inSection(3)

export const Dark: Story = {
  args: DateConfirmed.args,
  decorators: [
    (Story) => (
      <div className="dark bg-scout-navy p-4">
        <Story />
      </div>
    ),
  ],
}

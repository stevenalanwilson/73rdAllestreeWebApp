import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventCard } from './EventCard'

const meta: Meta<typeof EventCard> = {
  title: 'Components/EventCard',
  component: EventCard,
  args: {
    name: 'Summer fair',
    when: 'Early summer 2027',
    summary: 'Stalls, games and food for the whole community.',
    stage: 'planned',
    href: '#',
  },
}
export default meta

type Story = StoryObj<typeof EventCard>

const inSection = (section: SectionSlug): Story => ({
  decorators: [
    (Story) => (
      <SectionProvider section={section}>
        <Story />
      </SectionProvider>
    ),
  ],
})

export const Planned: Story = {}
export const DateConfirmed: Story = {
  args: { stage: 'date-confirmed', when: 'Saturday 3 July 2027' },
}
export const Finished: Story = {
  args: { stage: 'finished', when: 'Saturday 3 July 2027', result: '£350 raised' },
}

export const InSquirrels: Story = inSection('squirrels')
export const InBeavers: Story = inSection('beavers')
export const InCubs: Story = inSection('cubs')
export const InScouts: Story = inSection('scouts')

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className="dark">
        <Story />
      </div>
    ),
  ],
}

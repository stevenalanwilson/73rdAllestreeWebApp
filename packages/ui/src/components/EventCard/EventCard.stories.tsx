import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventCard } from './EventCard'

const meta: Meta<typeof EventCard> = {
  title: 'Components/EventCard',
  component: EventCard,
  args: {
    name: 'Summer fair',
    summary: 'Stalls, games and food for the whole community.',
    kind: 'major',
    theme: 'summer',
    stage: 'planned',
    href: '#',
  },
}
export default meta

type Story = StoryObj<typeof EventCard>

export const Major: Story = {}
export const Sponsored: Story = {
  args: { name: 'Sponsored walk', kind: 'sponsored', theme: 'walk', stage: 'get-involved' },
}
export const Minor: Story = { args: { name: 'Quiz night', kind: 'minor', theme: 'quiz' } }
export const Finished: Story = {
  args: { name: 'Raffle', kind: 'minor', theme: 'raffle', stage: 'finished', result: '£350 raised' },
}

/** Event colours mean the same thing everywhere, so they don't change with the section. */
const inSection = (section: SectionSlug): Story => ({
  decorators: [
    (Story) => (
      <SectionProvider section={section}>
        <Story />
      </SectionProvider>
    ),
  ],
})

export const InSquirrels: Story = inSection('squirrels')
export const InBeavers: Story = inSection('beavers')
export const InCubs: Story = inSection('cubs')
export const InScouts: Story = inSection('scouts')

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className="dark bg-scout-navy p-4">
        <Story />
      </div>
    ),
  ],
}

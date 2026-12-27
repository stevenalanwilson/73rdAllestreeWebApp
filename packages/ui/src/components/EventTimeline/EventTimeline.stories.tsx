import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventTimeline, type TimelineEvent } from './EventTimeline'

const EVENTS: TimelineEvent[] = [
  {
    name: 'Raffle',
    when: 'Friday 19 March 2027',
    summary: 'Prizes from local businesses.',
    kind: 'minor',
    theme: 'raffle',
    stage: 'finished',
    href: '#raffle',
    result: '£350 raised',
  },
  {
    name: 'Sponsored walk',
    when: 'Sunday 23 May 2027',
    summary: 'Our leaders take on a long walk.',
    kind: 'sponsored',
    theme: 'walk',
    stage: 'get-involved',
    href: '#walk',
  },
  {
    name: 'Winter fair',
    when: 'Before Christmas 2027',
    summary: 'Gifts, crafts and festive food.',
    kind: 'major',
    theme: 'winter',
    stage: 'planned',
    href: '#winter-fair',
  },
]

const meta: Meta<typeof EventTimeline> = {
  title: 'Components/EventTimeline',
  component: EventTimeline,
  args: { events: EVENTS },
}
export default meta

type Story = StoryObj<typeof EventTimeline>

export const Year: Story = {}
export const OneEvent: Story = { args: { events: EVENTS.slice(0, 1) } }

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

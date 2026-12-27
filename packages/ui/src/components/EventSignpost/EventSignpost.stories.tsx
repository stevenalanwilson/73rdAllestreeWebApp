import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventSignpost } from './EventSignpost'

const meta: Meta<typeof EventSignpost> = {
  title: 'Components/EventSignpost',
  component: EventSignpost,
  args: {
    label: 'Our next fundraising event',
    name: 'Summer fair',
    when: 'Saturday 3 July 2027',
    message: 'Stalls, games and food for the whole community.',
    href: '#',
    linkText: 'See how to help',
    moreHref: '#',
    moreText: 'See the full year',
  },
}
export default meta

type Story = StoryObj<typeof EventSignpost>

const inSection = (section: SectionSlug): Story => ({
  decorators: [
    (Story) => (
      <SectionProvider section={section}>
        <Story />
      </SectionProvider>
    ),
  ],
})

export const GroupLevel: Story = {}
export const OneLink: Story = { args: { moreHref: undefined, moreText: undefined } }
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

import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventPhotoCard } from './EventPhotoCard'

const meta: Meta<typeof EventPhotoCard> = {
  title: 'Components/EventPhotoCard',
  component: EventPhotoCard,
  args: {
    title: 'Bottle tombola',
    detail: 'Pick a ticket and see what you win.',
    kind: 'major',
    children: <div className="h-full w-full bg-gray-300" />,
  },
}
export default meta

type Story = StoryObj<typeof EventPhotoCard>

export const Major: Story = {}
export const Sponsored: Story = { args: { kind: 'sponsored' } }
export const Minor: Story = { args: { kind: 'minor' } }
export const WithoutPhoto: Story = { args: { children: undefined } }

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

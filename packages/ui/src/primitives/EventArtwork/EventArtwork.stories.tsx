import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventArtwork } from './EventArtwork'

const meta: Meta<typeof EventArtwork> = {
  title: 'Primitives/EventArtwork',
  component: EventArtwork,
  args: { theme: 'summer' },
  decorators: [
    (Story) => (
      <div className="h-60 max-w-md bg-scout-purple">
        <Story />
      </div>
    ),
  ],
}
export default meta

type Story = StoryObj<typeof EventArtwork>

export const Summer: Story = {}
export const Winter: Story = { args: { theme: 'winter' } }
export const Walk: Story = { args: { theme: 'walk' } }
export const Raffle: Story = { args: { theme: 'raffle' } }
export const Quiz: Story = { args: { theme: 'quiz' } }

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

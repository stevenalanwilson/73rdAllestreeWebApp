import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventKindLabel } from './EventKindLabel'

const meta: Meta<typeof EventKindLabel> = {
  title: 'Primitives/EventKindLabel',
  component: EventKindLabel,
  args: { kind: 'major' },
}
export default meta

type Story = StoryObj<typeof EventKindLabel>

export const Major: Story = {}
export const Sponsored: Story = { args: { kind: 'sponsored' } }
export const Minor: Story = { args: { kind: 'minor' } }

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

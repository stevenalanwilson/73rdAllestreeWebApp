import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { UniformItemCard } from './UniformItemCard'

const meta: Meta<typeof UniformItemCard> = {
  title: 'Components/UniformItemCard',
  component: UniformItemCard,
  args: {
    name: 'Jumper',
    sizes: ['S', 'M', 'L'],
    orderEmail: 'orders@example.org',
    price: '£12',
  },
}
export default meta

type Story = StoryObj<typeof UniformItemCard>

const inSection = (section: SectionSlug): Story['decorators'] => [
  (Story) => (
    <SectionProvider section={section}>
      <Story />
    </SectionProvider>
  ),
]

export const Squirrels: Story = { decorators: inSection('squirrels') }
export const Beavers: Story = { decorators: inSection('beavers') }
export const Cubs: Story = { decorators: inSection('cubs') }
export const Scouts: Story = { decorators: inSection('scouts') }

export const PriceOnRequest: Story = {
  args: { price: undefined },
  decorators: inSection('beavers'),
}

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className="dark">
        <SectionProvider section="beavers">
          <Story />
        </SectionProvider>
      </div>
    ),
  ],
}

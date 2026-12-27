import type { Meta, StoryObj } from '@storybook/react'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { UniformItemCard } from './UniformItemCard'

const meta: Meta<typeof UniformItemCard> = {
  title: 'Components/UniformItemCard',
  component: UniformItemCard,
  args: {
    name: 'Jumper',
    sizes: [{ label: 'S' }, { label: 'M' }, { label: 'L' }],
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

export const WithSizeGuide: Story = {
  args: {
    sizes: [
      { label: 'S', fits: 'Example fit' },
      { label: 'M', fits: 'Example fit' },
      { label: 'L', fits: 'Example fit' },
    ],
  },
  decorators: inSection('cubs'),
}

export const WithPhoto: Story = {
  args: {
    photo:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"%3E%3Crect width="4" height="3" fill="teal"/%3E%3C/svg%3E',
  },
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

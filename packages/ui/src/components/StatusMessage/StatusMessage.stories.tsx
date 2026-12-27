import type { Meta, StoryObj } from '@storybook/react'
import { SECTIONS } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { StatusMessage } from './StatusMessage'

const meta: Meta<typeof StatusMessage> = {
  title: 'Components/StatusMessage',
  component: StatusMessage,
}
export default meta

type Story = StoryObj<typeof StatusMessage>

export const Green: Story = {
  args: { status: 'green', title: 'In stock', children: 'All sizes are available to order.' },
}

export const Amber: Story = {
  args: {
    status: 'amber',
    title: 'Stock is limited',
    children: 'Email us to order and we’ll let you know if we have your size.',
  },
}

export const Red: Story = {
  args: { status: 'red', title: 'Out of stock', children: 'We can’t take orders at the moment.' },
}

export const TitleOnly: Story = { args: { status: 'amber', title: 'Stock is limited' } }

/** Status colours mean the same thing everywhere, so they don't change with the section. */
const inSection = (index: number): Story => ({
  args: Amber.args,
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
  args: Amber.args,
  decorators: [
    (Story) => (
      <div className="dark">
        <Story />
      </div>
    ),
  ],
}

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EventCard } from './EventCard'

expect.extend(toHaveNoViolations)

const props = {
  name: 'Summer fair',
  summary: 'Stalls and games.',
  kind: 'major',
  theme: 'summer',
  stage: 'planned',
  href: '/fundraising/summer-fair',
} as const

describe('EventCard', () => {
  it('links the event name to its page and names its kind and stage', () => {
    render(<EventCard {...props} />)
    expect(screen.getByRole('link', { name: 'Summer fair' })).toHaveAttribute('href', props.href)
    expect(screen.getByText('Major event')).toBeInTheDocument()
    expect(screen.getByText('Planned')).toBeInTheDocument()
  })

  it('shows a result only when there is one', () => {
    const { rerender } = render(<EventCard {...props} />)
    expect(screen.queryByText('£350 raised')).not.toBeInTheDocument()
    rerender(<EventCard {...props} stage="finished" result="£350 raised" />)
    expect(screen.getByText('£350 raised')).toBeInTheDocument()
  })

  it.each([
    ['major', 'border-scout-purple'],
    ['sponsored', 'border-scout-orange'],
    ['minor', 'border-scout-teal'],
  ] as const)('uses the %s colour and has no axe violations', async (kind, border) => {
    const { container } = render(
      <main>
        <h2>Events</h2>
        <EventCard {...props} kind={kind} />
      </main>,
    )
    expect(screen.getByRole('article')).toHaveClass(border)
    expect(await axe(container)).toHaveNoViolations()
  })
})

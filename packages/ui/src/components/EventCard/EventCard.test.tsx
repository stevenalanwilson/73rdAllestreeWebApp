import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { SECTIONS } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventCard } from './EventCard'

expect.extend(toHaveNoViolations)

const props = {
  name: 'Summer fair',
  when: 'Early summer 2027',
  summary: 'Stalls and games.',
  stage: 'planned',
  href: '/fundraising/summer-fair',
} as const

describe('EventCard', () => {
  it('links the event name to its page and shows when and what stage', () => {
    render(<EventCard {...props} />)
    expect(screen.getByRole('link', { name: 'Summer fair' })).toHaveAttribute('href', props.href)
    expect(screen.getByText('Early summer 2027')).toBeInTheDocument()
    expect(screen.getByText('Planned')).toBeInTheDocument()
  })

  it('shows a result only when there is one', () => {
    const { rerender } = render(<EventCard {...props} />)
    expect(screen.queryByText('£350 raised')).not.toBeInTheDocument()
    rerender(<EventCard {...props} stage="finished" result="£350 raised" />)
    expect(screen.getByText('£350 raised')).toBeInTheDocument()
  })

  it.each(SECTIONS.map(({ slug, colour }) => [slug, colour] as const))(
    'uses the %s colour',
    (slug, colour) => {
      const { container } = render(
        <SectionProvider section={slug}>
          <EventCard {...props} />
        </SectionProvider>,
      )
      expect(container.querySelector(`.${colour}`)).toBeInTheDocument()
    },
  )

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <h2>Events</h2>
        <EventCard {...props} />
      </main>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

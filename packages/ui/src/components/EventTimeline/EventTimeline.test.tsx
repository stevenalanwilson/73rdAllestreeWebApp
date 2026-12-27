import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EventTimeline, type TimelineEvent } from './EventTimeline'

expect.extend(toHaveNoViolations)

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

describe('EventTimeline', () => {
  it('lists the events in order with when each one is', () => {
    render(<EventTimeline events={EVENTS} />)
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(EVENTS.length)
    items.forEach((item, index) => {
      expect(item).toHaveTextContent(EVENTS[index].name)
      expect(item).toHaveTextContent(EVENTS[index].when)
    })
  })

  it('marks only the first unfinished event as next', () => {
    render(<EventTimeline events={EVENTS} />)
    expect(screen.getAllByText('Next up')).toHaveLength(1)
    expect(within(screen.getAllByRole('listitem')[1]).getByText('Next up')).toBeInTheDocument()
  })

  it('marks nothing as next once every event is finished', () => {
    render(<EventTimeline events={EVENTS.slice(0, 1)} />)
    expect(screen.queryByText('Next up')).not.toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <h2>Events</h2>
        <EventTimeline events={EVENTS} />
      </main>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

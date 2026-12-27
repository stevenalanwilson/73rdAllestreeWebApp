import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EVENT_KIND_BORDERS, type EventKind } from '../../primitives/EventKindLabel'
import { EventPhotoCard } from './EventPhotoCard'

expect.extend(toHaveNoViolations)

const KINDS = Object.keys(EVENT_KIND_BORDERS) as EventKind[]

describe('EventPhotoCard', () => {
  it.each(KINDS)('shows its photo and text in the %s colour', async (kind) => {
    const { container } = render(
      <main>
        <h2>What to expect</h2>
        <EventPhotoCard title="Tombola" detail="Pick a ticket." kind={kind}>
          <img src="/tombola.jpg" alt="A table of bottles" />
        </EventPhotoCard>
      </main>,
    )
    expect(screen.getByRole('article')).toHaveClass(EVENT_KIND_BORDERS[kind])
    expect(screen.getByRole('heading', { name: 'Tombola' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'A table of bottles' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('shows only the text when there is no photo', () => {
    render(<EventPhotoCard title="Tombola" detail="Pick a ticket." kind="major" />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByRole('article').children).toHaveLength(1)
  })
})

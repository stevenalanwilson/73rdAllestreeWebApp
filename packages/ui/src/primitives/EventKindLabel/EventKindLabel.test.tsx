import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EventKindLabel, EVENT_KIND_LABELS, EVENT_KIND_PANELS } from './EventKindLabel'
import type { EventKind } from './EventKindLabel'

expect.extend(toHaveNoViolations)

const KINDS = Object.keys(EVENT_KIND_LABELS) as EventKind[]

describe('EventKindLabel', () => {
  it.each(KINDS)('names the %s kind in words and has no axe violations', async (kind) => {
    const { container } = render(<EventKindLabel kind={kind} />)
    expect(screen.getByText(EVENT_KIND_LABELS[kind])).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('gives each kind its own colour', () => {
    expect(new Set(Object.values(EVENT_KIND_PANELS)).size).toBe(KINDS.length)
  })
})

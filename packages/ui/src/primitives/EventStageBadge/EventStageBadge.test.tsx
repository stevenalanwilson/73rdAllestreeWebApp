import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EventStageBadge, EVENT_STAGE_LABELS } from './EventStageBadge'
import type { EventStage } from './EventStageBadge'

expect.extend(toHaveNoViolations)

const STAGES = Object.keys(EVENT_STAGE_LABELS) as EventStage[]

describe('EventStageBadge', () => {
  it.each(STAGES)('names the %s stage in words and has no axe violations', async (stage) => {
    const { container } = render(<EventStageBadge stage={stage} />)
    expect(screen.getByText(EVENT_STAGE_LABELS[stage])).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})

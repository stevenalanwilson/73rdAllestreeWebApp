import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { StatusMessage } from './StatusMessage'
import type { StatusLevel } from './StatusMessage'

expect.extend(toHaveNoViolations)

const LEVELS: StatusLevel[] = ['green', 'amber', 'red']

describe('StatusMessage', () => {
  it('labels the region with its title and shows the detail', () => {
    render(
      <StatusMessage status="amber" title="Stock is limited">
        Email us to order.
      </StatusMessage>,
    )
    expect(screen.getByRole('region', { name: 'Caution: Stock is limited' })).toHaveTextContent(
      'Email us to order.',
    )
  })

  it.each(LEVELS)('uses the %s colours', (status) => {
    render(<StatusMessage status={status} title="Message" />)
    expect(screen.getByRole('region')).toHaveClass(`border-status-${status}`)
  })

  it('uses a different icon for each level, so meaning never relies on colour', () => {
    const icons = LEVELS.map((status) => {
      const { container, unmount } = render(<StatusMessage status={status} title="Message" />)
      const path = container.querySelector('path')?.getAttribute('d')
      unmount()
      return path
    })
    expect(new Set(icons).size).toBe(LEVELS.length)
  })

  it.each(LEVELS)('has no axe violations when %s', async (status) => {
    const { container } = render(
      <StatusMessage status={status} title="Message">
        Detail
      </StatusMessage>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

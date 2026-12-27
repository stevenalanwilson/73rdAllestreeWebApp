import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EventArtwork } from './EventArtwork'
import type { EventTheme } from './EventArtwork'

expect.extend(toHaveNoViolations)

const THEMES: EventTheme[] = ['summer', 'winter', 'walk', 'raffle', 'quiz']

describe('EventArtwork', () => {
  it.each(THEMES)('hides the %s scene from screen readers', async (theme) => {
    const { container } = render(<EventArtwork theme={theme} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('draws a different scene for each theme', () => {
    const scenes = THEMES.map((theme) => {
      const { container, unmount } = render(<EventArtwork theme={theme} />)
      const markup = container.innerHTML
      unmount()
      return markup
    })
    expect(new Set(scenes).size).toBe(THEMES.length)
  })
})

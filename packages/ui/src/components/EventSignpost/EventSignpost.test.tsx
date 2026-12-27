import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { SECTIONS } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { EventSignpost } from './EventSignpost'

expect.extend(toHaveNoViolations)

const props = {
  label: 'Our next fundraising event',
  name: 'Summer fair',
  when: 'Early summer 2027',
  message: 'Stalls and games.',
  href: '/fundraising/summer-fair',
  linkText: 'See how to help',
}

describe('EventSignpost', () => {
  it('is named after the event and links to it', () => {
    render(<EventSignpost {...props} />)
    expect(screen.getByRole('complementary', { name: 'Summer fair' })).toHaveTextContent(
      'Early summer 2027',
    )
    expect(screen.getByRole('link')).toHaveAttribute('href', props.href)
  })

  it('adds a second link when given one', () => {
    render(<EventSignpost {...props} moreHref="/fundraising" moreText="See the full year" />)
    expect(screen.getByRole('link', { name: 'See the full year' })).toHaveAttribute(
      'href',
      '/fundraising',
    )
  })

  it.each(SECTIONS.map(({ slug, colour }) => [slug, colour] as const))(
    'uses the %s colour for its button',
    (slug, colour) => {
      render(
        <SectionProvider section={slug}>
          <EventSignpost {...props} />
        </SectionProvider>,
      )
      expect(screen.getByRole('link')).toHaveClass(colour)
    },
  )

  it('has no axe violations', async () => {
    const { container } = render(<EventSignpost {...props} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

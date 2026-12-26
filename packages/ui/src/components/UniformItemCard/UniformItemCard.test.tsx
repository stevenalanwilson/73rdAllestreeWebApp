import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { SECTIONS } from '@73rd/tokens'
import type { SectionSlug } from '@73rd/tokens'
import { SectionProvider } from '../../context/SectionProvider'
import { UniformItemCard } from './UniformItemCard'
import { buildOrderEmail } from './buildOrderEmail'

expect.extend(toHaveNoViolations)

const renderCard = (section: SectionSlug = 'beavers', price?: string) =>
  render(
    <SectionProvider section={section}>
      <UniformItemCard
        name="Jumper"
        sizes={['S', 'M', 'L']}
        orderEmail="orders@example.org"
        price={price}
      />
    </SectionProvider>,
  )

const orderLink = () => screen.getByRole('link', { name: /order by email/i })
const decodedHref = () => decodeURIComponent(orderLink().getAttribute('href') ?? '')

describe('UniformItemCard', () => {
  it('names the item after its section', () => {
    renderCard()
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Beavers Jumper')
  })

  it('offers each size with none chosen', () => {
    renderCard()
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
    radios.forEach((radio) => expect(radio).not.toBeChecked())
  })

  it('asks for a size instead of opening an email when none is chosen', async () => {
    renderCard()
    const onClick = jest.fn((event: Event) => event.defaultPrevented)
    document.addEventListener('click', onClick)
    await userEvent.click(orderLink())
    document.removeEventListener('click', onClick)

    expect(onClick).toHaveReturnedWith(true)
    expect(screen.getByRole('alert')).toHaveTextContent('Please choose a size first.')
  })

  it('puts the chosen size in the email and clears the message', async () => {
    renderCard()
    await userEvent.click(orderLink())
    await userEvent.click(screen.getByRole('radio', { name: 'M' }))

    expect(screen.getByRole('alert')).toBeEmptyDOMElement()
    expect(orderLink().getAttribute('href')).toMatch(/^mailto:orders@example\.org\?/)
    expect(decodedHref()).toContain('Item: Beavers Jumper')
    expect(decodedHref()).toContain('Size: M')
  })

  it('shows the price, or says it is on request', () => {
    const { unmount } = renderCard('beavers', '£12')
    expect(screen.getByText('£12')).toBeInTheDocument()
    unmount()
    renderCard()
    expect(screen.getByText('Price on request')).toBeInTheDocument()
  })

  it.each(SECTIONS.map((section) => section.slug))('has no axe violations in %s', async (slug) => {
    const { container } = renderCard(slug)
    await userEvent.click(orderLink())
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('buildOrderEmail', () => {
  const details = { orderEmail: 'orders@example.org', itemName: 'Cubs Polo Shirt' }

  it('encodes spaces and line breaks so email apps read them correctly', () => {
    const href = buildOrderEmail({ ...details, size: 'S' })
    expect(href).toContain('subject=Uniform%20order%3A%20Cubs%20Polo%20Shirt%2C%20size%20S')
    expect(href).toContain('%0D%0A')
    expect(href).not.toMatch(/[\s+]/)
  })

  it('includes the price only when there is one', () => {
    expect(decodeURIComponent(buildOrderEmail({ ...details, size: 'S', price: '£9' }))).toContain('Price: £9')
    expect(buildOrderEmail({ ...details, size: 'S' })).not.toContain('Price')
  })

  it('leaves the size blank when none is given', () => {
    const href = decodeURIComponent(buildOrderEmail({ ...details, size: null }))
    expect(href).toContain('Size: \r\n')
    expect(href).not.toContain('null')
  })
})

import type { Metadata } from 'next'
import { SectionProvider, StatusMessage, UniformItemCard } from '@73rd/ui'
import { SECTIONS } from '@73rd/tokens'
import { FLAGS, requirePageFlag } from '@/lib/flags'
import { UNIFORM_SHOP } from '@/lib/uniform-shop-config'

export const metadata: Metadata = {
  title: 'Uniform',
  description: 'Order 73rd Allestree Scout Group jumpers and polo shirts by email.',
}

const ORDER_STEPS = [
  {
    title: 'Choose your item',
    detail: 'Pick a size and select “Order by email”. Your email app opens with the order written for you.',
  },
  {
    title: 'Send the email',
    detail: 'Add your name, change anything you need to, and press send.',
  },
  {
    title: 'Wait for our reply',
    detail: 'We’ll confirm whether it’s in stock, and how to pay and collect it.',
  },
]

export default function UniformPage() {
  requirePageFlag('uniformShop')

  const { orderEmail, stockNotice, items } = UNIFORM_SHOP
  const sectionsOnSale = SECTIONS.filter((section) => FLAGS.sections[section.slug])
    .map((section) => ({
      section,
      sectionItems: items.filter((item) => item.section === section.slug),
    }))
    .filter(({ sectionItems }) => sectionItems.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section aria-label="Uniform hero" className="bg-scout-purple py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/80">
            73rd Allestree Scout Group
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Uniform</h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Jumpers and polo shirts for every section, ordered by email.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Stock notice */}
        <StatusMessage status={stockNotice.status} title={stockNotice.title}>
          <p>{stockNotice.detail}</p>
        </StatusMessage>

        {/* How to order */}
        <section aria-labelledby="how-to-order-heading">
          <h2 id="how-to-order-heading" className="mb-6 text-3xl font-extrabold text-scout-navy">
            How to order
          </h2>
          <ol role="list" className="grid gap-5 sm:grid-cols-3">
            {ORDER_STEPS.map(({ title, detail }, index) => (
              <li key={title} className="flex gap-4">
                <span
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-scout-purple text-lg font-extrabold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-bold text-scout-navy">{title}</p>
                  <p className="mt-1 text-sm text-gray-600">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul role="list" className="mt-6 space-y-2 text-gray-700">
            <li>
              <strong>Want more than one item?</strong> Add it to the same email.
            </li>
            <li>
              <strong>Not sure which size?</strong> Ask us in the email and we’ll help.
            </li>
            <li>
              <strong>Email app didn’t open?</strong> Write to{' '}
              <a
                href={`mailto:${orderEmail}`}
                className="break-words font-semibold text-scout-purple underline"
              >
                {orderEmail}
              </a>{' '}
              with the section, item and size you’d like.
            </li>
          </ul>
        </section>

        {/* Jump links */}
        <nav aria-label="Uniform by section">
          <ul role="list" className="flex flex-wrap gap-2">
            {sectionsOnSale.map(({ section }) => (
              <li key={section.slug}>
                <a
                  href={`#${section.slug}`}
                  className="inline-flex min-h-11 items-center rounded-lg border border-scout-purple bg-white px-4 text-sm font-semibold text-scout-purple hover:bg-scout-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-purple"
                >
                  {section.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Items by section */}
        {sectionsOnSale.map(({ section, sectionItems }) => (
          <section
            key={section.slug}
            id={section.slug}
            aria-labelledby={`${section.slug}-uniform`}
            className="scroll-mt-6"
          >
            <h2
              id={`${section.slug}-uniform`}
              className="text-3xl font-extrabold text-scout-navy"
            >
              {section.name}
            </h2>
            <p className="mb-6 mt-1 text-gray-600">{section.ageRange}</p>
            <SectionProvider section={section.slug}>
              <ul role="list" className="grid gap-6 sm:grid-cols-2">
                {sectionItems.map((item) => (
                  <li key={item.name}>
                    <UniformItemCard
                      name={item.name}
                      sizes={item.sizes}
                      price={item.price}
                      photo={item.photo}
                      orderEmail={orderEmail}
                    />
                  </li>
                ))}
              </ul>
            </SectionProvider>
          </section>
        ))}
      </div>
    </div>
  )
}

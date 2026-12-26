import type { Metadata } from 'next'
import { SectionProvider, UniformItemCard } from '@73rd/ui'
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
        <section
          aria-label="Stock notice"
          className="rounded-2xl border-l-8 border-scout-purple bg-white p-6 shadow-sm"
        >
          <p className="text-lg font-bold text-scout-navy">{stockNotice.title}</p>
          <p className="mt-1 text-gray-700">{stockNotice.detail}</p>
        </section>

        {/* Items by section */}
        {sectionsOnSale.map(({ section, sectionItems }) => (
          <section key={section.slug} aria-labelledby={`${section.slug}-uniform`}>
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
                      orderEmail={orderEmail}
                    />
                  </li>
                ))}
              </ul>
            </SectionProvider>
          </section>
        ))}
      </div>

      {/* How to order */}
      <section aria-labelledby="how-to-order-heading" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="how-to-order-heading" className="mb-8 text-3xl font-extrabold text-scout-navy">
            How to order
          </h2>
          <ol role="list" className="grid gap-6 sm:grid-cols-3">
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
          <p className="mt-10 text-gray-700">
            Email app didn’t open? Write to{' '}
            <a
              href={`mailto:${orderEmail}`}
              className="break-words font-semibold text-scout-purple underline"
            >
              {orderEmail}
            </a>{' '}
            with the section, item and size you’d like.
          </p>
        </div>
      </section>
    </div>
  )
}

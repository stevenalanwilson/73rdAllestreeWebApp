import type { Metadata } from 'next'
import Image from 'next/image'
import { EventTimeline } from '@73rd/ui'
import { FundraisingExampleNotice } from '@/components/FundraisingExampleNotice'
import { requirePageFlag } from '@/lib/flags'
import { FUNDRAISING, getEventWhen } from '@/lib/fundraising-config'

export const metadata: Metadata = {
  title: 'Fundraising',
  description: 'See the 73rd Allestree Scout Group’s fundraising events for the year and how to help.',
  robots: FUNDRAISING.isExample ? { index: false } : undefined,
}

const WAYS_TO_HELP = [
  {
    title: 'Give an hour',
    detail: 'Our events rely on volunteers. Setting up, running a stall or packing away all helps.',
  },
  {
    title: 'Donate a prize or run a stall',
    detail: 'We’d love to hear from local businesses, makers and community groups.',
  },
  {
    title: 'Come along',
    detail: 'Everyone is welcome at our fairs, so bring your family, friends and neighbours.',
  },
]

export default function FundraisingPage() {
  requirePageFlag('fundraising')

  const { year, purpose, events } = FUNDRAISING

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section aria-label="Fundraising hero" className="bg-scout-purple py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Fundraising in {year}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            Our events for the year ahead, and how you can help.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <FundraisingExampleNotice />

        {/* The year */}
        <section aria-labelledby="year-heading">
          <h2 id="year-heading" className="text-3xl font-extrabold text-scout-navy">
            The year ahead
          </h2>
          <p className="mb-8 mt-2 max-w-2xl text-gray-600">
            We share roughly when each event will be at the start of the year, then add the date,
            time and place as soon as they’re confirmed.
          </p>
          <EventTimeline
            events={events.map((event) => ({
              name: event.name,
              when: getEventWhen(event),
              summary: event.summary,
              kind: event.kind,
              theme: event.theme,
              stage: event.stage,
              href: `/fundraising/${event.slug}`,
              result: event.stage === 'finished' ? `${event.raised} raised` : undefined,
            }))}
          />
        </section>
      </div>

      {/* Where the money goes */}
      <section aria-labelledby="money-heading" className="bg-gray-200 py-16 text-scout-navy lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image
              src="/images/hall-booking/interior.jpg"
              alt="Inside Mitchell Hall, with its polished floor and climbing wall"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="money-heading" className="text-3xl font-extrabold">
              Where the money goes
            </h2>
            <p className="mt-4 text-lg">{purpose}</p>
          </div>
        </div>
      </section>

      {/* Ways to help */}
      <section aria-labelledby="help-heading" className="bg-group-red py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="help-heading" className="text-3xl font-extrabold">
            How you can help
          </h2>
          <ul role="list" className="mt-6 grid gap-8 sm:grid-cols-3">
            {WAYS_TO_HELP.map(({ title, detail }) => (
              <li key={title}>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1">{detail}</p>
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-group-red transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Offer to help
          </a>
        </div>
      </section>
    </div>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { EventCard } from '@73rd/ui'
import { FundraisingExampleNotice } from '@/components/FundraisingExampleNotice'
import { FundraisingSignpost } from '@/components/FundraisingSignpost'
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

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <FundraisingExampleNotice />
      </div>

      <FundraisingSignpost showAllLink={false} />

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-16 sm:px-6 lg:px-8">
        {/* The year */}
        <section aria-labelledby="year-heading">
          <h2 id="year-heading" className="text-3xl font-extrabold text-scout-navy">
            The year ahead
          </h2>
          <p className="mb-8 mt-2 max-w-2xl text-gray-600">
            We share roughly when each event will be at the start of the year, then add the date,
            time and place as soon as they’re confirmed.
          </p>
          <ol role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li key={event.slug}>
                <EventCard
                  name={event.name}
                  when={getEventWhen(event)}
                  summary={event.summary}
                  stage={event.stage}
                  href={`/fundraising/${event.slug}`}
                  result={event.stage === 'finished' ? `${event.raised} raised` : undefined}
                />
              </li>
            ))}
          </ol>
        </section>

        {/* Where the money goes */}
        <section
          aria-labelledby="money-heading"
          className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
        >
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
            <h2 id="money-heading" className="text-3xl font-extrabold text-scout-navy">
              Where the money goes
            </h2>
            <p className="mt-4 text-lg text-gray-700">{purpose}</p>
          </div>
        </section>

        {/* Ways to help */}
        <section aria-labelledby="help-heading">
          <h2 id="help-heading" className="text-3xl font-extrabold text-scout-navy">
            How you can help
          </h2>
          <ul role="list" className="mt-6 grid gap-8 sm:grid-cols-3">
            {WAYS_TO_HELP.map(({ title, detail }) => (
              <li key={title}>
                <h3 className="text-lg font-bold text-scout-navy">{title}</h3>
                <p className="mt-1 text-gray-600">{detail}</p>
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-group-red px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-purple"
          >
            Offer to help
          </a>
        </section>
      </div>
    </div>
  )
}

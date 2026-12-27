import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EVENT_KIND_PANELS, EventArtwork, EventKindLabel, EventStageBadge } from '@73rd/ui'
import { FundraisingExampleNotice } from '@/components/FundraisingExampleNotice'
import { FundraisingSignpost } from '@/components/FundraisingSignpost'
import { requirePageFlag } from '@/lib/flags'
import { FUNDRAISING, getEvent, getEventWhen } from '@/lib/fundraising-config'

interface EventPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return FUNDRAISING.events.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const event = getEvent((await params).slug)
  return {
    title: event?.name,
    description: event?.summary,
    robots: FUNDRAISING.isExample ? { index: false } : undefined,
  }
}

export default async function FundraisingEventPage({ params }: EventPageProps) {
  requirePageFlag('fundraising')

  const event = getEvent((await params).slug)
  if (!event) notFound()

  const isPlanned = event.stage === 'planned'
  const isFinished = event.stage === 'finished'
  const details = [
    { term: 'When', detail: getEventWhen(event) },
    { term: 'Time', detail: isPlanned ? 'To be confirmed' : event.time },
    { term: 'Where', detail: isPlanned ? 'To be confirmed' : event.venue },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        aria-label={`${event.name} hero`}
        className={`${EVENT_KIND_PANELS[event.kind]} relative flex flex-col overflow-hidden md:block`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
          <div className="md:w-1/2 md:pr-8">
            <Link
              href="/fundraising"
              className="inline-flex min-h-11 items-center font-semibold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              All fundraising events
            </Link>
            <div className="mt-4">
              <EventKindLabel kind={event.kind} />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {event.name}
            </h1>
            <p className="mt-4 text-lg">{event.summary}</p>
          </div>
        </div>
        <div className="aspect-video md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-1/2 md:max-w-2xl">
          <EventArtwork theme={event.theme} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <FundraisingExampleNotice />

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Key details: first on a phone, alongside on a desktop */}
          <section
            aria-labelledby="details-heading"
            className="self-start rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:order-last"
          >
            <h2 id="details-heading" className="text-xl font-bold text-scout-navy">
              Event details
            </h2>
            <div className="mt-3">
              <EventStageBadge stage={event.stage} />
            </div>
            <dl className="mt-5 space-y-4">
              {details.map(({ term, detail }) => (
                <div key={term}>
                  <dt className="text-sm text-gray-600">{term}</dt>
                  <dd className="font-semibold text-scout-navy">{detail}</dd>
                </div>
              ))}
            </dl>
            {isPlanned && (
              <p className="mt-5 text-gray-600">
                We’ll add the date, time and place here once they’re confirmed.
              </p>
            )}
          </section>

          <div className="space-y-12 lg:col-span-2">
            {isFinished && (
              <section aria-labelledby="result-heading">
                <h2 id="result-heading" className="text-3xl font-extrabold text-scout-navy">
                  Together we raised {event.raised}
                </h2>
                <p className="mt-4 text-lg text-gray-700">
                  Thank you to everyone who came, helped or donated.
                </p>
              </section>
            )}

            <section aria-labelledby="about-heading">
              <h2 id="about-heading" className="text-2xl font-extrabold text-scout-navy">
                About the event
              </h2>
              {event.about.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-2xl text-lg text-gray-700">
                  {paragraph}
                </p>
              ))}
            </section>

            {!isFinished && (
              <section aria-labelledby="help-heading">
                <h2 id="help-heading" className="text-2xl font-extrabold text-scout-navy">
                  How you can help
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
                  {event.help.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-group-red px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-purple"
                >
                  Get in touch about this event
                </a>
              </section>
            )}

            <section aria-labelledby="money-heading">
              <h2 id="money-heading" className="text-2xl font-extrabold text-scout-navy">
                Where the money goes
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-gray-700">{FUNDRAISING.purpose}</p>
            </section>
          </div>
        </div>
      </div>

      {isFinished && <FundraisingSignpost />}
    </div>
  )
}

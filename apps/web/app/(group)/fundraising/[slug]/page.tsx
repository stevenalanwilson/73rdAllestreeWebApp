import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  EVENT_KIND_PANELS,
  EventArtwork,
  EventKindLabel,
  EventPhotoCard,
  EventStageBadge,
} from '@73rd/ui'
import { FundraisingExampleNotice } from '@/components/FundraisingExampleNotice'
import { FundraisingSignpost } from '@/components/FundraisingSignpost'
import { requirePageFlag } from '@/lib/flags'
import { FUNDRAISING, getEvent, getEventWhen } from '@/lib/fundraising-config'
import { hasPublicPhoto } from '@/lib/public-photo'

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
            <div className="mt-4 flex flex-wrap gap-2">
              <EventKindLabel kind={event.kind} />
              <EventStageBadge stage={event.stage} />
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

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <FundraisingExampleNotice />

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Key details: first on a phone, alongside on a desktop */}
          <section
            aria-labelledby="details-heading"
            className={`${EVENT_KIND_PANELS[event.kind]} self-start rounded-3xl p-6 shadow-md sm:p-8 lg:order-last`}
          >
            <h2 id="details-heading" className="text-2xl font-extrabold">
              Event details
            </h2>
            <dl className="mt-5 space-y-4">
              {details.map(({ term, detail }) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd className="text-lg font-bold">{detail}</dd>
                </div>
              ))}
            </dl>
            {isPlanned && (
              <p className="mt-5">We’ll add the date, time and place here once they’re confirmed.</p>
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
              <h2 id="about-heading" className="text-3xl font-extrabold text-scout-navy">
                About the event
              </h2>
              {event.about.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-2xl text-lg text-gray-700">
                  {paragraph}
                </p>
              ))}
            </section>
          </div>
        </div>

        {event.leadPhoto && hasPublicPhoto(event.leadPhoto.src) && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[2/1]">
            <Image
              src={event.leadPhoto.src}
              alt={event.leadPhoto.alt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {event.highlights && (
          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="text-3xl font-extrabold text-scout-navy">
              What to expect
            </h2>
            <ul role="list" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {event.highlights.map(({ title, detail, photo }) => (
                <li key={title}>
                  <EventPhotoCard title={title} detail={detail} kind={event.kind}>
                    {hasPublicPhoto(photo.src) && (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    )}
                  </EventPhotoCard>
                </li>
              ))}
            </ul>
          </section>
        )}

        {event.goodToKnow && (
          <section
            aria-labelledby="good-to-know-heading"
            className={`${EVENT_KIND_PANELS[event.kind]} flex flex-col overflow-hidden rounded-3xl shadow-md lg:flex-row`}
          >
            {hasPublicPhoto(event.goodToKnow.photo.src) && (
              <div className="relative aspect-[4/3] lg:w-1/2">
                <Image
                  src={event.goodToKnow.photo.src}
                  alt={event.goodToKnow.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-10">
              <h2 id="good-to-know-heading" className="text-3xl font-extrabold sm:text-4xl">
                {event.goodToKnow.title}
              </h2>
              <p className="mt-4 text-lg">{event.goodToKnow.detail}</p>
            </div>
          </section>
        )}
      </div>

      {/* Where the money goes */}
      <section aria-labelledby="money-heading" className="bg-gray-200 py-16 text-scout-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="money-heading" className="text-3xl font-extrabold">
            Where the money goes
          </h2>
          <p className="mt-4 max-w-3xl text-lg">{FUNDRAISING.purpose}</p>
        </div>
      </section>

      {/* Ways to help */}
      {!isFinished && (
        <section aria-labelledby="help-heading" className="bg-group-red py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="help-heading" className="text-3xl font-extrabold">
              How you can help
            </h2>
            <ul className="mt-6 list-disc space-y-2 pl-6 text-lg">
              {event.help.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href="/contact"
              className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-group-red transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get in touch about this event
            </a>
          </div>
        </section>
      )}

      {isFinished && <FundraisingSignpost />}
    </div>
  )
}

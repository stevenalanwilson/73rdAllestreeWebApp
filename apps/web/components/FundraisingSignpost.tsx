import { EventSignpost } from '@73rd/ui'
import { FLAGS } from '@/lib/flags'
import { FUNDRAISING, getEventWhen, getNextEvent } from '@/lib/fundraising-config'

interface FundraisingSignpostProps {
  label?: string
  /** Point to the next fair rather than the next event of any size */
  majorOnly?: boolean
  /** Turn off on the page that already lists every event */
  showAllLink?: boolean
}

/** Points to the next fundraising event. Shows nothing when there isn't one. */
export function FundraisingSignpost({
  label = 'Our next fundraising event',
  majorOnly = false,
  showAllLink = true,
}: FundraisingSignpostProps) {
  const event = getNextEvent({ majorOnly })
  if (!FLAGS.pages.fundraising || !event) return null

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <EventSignpost
        label={FUNDRAISING.isExample ? `${label} (example)` : label}
        name={event.name}
        when={getEventWhen(event)}
        message={event.summary}
        href={`/fundraising/${event.slug}`}
        linkText="See how to help"
        moreHref={showAllLink ? '/fundraising' : undefined}
        moreText="See the full year"
      />
    </div>
  )
}

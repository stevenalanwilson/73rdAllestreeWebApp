import { type FC } from 'react'
import { EventArtwork, type EventTheme } from '../../primitives/EventArtwork'
import { EventKindLabel, EVENT_KIND_PANELS, type EventKind } from '../../primitives/EventKindLabel'
import { EventStageBadge, type EventStage } from '../../primitives/EventStageBadge'

export interface EventCardProps {
  name: string
  summary: string
  /** Sets the colour. Major events also get a larger, fully coloured card. */
  kind: EventKind
  theme: EventTheme
  stage: EventStage
  href: string
  /** Extra line for finished events, e.g. "£350 raised" */
  result?: string
}

const BORDERS: Record<EventKind, string> = {
  major: 'border-scout-purple',
  sponsored: 'border-scout-orange',
  minor: 'border-scout-teal',
}

export const EventCard: FC<EventCardProps> = ({
  name,
  summary,
  kind,
  theme,
  stage,
  href,
  result,
}) => {
  const isMajor = kind === 'major'

  return (
    <article
      className={`${BORDERS[kind]} ${
        isMajor
          ? `${EVENT_KIND_PANELS.major} lg:min-h-80`
          : 'bg-white text-scout-navy lg:min-h-60 dark:bg-scout-navy dark:text-white'
      } relative flex flex-col overflow-hidden rounded-3xl border-2 shadow-md transition-shadow focus-within:shadow-xl hover:shadow-xl lg:flex-row`}
    >
      <div
        className={`${EVENT_KIND_PANELS[kind]} ${isMajor ? 'lg:w-1/2' : 'lg:w-2/5'} aspect-video shrink-0 lg:aspect-auto`}
      >
        <div className="h-full lg:relative">
          <div className="h-full lg:absolute lg:inset-0">
            <EventArtwork theme={theme} />
          </div>
        </div>
      </div>
      <div
        className={`flex flex-1 flex-col items-start justify-center p-6 ${isMajor ? 'sm:p-8' : ''}`}
      >
        <div className="flex flex-wrap gap-2">
          <EventKindLabel kind={kind} />
          <EventStageBadge stage={stage} />
        </div>
        <h3 className={`mt-4 font-extrabold ${isMajor ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
          <a
            href={href}
            className="after:absolute after:inset-0 after:rounded-3xl hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-4 focus-visible:after:-outline-offset-8 focus-visible:after:outline-current"
          >
            {name}
          </a>
        </h3>
        <p className={`mt-3 ${isMajor ? 'text-lg' : ''}`}>{summary}</p>
        {result && <p className="mt-4 text-xl font-extrabold">{result}</p>}
      </div>
    </article>
  )
}

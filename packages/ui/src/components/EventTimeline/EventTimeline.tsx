import { type FC } from 'react'
import { EVENT_KIND_PANELS } from '../../primitives/EventKindLabel'
import { EventCard, type EventCardProps } from '../EventCard'

export interface TimelineEvent extends EventCardProps {
  /** A rough season or a full date, e.g. "Early summer 2027" */
  when: string
}

export interface EventTimelineProps {
  /** In the order they happen */
  events: readonly TimelineEvent[]
}

export const EventTimeline: FC<EventTimelineProps> = ({ events }) => {
  const nextIndex = events.findIndex((event) => event.stage !== 'finished')

  return (
    <ol role="list">
      {events.map(({ when, ...card }, index) => (
        <li key={card.href} className="relative pb-10 pl-10 last:pb-0 md:pl-60">
          {/* Line down to the next event */}
          {index < events.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-2.5 top-4 w-1 bg-gray-300 dark:bg-gray-600 md:left-48 md:top-10"
            />
          )}
          {index > 0 && (
            <span
              aria-hidden="true"
              className="absolute left-2.5 top-0 h-4 w-1 bg-gray-300 dark:bg-gray-600 md:left-48 md:h-10"
            />
          )}
          <span
            aria-hidden="true"
            className={`${EVENT_KIND_PANELS[card.kind]} absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-white shadow ring-2 ring-gray-400 dark:border-scout-navy md:top-7 md:-ml-2.5 md:left-48`}
          />
          <div className="mb-3 md:absolute md:left-0 md:top-6 md:w-40 md:text-right">
            {index === nextIndex && (
              <p className="font-bold text-scout-purple dark:text-white">Next up</p>
            )}
            <p className="text-lg font-extrabold leading-snug text-scout-navy dark:text-white">
              {when}
            </p>
          </div>
          <EventCard {...card} />
        </li>
      ))}
    </ol>
  )
}

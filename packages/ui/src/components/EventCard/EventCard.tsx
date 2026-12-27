'use client'

import { type FC } from 'react'
import { useSectionTheme } from '../../hooks/useSectionTheme'
import { EventStageBadge, type EventStage } from '../../primitives/EventStageBadge'

export interface EventCardProps {
  name: string
  /** A rough season or a full date, e.g. "Early summer 2027" */
  when: string
  summary: string
  stage: EventStage
  href: string
  /** Extra line for finished events, e.g. "£350 raised" */
  result?: string
}

export const EventCard: FC<EventCardProps> = ({ name, when, summary, stage, href, result }) => {
  const { sectionColour } = useSectionTheme()

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow focus-within:shadow-md hover:shadow-md dark:border-white/20 dark:bg-scout-navy">
      <div className={`${sectionColour} h-2`} aria-hidden="true" />
      <div className="flex flex-1 flex-col items-start p-6">
        <EventStageBadge stage={stage} />
        <h3 className="mt-4 text-xl font-bold text-scout-navy dark:text-white">
          <a
            href={href}
            className="after:absolute after:inset-0 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-purple dark:focus-visible:outline-white"
          >
            {name}
          </a>
        </h3>
        <p className="mt-1 font-semibold text-gray-700 dark:text-gray-200">{when}</p>
        <p className="mt-3 text-gray-600 dark:text-gray-300">{summary}</p>
        {result && <p className="mt-4 text-lg font-bold text-scout-navy dark:text-white">{result}</p>}
      </div>
    </article>
  )
}

import { type FC } from 'react'

/** How far along an event is, in the order it moves through them */
export type EventStage = 'planned' | 'date-confirmed' | 'get-involved' | 'finished'

export interface EventStageBadgeProps {
  stage: EventStage
}

export const EVENT_STAGE_LABELS: Record<EventStage, string> = {
  planned: 'Planned',
  'date-confirmed': 'Date confirmed',
  'get-involved': 'Get involved',
  finished: 'Finished',
}

const STAGE_STYLES: Record<EventStage, string> = {
  planned: 'border-gray-400 bg-white text-gray-700 dark:bg-scout-navy dark:text-gray-200',
  'date-confirmed':
    'border-scout-purple bg-white text-scout-purple dark:border-white dark:bg-scout-navy dark:text-white',
  'get-involved': 'border-scout-purple bg-scout-purple text-white dark:border-white',
  finished: 'border-gray-200 bg-gray-200 text-gray-700 dark:border-gray-600 dark:bg-gray-600 dark:text-white',
}

export const EventStageBadge: FC<EventStageBadgeProps> = ({ stage }) => (
  <span
    className={`${STAGE_STYLES[stage]} inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold`}
  >
    {EVENT_STAGE_LABELS[stage]}
  </span>
)

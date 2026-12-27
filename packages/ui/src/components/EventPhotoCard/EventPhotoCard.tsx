import { type FC, type ReactNode } from 'react'
import { EVENT_KIND_BORDERS, type EventKind } from '../../primitives/EventKindLabel'

export interface EventPhotoCardProps {
  title: string
  detail: string
  /** Matches the colour of the event's card on the timeline */
  kind: EventKind
  /** An image that fills its container, so the app can use its own. Leave out for a text card. */
  children?: ReactNode
}

export const EventPhotoCard: FC<EventPhotoCardProps> = ({ title, detail, kind, children }) => (
  <article
    className={`${EVENT_KIND_BORDERS[kind]} flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-md dark:bg-scout-navy`}
  >
    {children && <div className="relative aspect-[4/3]">{children}</div>}
    <div className="p-6">
      <h3 className="text-xl font-extrabold text-scout-navy dark:text-white">{title}</h3>
      <p className="mt-2 text-gray-700 dark:text-gray-200">{detail}</p>
    </div>
  </article>
)

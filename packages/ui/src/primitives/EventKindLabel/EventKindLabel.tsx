import { type FC } from 'react'

export type EventKind = 'major' | 'sponsored' | 'minor'

export interface EventKindLabelProps {
  kind: EventKind
}

export const EVENT_KIND_LABELS: Record<EventKind, string> = {
  major: 'Major event',
  sponsored: 'Sponsored event',
  minor: 'Smaller event',
}

/**
 * Purple, orange and teal sit roughly a third of the colour wheel apart, so the
 * three kinds are easy to tell apart. Purple is the deepest, so it carries the
 * most weight and marks the major events.
 *
 * Text pairings meet WCAG AA: white on purple, navy on orange and teal.
 */
export const EVENT_KIND_PANELS: Record<EventKind, string> = {
  major: 'bg-scout-purple text-white',
  sponsored: 'bg-scout-orange text-scout-navy',
  minor: 'bg-scout-teal text-scout-navy',
}

export const EVENT_KIND_BORDERS: Record<EventKind, string> = {
  major: 'border-scout-purple',
  sponsored: 'border-scout-orange',
  minor: 'border-scout-teal',
}

/** Names the kind of event in words, so the meaning never relies on colour */
export const EventKindLabel: FC<EventKindLabelProps> = ({ kind }) => (
  <span
    className={`${EVENT_KIND_PANELS[kind]} inline-flex items-center rounded-full border border-white px-3 py-1 text-xs font-bold`}
  >
    {EVENT_KIND_LABELS[kind]}
  </span>
)

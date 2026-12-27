'use client'

import { type FC, useId } from 'react'
import { useSectionTheme } from '../../hooks/useSectionTheme'

export interface EventSignpostProps {
  /** Short line above the name, e.g. "Our next fundraising event" */
  label: string
  name: string
  /** A rough season or a full date */
  when: string
  message: string
  href: string
  linkText: string
  /** Optional second link, e.g. to the full list of events */
  moreHref?: string
  moreText?: string
}

export const EventSignpost: FC<EventSignpostProps> = ({
  label,
  name,
  when,
  message,
  href,
  linkText,
  moreHref,
  moreText,
}) => {
  const headingId = useId()
  const { sectionColour } = useSectionTheme()

  return (
    <aside
      aria-labelledby={headingId}
      className="flex overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-white/20 dark:bg-scout-navy"
    >
      <div className={`${sectionColour} w-2 shrink-0`} aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-semibold text-gray-600 dark:text-gray-300">{label}</p>
          <h2 id={headingId} className="mt-1 text-2xl font-extrabold text-scout-navy dark:text-white">
            {name}
          </h2>
          <p className="mt-1 font-semibold text-gray-700 dark:text-gray-200">{when}</p>
          <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">{message}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-center">
          <a
            href={href}
            className={`${sectionColour} inline-flex min-h-11 items-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-navy dark:focus-visible:outline-white`}
          >
            {linkText}
          </a>
          {moreHref && moreText && (
            <a
              href={moreHref}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-scout-navy underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-navy dark:text-white dark:focus-visible:outline-white"
            >
              {moreText}
            </a>
          )}
        </div>
      </div>
    </aside>
  )
}

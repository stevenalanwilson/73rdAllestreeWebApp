import { type FC, type ReactNode, useId } from 'react'

/** Traffic light level: green = good to go, amber = take care, red = stop or unavailable */
export type StatusLevel = 'green' | 'amber' | 'red'

export interface StatusMessageProps {
  status: StatusLevel
  /** Short headline. Must make sense without the colour, e.g. "Stock is limited" */
  title: string
  /** Optional supporting text */
  children?: ReactNode
}

const STATUS_STYLES: Record<StatusLevel, { label: string; panel: string; icon: string; iconPath: string }> = {
  green: {
    label: 'Good to go',
    panel: 'border-status-green bg-status-green-light',
    icon: 'bg-status-green text-white',
    iconPath: 'M5 12.5l4.5 4.5L19 7.5',
  },
  amber: {
    label: 'Caution',
    panel: 'border-status-amber bg-status-amber-light',
    icon: 'bg-status-amber text-scout-navy',
    iconPath: 'M12 5v9M12 18.5v.01',
  },
  red: {
    label: 'Stop',
    panel: 'border-status-red bg-status-red-light',
    icon: 'bg-status-red text-white',
    iconPath: 'M7 7l10 10M17 7L7 17',
  },
}

export const StatusMessage: FC<StatusMessageProps> = ({ status, title, children }) => {
  const titleId = useId()
  const { label, panel, icon, iconPath } = STATUS_STYLES[status]

  return (
    <section
      aria-labelledby={titleId}
      className={`${panel} flex gap-4 rounded-2xl border-2 p-5 dark:bg-scout-navy sm:p-6`}
    >
      <span
        className={`${icon} flex h-8 w-8 shrink-0 items-center justify-center rounded-full`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={iconPath} />
        </svg>
      </span>
      <div>
        <p id={titleId} className="text-lg font-bold text-scout-navy dark:text-white">
          <span className="sr-only">{label}: </span>
          {title}
        </p>
        {children && <div className="mt-1 text-gray-700 dark:text-gray-200">{children}</div>}
      </div>
    </section>
  )
}

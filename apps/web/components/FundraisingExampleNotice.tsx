import { StatusMessage } from '@73rd/ui'
import { FUNDRAISING } from '@/lib/fundraising-config'

/** Marks the pages as a demonstration until the real plan replaces the examples */
export function FundraisingExampleNotice() {
  if (!FUNDRAISING.isExample) return null

  return (
    <StatusMessage status="amber" title="These are example events">
      <p>
        The events, dates and amounts are made up to show the committee how these pages could look.
        They are set as if it were May {FUNDRAISING.year}.
      </p>
    </StatusMessage>
  )
}

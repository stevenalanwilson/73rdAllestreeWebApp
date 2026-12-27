import type { EventKind, EventTheme } from '@73rd/ui'

interface EventBasics {
  /** Page address: /fundraising/<slug>. Keep it the same every year so posters still work. */
  slug: string
  name: string
  /** Sets the colour: 'major' (purple), 'sponsored' (orange) or 'minor' (teal) */
  kind: EventKind
  /** The picture on the card and event page */
  theme: EventTheme
  /** One sentence, used on cards and signposts */
  summary: string
  about: readonly string[]
  /** Ways people can help or take part */
  help: readonly string[]
  /** Rough time of year. Shown until there is a date. */
  season: string
}

interface ConfirmedDetails {
  /** YYYY-MM-DD */
  date: string
  time: string
  venue: string
}

export type FundraisingEvent = EventBasics &
  (
    | { stage: 'planned' }
    | ({ stage: 'date-confirmed' | 'get-involved' } & ConfirmedDetails)
    | ({ stage: 'finished'; /** e.g. '£350' */ raised: string } & ConfirmedDetails)
  )

/**
 * Everything that changes on the fundraising pages lives here. Edit, commit and
 * deploy to update the pages and every signpost across the site.
 *
 * An event starts as 'planned' with only a season. Move `stage` along as details
 * are agreed; the date, time and venue are then required.
 */
export const FUNDRAISING = {
  year: 2027,

  /** Shows the "example" notice and hides the pages from search engines. */
  isExample: true,

  /**
   * Scouts rules say money can only be spent on the purpose stated here, so the
   * committee needs to agree this wording.
   */
  purpose:
    'All the money we raise goes towards improving the 73rd’s facilities, so we can give the young people in our community a better experience.',

  /** In the order they happen */
  events: [
    {
      slug: 'spring-raffle',
      name: 'Spring raffle',
      kind: 'minor',
      theme: 'raffle',
      summary: 'A raffle at our family evening, with prizes given by local businesses.',
      about: [
        'Our first event of the year is a raffle, held during a family evening at the hall. Tickets are sold and drawn on the night.',
      ],
      help: ['Donate a prize', 'Buy a ticket on the night'],
      season: 'Spring 2027',
      stage: 'finished',
      date: '2027-03-19',
      time: '6pm to 8pm',
      venue: 'Mitchell Hall, Woodlands Road',
      raised: '£350',
    },
    {
      slug: 'sponsored-walk',
      name: 'Leaders’ sponsored walk',
      kind: 'sponsored',
      theme: 'walk',
      summary: 'Our leaders take on a long walk in the Peak District, sponsored by you.',
      about: [
        'Our leaders spend their evenings helping young people take on challenges. This time it’s their turn.',
        'They’ll walk together in the Peak District, and every pound of sponsorship goes to the Group.',
      ],
      help: ['Sponsor a leader', 'Share this page with family and friends', 'Cheer them on at the finish'],
      season: 'Late spring 2027',
      stage: 'get-involved',
      date: '2027-05-23',
      time: 'Starts at 9am',
      venue: 'Peak District, route to follow',
    },
    {
      slug: 'summer-fair',
      name: 'Summer fair',
      kind: 'major',
      theme: 'summer',
      summary: 'Stalls, games and food for the whole community, run by our volunteers.',
      about: [
        'The summer fair is one of our two big events of the year. Everyone is welcome, whether or not you have a child in Scouts.',
        'Expect stalls, games, food and drink, and activities run by our sections.',
      ],
      help: ['Volunteer for an hour on the day', 'Run a stall', 'Donate a prize', 'Come along and bring friends'],
      season: 'Early summer 2027',
      stage: 'date-confirmed',
      date: '2027-07-03',
      time: '12pm to 4pm',
      venue: 'Mitchell Hall, Woodlands Road',
    },
    {
      slug: 'quiz-night',
      name: 'Family quiz night',
      kind: 'minor',
      theme: 'quiz',
      summary: 'A relaxed evening of questions for teams of all ages.',
      about: ['Bring a team or join one on the night. There’ll be rounds for children as well as adults.'],
      help: ['Bring a team', 'Write a round of questions', 'Help set up'],
      season: 'Autumn 2027',
      stage: 'planned',
    },
    {
      slug: 'winter-fair',
      name: 'Winter fair',
      kind: 'major',
      theme: 'winter',
      summary: 'Gifts, crafts and festive food to finish our fundraising year.',
      about: [
        'The winter fair is our second big event, held in the run-up to Christmas and open to everyone.',
        'Expect craft and gift stalls, festive food and games for children.',
      ],
      help: ['Run a stall', 'Make something to sell', 'Volunteer for an hour on the day'],
      season: 'Before Christmas 2027',
      stage: 'planned',
    },
  ] satisfies FundraisingEvent[] as readonly FundraisingEvent[],
}

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** The full date once there is one, otherwise the rough season */
export function getEventWhen(event: FundraisingEvent): string {
  if (event.stage === 'planned') return event.season
  // Some versions of Intl put a comma after the weekday
  return DATE_FORMAT.format(new Date(event.date)).replace(',', '')
}

export function getEvent(slug: string): FundraisingEvent | undefined {
  return FUNDRAISING.events.find((event) => event.slug === slug)
}

/** The first event that isn't finished */
export function getNextEvent({ majorOnly = false } = {}): FundraisingEvent | undefined {
  return FUNDRAISING.events.find(
    (event) => event.stage !== 'finished' && (!majorOnly || event.kind === 'major'),
  )
}

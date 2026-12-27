import { type FC, type ReactNode } from 'react'

export type EventTheme = 'summer' | 'winter' | 'walk' | 'raffle' | 'quiz'

export interface EventArtworkProps {
  theme: EventTheme
}

const BUNTING = [
  { x: 10, y: 27, fill: 'fill-scout-orange' },
  { x: 65, y: 43, fill: 'fill-white' },
  { x: 120, y: 53, fill: 'fill-scout-teal' },
  { x: 175, y: 57, fill: 'fill-scout-orange' },
  { x: 230, y: 55, fill: 'fill-white' },
  { x: 285, y: 47, fill: 'fill-scout-teal' },
  { x: 340, y: 33, fill: 'fill-scout-orange' },
]

const SUN_RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

const SNOW = [
  [30, 40, 4], [75, 90, 3], [110, 30, 5], [150, 75, 3], [185, 35, 4], [225, 95, 4],
  [255, 25, 3], [380, 110, 4], [350, 145, 3], [55, 140, 4], [205, 135, 3], [385, 30, 4],
]

const TREES = [
  { x: 60, y: 128, scale: 1 },
  { x: 118, y: 146, scale: 0.7 },
  { x: 345, y: 138, scale: 0.9 },
]

/** Scenes have no background, so the colour behind them can show the kind of event */
const SCENES: Record<EventTheme, ReactNode> = {
  summer: (
    <>
      <g transform="translate(305 118)">
        {SUN_RAYS.map((angle) => (
          <rect
            key={angle}
            x="-3"
            y="-66"
            width="6"
            height="15"
            rx="3"
            transform={`rotate(${angle})`}
            className="fill-scout-orange"
          />
        ))}
        <circle r="42" className="fill-scout-orange" />
      </g>
      <path d="M0 22Q200 92 400 14" strokeWidth="3" className="fill-none stroke-white" />
      {BUNTING.map(({ x, y, fill }) => (
        <path key={x} d={`M${x} ${y}h36l-18 34z`} className={fill} />
      ))}
      <path d="M0 240Q70 130 230 185T400 165V240z" className="fill-scout-green" />
      {/* Stall */}
      <rect x="92" y="150" width="7" height="66" className="fill-white" />
      <rect x="201" y="150" width="7" height="66" className="fill-white" />
      <rect x="88" y="182" width="124" height="38" rx="4" className="fill-white" />
      <circle cx="118" cy="174" r="9" className="fill-group-red" />
      <circle cx="140" cy="174" r="9" className="fill-scout-orange" />
      <rect x="164" y="160" width="26" height="22" rx="3" className="fill-scout-teal" />
      <path d="M94 112h112l16 34H78z" className="fill-white" />
      <path d="M94 112h22l-9 34H78zM139 112h22l3 34h-28zM184 112h22l16 34h-29z" className="fill-group-red" />
      <path d="M78 145h29a14.5 12 0 0 1-29 0zM136 145h28a14 12 0 0 1-28 0zM193 145h29a14.5 12 0 0 1-29 0z" className="fill-group-red" />
      <path d="M107 145h29a14.5 12 0 0 1-29 0zM164 145h29a14.5 12 0 0 1-29 0z" className="fill-white" />
    </>
  ),
  winter: (
    <>
      <circle cx="305" cy="62" r="30" className="fill-white" />
      {SNOW.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className="fill-white" />
      ))}
      <path d="M0 240Q90 110 250 176T400 160V240z" className="fill-white/40" />
      {TREES.map(({ x, y, scale }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <rect x="-5" y="66" width="10" height="16" className="fill-scout-navy" />
          <path d="M0 22l34 46h-68z" className="fill-scout-green" />
          <path d="M0-4l27 40h-54z" className="fill-scout-green" />
          <path d="M0-30l20 34h-40z" className="fill-scout-green" />
          <path d="M0-30l10 17-5 4-5-4-5 4-5-4z" className="fill-white" />
        </g>
      ))}
      {/* Cabin */}
      <rect x="178" y="150" width="94" height="66" className="fill-group-red" />
      <path d="M164 154l61-46 61 46z" className="fill-white" />
      <rect x="192" y="168" width="22" height="20" rx="2" className="fill-scout-orange" />
      <rect x="236" y="168" width="22" height="48" rx="2" className="fill-scout-orange" />
      <path d="M0 240Q90 180 210 206T400 200V240z" className="fill-white" />
    </>
  ),
  walk: (
    <>
      <circle cx="92" cy="66" r="30" className="fill-white" />
      <path d="M0 240L120 92l66 58 86-104L420 200V240z" className="fill-scout-purple/40" />
      <path d="M272 46l36 43-20 10-16-10-18 12-14-16z" className="fill-white" />
      <path d="M272 48V12" strokeWidth="4" strokeLinecap="round" className="stroke-scout-navy" />
      <path d="M274 12l30 10-30 11z" className="fill-group-red" />
      <path d="M0 240Q80 110 210 172T400 156V240z" className="fill-scout-purple" />
      <path
        d="M150 240C170 214 262 218 250 194S196 180 214 160"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="2 17"
        className="fill-none stroke-white"
      />
    </>
  ),
  raffle: (
    <>
      {[
        { turn: 'translate(222 138) rotate(12)', paper: 'fill-scout-orange' },
        { turn: 'translate(186 112) rotate(-10)', paper: 'fill-white' },
      ].map(({ turn, paper }) => (
        <g key={turn} transform={turn}>
          <path
            d="M-105-48H105V-15a15 15 0 0 0 0 30V48H-105V15a15 15 0 0 0 0-30z"
            className={paper}
          />
          <path d="M52-42V42" strokeWidth="3" strokeDasharray="6 7" className="stroke-scout-navy" />
          <path
            d="M-28-30l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z"
            className="fill-scout-purple"
          />
        </g>
      ))}
      <circle cx="58" cy="52" r="7" className="fill-white" />
      <circle cx="345" cy="46" r="9" className="fill-scout-orange" />
      <circle cx="78" cy="198" r="9" className="fill-scout-purple" />
      <circle cx="338" cy="212" r="6" className="fill-white" />
    </>
  ),
  quiz: (
    <>
      <path
        d="M98 38h104a22 22 0 0 1 22 22v62a22 22 0 0 1-22 22h-60l-34 30v-30h-10a22 22 0 0 1-22-22V60a22 22 0 0 1 22-22z"
        className="fill-white"
      />
      <path
        d="M126 78a24 22 0 1 1 34 20c-8 5-10 8-10 15"
        strokeWidth="12"
        strokeLinecap="round"
        className="fill-none stroke-scout-purple"
      />
      <circle cx="150" cy="131" r="7" className="fill-scout-purple" />
      <path
        d="M232 104h76a20 20 0 0 1 20 20v46a20 20 0 0 1-20 20h-6v26l-30-26h-40a20 20 0 0 1-20-20v-46a20 20 0 0 1 20-20z"
        className="fill-scout-orange"
      />
      <path
        d="M247 148l16 16 32-33"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-scout-navy"
      />
      <circle cx="292" cy="54" r="9" className="fill-white" />
      <circle cx="60" cy="196" r="8" className="fill-scout-orange" />
    </>
  ),
}

/** A decorative scene that fills its container. Hidden from screen readers. */
export const EventArtwork: FC<EventArtworkProps> = ({ theme }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 400 240"
    preserveAspectRatio="xMidYMax slice"
    className="h-full w-full"
  >
    {SCENES[theme]}
  </svg>
)

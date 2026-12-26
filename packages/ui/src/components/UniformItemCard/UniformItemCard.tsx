'use client'

import { type FC, type MouseEvent, useId, useState } from 'react'
import { useSectionTheme } from '../../hooks/useSectionTheme'
import { buildOrderEmail } from './buildOrderEmail'

export interface UniformItemCardProps {
  /** Item name without the section, e.g. "Jumper" */
  name: string
  sizes: readonly string[]
  /** Address orders are sent to */
  orderEmail: string
  /** Display price, e.g. "£12". Shows "Price on request" when omitted. */
  price?: string
}

export const UniformItemCard: FC<UniformItemCardProps> = ({ name, sizes, orderEmail, price }) => {
  const { sectionColour, sectionName } = useSectionTheme()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [showSizeError, setShowSizeError] = useState(false)
  const id = useId()

  const headingId = `${id}-heading`
  const errorId = `${id}-error`
  const itemName = sectionName ? `${sectionName} ${name}` : name

  const handleOrderClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (selectedSize) return
    event.preventDefault()
    setShowSizeError(true)
  }

  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-scout-navy"
    >
      <div className={`${sectionColour} h-2`} aria-hidden="true" />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id={headingId} className="text-xl font-bold text-scout-navy dark:text-white">
            {itemName}
          </h3>
          <p className="shrink-0 text-sm font-semibold text-gray-600 dark:text-gray-300">
            {price ?? 'Price on request'}
          </p>
        </div>

        <fieldset className="mt-4" aria-describedby={showSizeError ? errorId : undefined}>
          <legend className="text-sm font-semibold text-scout-navy dark:text-white">
            Choose a size
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((size) => {
              const isSelected = size === selectedSize
              return (
                <label
                  key={size}
                  className={`flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border px-4 text-sm font-semibold focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-scout-purple dark:focus-within:outline-white ${
                    isSelected
                      ? `${sectionColour} border-transparent text-white`
                      : 'border-gray-500 text-scout-navy hover:bg-gray-100 dark:text-white dark:hover:bg-white/10'
                  }`}
                >
                  <input
                    type="radio"
                    name={`${id}-size`}
                    value={size}
                    checked={isSelected}
                    onChange={() => {
                      setSelectedSize(size)
                      setShowSizeError(false)
                    }}
                    className="sr-only"
                  />
                  {size}
                </label>
              )
            })}
          </div>
        </fieldset>

        <p
          id={errorId}
          role="alert"
          className="my-3 min-h-5 text-sm font-semibold text-group-red dark:text-white"
        >
          {showSizeError ? 'Please choose a size first.' : ''}
        </p>

        <a
          href={buildOrderEmail({ orderEmail, itemName, size: selectedSize, price })}
          onClick={handleOrderClick}
          aria-label={`Order by email: ${itemName}`}
          className={`${sectionColour} mt-auto inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scout-purple dark:focus-visible:outline-white`}
        >
          Order by email
        </a>
      </div>
    </article>
  )
}

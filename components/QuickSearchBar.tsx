'use client'

import { useEffect, useRef, useState } from 'react'

type Tab = 'buy' | 'rent' | 'sell'

const HOME_TYPES = [
  'House',
  'Apartment',
  'Condo',
  'Villa',
  'Townhouse',
  'Land',
  'Commercial',
] as const

/**
 * Compact "Find something..." search bar designed to live on listing pages
 * (Buy / Rent / New Development / Condo / Boreys / Land / Commercial).
 *
 * Renders TWO copies that share state via this component's hooks:
 *   1. An inline card under the page hero — also serves as the sentinel
 *      observed by IntersectionObserver.
 *   2. A fixed docked bar pinned at top-16 (under the navbar) that fades
 *      in once the inline card scrolls behind the navbar.
 *
 * Submitting from either copy navigates to /buy or /rent (or /add-property
 * when SELL is selected) with the appropriate query params, matching the
 * homepage hero search's behavior.
 */
export default function QuickSearchBar({
  defaultTab = 'buy',
}: {
  defaultTab?: Tab
}) {
  const [activeTab, setActiveTab] = useState<Tab>(defaultTab)
  const [homeType, setHomeType] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isDocked, setIsDocked] = useState(false)
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    // Navbar is sticky at top with h-16 (~64px). Offset the observer root by
    // that amount so the docked bar fires exactly when the inline bar slides
    // behind the navbar.
    const observer = new IntersectionObserver(
      ([entry]) => setIsDocked(!entry.isIntersecting),
      { rootMargin: '-64px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (homeType) params.append('property_type', homeType)
    if (searchQuery) params.append('search', searchQuery)

    if (activeTab === 'sell') {
      window.location.href = '/add-property'
      return
    }

    if (activeTab === 'buy') {
      params.append('listing_type', 'For Sale')
      window.location.href = `/buy?${params.toString()}`
    } else {
      params.append('listing_type', 'For Rent')
      window.location.href = `/rent?${params.toString()}`
    }
  }

  const inner = (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:flex-nowrap">
      {/* Buy / Rent / Sell tabs */}
      <div className="flex shrink-0 overflow-hidden rounded-lg border-2 border-blue-600 text-sm font-semibold">
        {(['buy', 'rent', 'sell'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 transition-colors ${
              activeTab === tab
                ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white text-gray-700 hover:bg-blue-50'
            }`}
            type="button"
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Home type — hidden on small screens to keep the bar single-line */}
      <select
        value={homeType}
        onChange={(e) => setHomeType(e.target.value)}
        aria-label="Home Type"
        className="hidden shrink-0 rounded-lg border-2 border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-500 focus:outline-none md:block"
      >
        <option value="">Home Type</option>
        {HOME_TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Search input — takes the remaining width */}
      <div className="relative min-w-0 flex-1">
        <i className="fas fa-search pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Find something..."
          aria-label="Search"
          className="w-full rounded-lg border-2 border-gray-200 bg-white py-1.5 pl-9 pr-3 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        onClick={handleSearch}
        type="button"
        aria-label="Search"
        className="flex shrink-0 items-center justify-center rounded-lg bg-linear-to-r from-cyan-500 to-blue-500 px-4 py-1.5 text-sm font-bold text-white shadow transition-all duration-200 hover:from-cyan-600 hover:to-blue-600"
      >
        {/* Mobile: icon only. ≥sm: text only. Wrapped in <span> so Tailwind's
            display utilities aren't overridden by Font Awesome's
            `.fas { display: inline-block }`. */}
        <span className="inline sm:hidden" aria-hidden="true">
          <i className="fas fa-search" />
        </span>
        <span className="hidden sm:inline">Search</span>
      </button>
    </div>
  )

  return (
    <>
      {/* Inline card — sits under the page hero and acts as the dock sentinel */}
      <div
        ref={sentinelRef}
        className="mb-6 rounded-xl border border-gray-200 bg-white p-3 shadow-md sm:p-4"
      >
        {inner}
      </div>

      {/* Docked bar — fades in once the inline card scrolls behind the navbar */}
      <div
        aria-hidden={!isDocked}
        className={`fixed left-0 right-0 top-16 z-40 border-b border-gray-200 bg-white shadow-md transition-all duration-200 ease-out ${
          isDocked
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0'
        }`}
      >
        <div className="max-w-8xl mx-auto px-4 py-3 sm:px-6 lg:px-8">{inner}</div>
      </div>
    </>
  )
}

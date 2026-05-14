'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchSection() {
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [listingType, setListingType] = useState<'For Sale' | 'For Rent'>('For Sale')

  const handleSearch = () => {
    const params = new URLSearchParams()

    // Add search/location query
    if (location.trim()) {
      params.append('search', location.trim())
    }

    // Add property type
    if (propertyType) {
      params.append('property_type', propertyType)
    }

    // Parse and add price range
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(p => p.replace(/[^0-9]/g, ''))
      if (min) params.append('min_price', min)
      if (max) params.append('max_price', max)
    }

    // Navigate to buy or rent page with filters
    const targetPage = listingType === 'For Rent' ? '/rent' : '/buy'
    const queryString = params.toString()
    router.push(queryString ? `${targetPage}?${queryString}` : targetPage)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <section className="py-12 bg-white shadow-md -mt-10 mx-4 md:mx-20 rounded-lg relative z-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Listing Type Toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg border border-gray-200 p-1 bg-gray-50">
            <button
              onClick={() => setListingType('For Sale')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${listingType === 'For Sale'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-600'
                }`}
            >
              Buy
            </button>
            <button
              onClick={() => setListingType('For Rent')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${listingType === 'For Rent'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-600'
                }`}
            >
              Rent
            </button>
          </div>
        </div>

        {/* Search Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search location, city, or keyword..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={handleKeyDown}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">Property Type</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Land">Land</option>
            <option value="Commercial">Commercial</option>
          </select>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">Price Range</option>
            <option value="0-100000">$0 - $100,000</option>
            <option value="100000-300000">$100,000 - $300,000</option>
            <option value="300000-500000">$300,000 - $500,000</option>
            <option value="500000-1000000">$500,000 - $1,000,000</option>
            <option value="1000000-">$1,000,000+</option>
          </select>
          <button
            onClick={handleSearch}
            className="btn-primary flex items-center justify-center gap-2"
          >
            <i className="fas fa-search"></i>
            Search
          </button>
        </div>
      </div>
    </section>
  )
}

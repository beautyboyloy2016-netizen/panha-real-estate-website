'use client'

import { useState, useEffect, useRef } from 'react'

export const dynamic = 'force-dynamic'
import Image from 'next/image'
import Link from 'next/link'
import {
  getFeaturedProjects,
  getProperties,
  getLatestNews,
  getLocations,
  getServicedApartments,
  getBoreys,
  getLuxuryVillas,
  getUnderMarketValue,
  Project,
  Property,
  NewsArticle,
  Location
} from '@/lib/api'

export default function Home() {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)
  const [isOtherFeaturesOpen, setIsOtherFeaturesOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('buy')
  const [priceValue, setPriceValue] = useState(2500000)
  const [areaValue, setAreaValue] = useState(5000)

  // API Data
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([])
  const [saleProperties, setSaleProperties] = useState<Property[]>([])
  const [rentProperties, setRentProperties] = useState<Property[]>([])
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [servicedApartments, setServicedApartments] = useState<Property[]>([])
  const [boreys, setBoreys] = useState<Property[]>([])
  const [luxuryVillas, setLuxuryVillas] = useState<Property[]>([])
  const [underMarketValue, setUnderMarketValue] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  // Search fields
  const [homeType, setHomeType] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [bedrooms, setBedrooms] = useState('')
  const [bathrooms, setBathrooms] = useState('')
  const [city, setCity] = useState('')
  const [area, setArea] = useState('')
  const [propertyId, setPropertyId] = useState('')

  // Features checkboxes
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

  // Docked search bar visibility (fades in once the hero search scrolls behind the navbar)
  const [isSearchDocked, setIsSearchDocked] = useState(false)
  const heroSearchRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = heroSearchRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    // Navbar is sticky at top with h-16 (~64px). We offset the observer root by that amount
    // so the dock kicks in exactly when the hero search slides behind the navbar.
    const observer = new IntersectionObserver(
      ([entry]) => setIsSearchDocked(!entry.isIntersecting),
      { rootMargin: '-64px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [
          projects,
          forSale,
          forRent,
          news,
          locs,
          serviced,
          boreyList,
          villas,
          deals
        ] = await Promise.all([
          getFeaturedProjects(),
          getProperties({ listing_type: 'For Sale', per_page: 4, sort_by: 'created_at', sort_order: 'desc' }),
          getProperties({ listing_type: 'For Rent', per_page: 3, sort_by: 'created_at', sort_order: 'desc' }),
          getLatestNews(),
          getLocations(),
          getServicedApartments(4),
          getBoreys(2),
          getLuxuryVillas(3),
          getUnderMarketValue(3)
        ])
        setFeaturedProjects(projects.slice(0, 3))
        setSaleProperties(forSale.data)
        setRentProperties(forRent.data)
        setNewsArticles(news.slice(0, 3))
        setLocations(locs)
        setServicedApartments(serviced)
        setBoreys(boreyList)
        setLuxuryVillas(villas)
        setUnderMarketValue(deals)
      } catch (err) {
        console.error('Error loading data:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    )
  }

  const handleSearch = () => {
    // Build search query parameters matching API PropertyFilters
    const params = new URLSearchParams()

    if (homeType) params.append('property_type', homeType)
    if (searchQuery) params.append('search', searchQuery)
    if (bedrooms) params.append('min_bedrooms', bedrooms)
    if (bathrooms) params.append('bathrooms', bathrooms)
    if (city) params.append('city', city)
    if (area) params.append('district', area)
    if (propertyId) params.append('id', propertyId)
    if (priceValue < 2500000) params.append('max_price', priceValue.toString())
    if (areaValue < 5000) params.append('max_area', areaValue.toString())
    if (selectedFeatures.length > 0) {
      selectedFeatures.forEach(feature => params.append('features[]', feature))
    }

    // Add listing type based on active tab
    if (activeTab === 'buy') {
      params.append('listing_type', 'For Sale')
    } else if (activeTab === 'rent') {
      params.append('listing_type', 'For Rent')
    }

    // Redirect to appropriate listing page based on active tab
    if (activeTab === 'sell') {
      window.location.href = '/add-property'
    } else {
      const destination = activeTab === 'buy' ? '/buy' : '/rent'
      window.location.href = `${destination}?${params.toString()}`
    }
  }

  const handleReset = () => {
    setHomeType('')
    setSearchQuery('')
    setBedrooms('')
    setBathrooms('')
    setCity('')
    setArea('')
    setPropertyId('')
    setPriceValue(2500000)
    setAreaValue(5000)
    setSelectedFeatures([])
  }

  // Hero section now grows naturally with content - no fixed height needed

  return (
    <div suppressHydrationWarning>
      {/* Docked search bar — fades in once the hero search scrolls behind the navbar */}
      <div
        aria-hidden={!isSearchDocked}
        className={`fixed left-0 right-0 top-16 z-40 border-b border-gray-200 bg-white shadow-md transition-all duration-200 ease-out ${
          isSearchDocked
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0'
        }`}
      >
        <div className="max-w-8xl mx-auto flex flex-wrap items-center gap-2 px-4 py-3 sm:px-6 sm:gap-3 lg:px-8 lg:flex-nowrap">
          {/* Compact Buy / Rent / Sell tabs */}
          <div className="flex shrink-0 rounded-lg border-2 border-blue-600 overflow-hidden text-sm font-semibold">
            {(['buy', 'rent', 'sell'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 transition-colors ${
                  activeTab === tab
                    ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50'
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Home Type — hidden on small screens */}
          <select
            value={homeType}
            onChange={(e) => setHomeType(e.target.value)}
            aria-label="Home Type"
            className="hidden md:block shrink-0 rounded-lg border-2 border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Home Type</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Condo">Condo</option>
            <option value="Villa">Villa</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Land">Land</option>
            <option value="Commercial">Commercial</option>
          </select>

          {/* Search input — takes the remaining width */}
          <div className="relative flex-1 min-w-0">
            <i className="fas fa-search pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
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
      </div>

      {/* Hero Section - grows naturally with content */}
      <section
        className="relative bg-gray-900 transition-all duration-500"
        style={{
          backgroundImage: 'url(/images/hero-bg.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-3 sm:px-4 pt-20 sm:pt-12 pb-8">
          <div className="text-center text-white w-full max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4">Find Your Dream Home</h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8">Discover the perfect property in your ideal location</p>

            {/* Progressive Search Bar */}
            <div
              ref={heroSearchRef}
              className="bg-white/95 backdrop-blur-sm p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl shadow-2xl max-w-6xl mx-auto transition-all duration-500 mb-8"
            >

              {/* Tab Selection */}
              <div className="flex mb-6 gap-0">
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`flex-1 flex items-center justify-center px-3 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === 'buy'
                    ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-l-lg'
                    : 'bg-white text-gray-700 border-2 border-blue-600 rounded-l-lg hover:bg-blue-50'
                    }`}
                >
                  <i className="fas fa-home mr-1 sm:mr-2 text-xs sm:text-base"></i>BUY
                </button>
                <button
                  onClick={() => setActiveTab('rent')}
                  className={`flex-1 flex items-center justify-center px-3 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === 'rent'
                    ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-white text-gray-700 border-2 border-blue-600 hover:bg-blue-50'
                    }`}
                >
                  <i className="fas fa-home mr-1 sm:mr-2 text-xs sm:text-base"></i>RENT
                </button>
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`flex-1 flex items-center justify-center px-3 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === 'sell'
                    ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-r-lg'
                    : 'bg-white text-gray-700 border-2 border-blue-600 rounded-r-lg hover:bg-blue-50'
                    }`}
                >
                  <i className="fas fa-building mr-1 sm:mr-2 text-xs sm:text-base"></i>SELL
                </button>
              </div>

              {/* Basic Search */}
              <div className="transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
                  {/* Home Type */}
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Home Type</label>
                    <select
                      value={homeType}
                      onChange={(e) => setHomeType(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select</option>
                      <option value="House">House</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Condo">Condo</option>
                      <option value="Villa">Villa</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Land">Land</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>

                  {/* Search Input */}
                  <div className="lg:col-span-6">
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Search</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        placeholder="Find something..."
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none transition-colors duration-300"
                      />
                      <i className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    </div>
                  </div>

                  {/* Advanced Search Button */}
                  <div className="lg:col-span-2 flex items-end">
                    <button
                      onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg font-semibold transition-all duration-300 flex items-center justify-center border-2 ${isAdvancedOpen
                        ? 'bg-red-50 border-red-300 text-red-600'
                        : 'bg-linear-to-r from-gray-50 to-blue-50 border-blue-300 text-blue-600 hover:from-blue-50 hover:to-blue-100'
                        }`}
                    >
                      <i className={`fas ${isAdvancedOpen ? 'fa-minus-circle' : 'fa-plus-circle'} mr-1 sm:mr-2 text-xs sm:text-sm`}></i>
                      <span className="hidden sm:inline">{isAdvancedOpen ? 'Hide' : 'Advanced'}</span>
                      <span className="sm:hidden">{isAdvancedOpen ? 'Hide' : 'More'}</span>
                    </button>
                  </div>

                  {/* Search Button */}
                  <div className="lg:col-span-1 flex items-end">
                    <button
                      onClick={handleSearch}
                      aria-label="Search"
                      className="w-full bg-linear-to-r from-cyan-500 to-blue-500 text-white font-bold py-2.5 sm:py-3 px-3 sm:px-4 text-sm sm:text-base rounded-lg hover:from-cyan-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center"
                    >
                      {/* Mobile: icon only. ≥sm: text only. Wrapped in <span>
                          so Tailwind's display utilities aren't overridden
                          by Font Awesome's `.fas { display: inline-block }`. */}
                      <span className="inline sm:hidden" aria-hidden="true">
                        <i className="fas fa-search"></i>
                      </span>
                      <span className="hidden sm:inline">Search</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Advanced Search Fields */}
              {isAdvancedOpen && (
                <div className="transition-all duration-500 mt-4 sm:mt-6 border-t-2 border-gray-100 pt-4 sm:pt-6">
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Bedrooms</label>
                      <select
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">All Bedrooms</option>
                        <option value="0">Studio</option>
                        <option value="1">1 Bedroom</option>
                        <option value="2">2 Bedrooms</option>
                        <option value="3">3 Bedrooms</option>
                        <option value="4">4 Bedrooms</option>
                        <option value="5">5+ Bedrooms</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Bathrooms</label>
                      <select
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">All Bathrooms</option>
                        <option value="1">1 Bathroom</option>
                        <option value="2">2 Bathrooms</option>
                        <option value="3">3 Bathrooms</option>
                        <option value="4">4+ Bathrooms</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">All Cities</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">All Cities</option>
                        <option value="Phnom Penh">Phnom Penh</option>
                        <option value="Siem Reap">Siem Reap</option>
                        <option value="Sihanoukville">Sihanoukville</option>
                        <option value="Battambang">Battambang</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">All Areas</label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="">All Areas</option>
                        <option value="Downtown">Downtown</option>
                        <option value="Suburbs">Suburbs</option>
                        <option value="Waterfront">Waterfront</option>
                        <option value="Mountain View">Mountain View</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 2: Sliders */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Price Range</label>
                      <div className="space-y-3">
                        <input
                          type="range"
                          className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                          min="100000"
                          max="5000000"
                          step="50000"
                          value={priceValue}
                          onChange={(e) => setPriceValue(parseInt(e.target.value))}
                          style={{
                            background: `linear-gradient(to right, rgb(37 99 235) 0%, rgb(37 99 235) ${((priceValue - 100000) / (5000000 - 100000)) * 100}%, rgb(191 219 254) ${((priceValue - 100000) / (5000000 - 100000)) * 100}%, rgb(191 219 254) 100%)`
                          }}
                        />
                        <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                          <span>$100K</span>
                          <span className="font-bold text-blue-600">to</span>
                          <span className="font-bold text-blue-600">{formatCurrency(priceValue)}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Area Size</label>
                      <div className="space-y-3">
                        <input
                          type="range"
                          className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
                          min="0"
                          max="10000"
                          step="100"
                          value={areaValue}
                          onChange={(e) => setAreaValue(parseInt(e.target.value))}
                          style={{
                            background: `linear-gradient(to right, rgb(34 197 94) 0%, rgb(34 197 94) ${(areaValue / 10000) * 100}%, rgb(187 247 208) ${(areaValue / 10000) * 100}%, rgb(187 247 208) 100%)`
                          }}
                        />
                        <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                          <span>0 sqm</span>
                          <span className="font-bold text-green-600">to</span>
                          <span className="font-bold text-green-600">{areaValue} sqm</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">Property ID</label>
                      <input
                        type="text"
                        value={propertyId}
                        onChange={(e) => setPropertyId(e.target.value)}
                        placeholder="Enter ID..."
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Other Features Button */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button
                      onClick={() => setIsOtherFeaturesOpen(!isOtherFeaturesOpen)}
                      className={`px-4 sm:px-6 py-2 text-sm sm:text-base rounded-lg font-semibold transition-all duration-300 flex items-center justify-center border-2 ${isOtherFeaturesOpen
                        ? 'bg-red-50 border-red-300 text-red-600'
                        : 'bg-linear-to-r from-gray-50 to-green-50 border-green-300 text-green-600 hover:from-green-50 hover:to-green-100'
                        }`}
                    >
                      <i className={`fas ${isOtherFeaturesOpen ? 'fa-minus' : 'fa-list-ul'} mr-2`}></i>
                      {isOtherFeaturesOpen ? 'Hide Features' : 'Other Features'}
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-4 sm:px-6 py-2 text-sm sm:text-base rounded-lg font-semibold transition-all duration-300 flex items-center justify-center border-2 bg-linear-to-r from-gray-50 to-red-50 border-red-300 text-red-600 hover:from-red-50 hover:to-red-100"
                    >
                      <i className="fas fa-redo mr-2"></i>
                      Reset All
                    </button>
                  </div>
                </div>
              )}

              {/* Other Features Section */}
              {isOtherFeaturesOpen && (
                <div className="transition-all duration-500 mt-4 sm:mt-6 border-t-2 border-gray-100 pt-4 sm:pt-6">
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-600 uppercase mb-3 sm:mb-4">Select Additional Features ({selectedFeatures.length} selected)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                    {['Air Conditioning', 'Laundry', 'Washer', 'Barbeque', 'Lawn', 'Sauna', 'WiFi', 'Dryer', 'Microwave', 'Swimming Pool', 'Window Coverings', 'Gym', 'Outdoor Shower', 'TV Cable', 'Refrigerator'].map((feature) => (
                      <label key={feature} className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedFeatures.includes(feature)}
                          onChange={() => handleFeatureToggle(feature)}
                          className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-xs sm:text-sm text-gray-700">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Popular Locations</h2>
            <p className="text-gray-600">Explore properties in the most sought-after areas</p>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading locations...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {(locations.length > 0 ? locations : [
                { name: 'Phnom Penh', count: 0 },
                { name: 'Siem Reap', count: 0 },
                { name: 'Sihanoukville', count: 0 },
                { name: 'Battambang', count: 0 },
                { name: 'Kampot', count: 0 },
                { name: 'Kep', count: 0 }
              ]).map((location) => (
                <Link href={`/buy?city=${encodeURIComponent(location.name)}`} key={location.name} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg h-32 bg-gray-200">
                    <Image
                      src="/images/placeholder-property.svg"
                      alt={location.name}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent flex items-end p-3">
                      <div>
                        <h3 className="text-white font-semibold">{location.name}</h3>
                        <p className="text-white/80 text-xs">{location.count} Properties</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured New Developments */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Featured New Developments</h2>
              <p className="text-gray-600">Premium projects launching soon</p>
            </div>
            <Link href="/new-development" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading projects...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((dev) => (
                <div key={dev.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-64">
                    <Image
                      src={dev.primary_image || dev.image_url || '/images/placeholder-property.svg'}
                      alt={dev.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">NEW LAUNCH</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{dev.name}</h3>
                    <p className="text-gray-600 mb-4"><i className="fas fa-map-marker-alt mr-2"></i>{dev.location}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-blue-600">From ${dev.price_from}</span>
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Pre-Launch</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600">
                      <span><i className="fas fa-building mr-1"></i>{dev.units} Units</span>
                      <span><i className="fas fa-calendar mr-1"></i>{dev.completion}</span>
                      <span><i className="fas fa-check-circle mr-1 text-green-500"></i>Premium</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Serviced Apartments */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Featured Serviced Apartments</h2>
              <p className="text-gray-600">Fully furnished with premium amenities</p>
            </div>
            <Link href="/rent?property_type=Apartment" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading apartments...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {servicedApartments.map((apt) => (
                <Link href={`/property/${apt.id}`} key={apt.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-48 bg-gray-200">
                    <Image
                      src={apt.primary_image || '/images/placeholder-property.svg'}
                      alt={apt.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{apt.title}</h3>
                    <p className="text-gray-600 text-sm mb-3"><i className="fas fa-map-marker-alt mr-1"></i>{apt.location}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-blue-600">${apt.formatted_price}/mo</span>
                      <div className="text-xs text-gray-600">
                        <span><i className="fas fa-bed mr-1"></i>{apt.bedrooms}</span>
                        <span className="ml-2"><i className="fas fa-bath mr-1"></i>{apt.bathrooms}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
              {servicedApartments.length === 0 && (
                <div className="col-span-4 text-center py-8 text-gray-500">
                  No serviced apartments available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Featured Boreys */}
      <section className="py-16 px-4 bg-linear-to-r from-purple-50 to-blue-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Featured Boreys</h2>
              <p className="text-gray-600">Exclusive gated communities</p>
            </div>
            <Link href="/boreys" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading boreys...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {boreys.map((borey, idx) => (
                <Link href={`/property/${borey.id}`} key={borey.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-gray-200">
                      <Image
                        src={borey.primary_image || '/images/placeholder-property.svg'}
                        alt={borey.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1">
                      <span className={`${idx === 0 ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'} text-xs font-semibold px-2.5 py-0.5 rounded`}>
                        {borey.is_featured ? 'FEATURED' : 'NEW'}
                      </span>
                      <h3 className="text-xl font-bold mt-3 mb-2">{borey.title}</h3>
                      <p className="text-gray-600 mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{borey.location}</p>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{borey.description}</p>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <span className="text-gray-600 text-sm">Price</span>
                          <p className="text-xl font-bold text-blue-600">${borey.formatted_price}</p>
                        </div>
                        <div>
                          <span className="text-gray-600 text-sm">Bedrooms</span>
                          <p className="text-xl font-bold">{borey.bedrooms}</p>
                        </div>
                      </div>
                      <span className={`w-full block text-center ${idx === 0 ? 'bg-purple-600' : 'bg-green-600'} text-white py-2 rounded transition duration-300`}>
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
              {boreys.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-500">
                  No borey properties available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Latest Properties for Sale */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Latest Properties for Sale</h2>
              <p className="text-gray-600">Recently added to our collection</p>
            </div>
            <Link href="/buy" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading properties...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {saleProperties.map((prop) => (
                <div key={prop.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-48 bg-gray-200">
                    <Image
                      src={prop.primary_image || '/images/placeholder-property.svg'}
                      alt={prop.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">NEW</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{prop.title}</h3>
                    <p className="text-gray-600 text-sm mb-3"><i className="fas fa-map-marker-alt mr-1"></i>{prop.location}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-blue-600">${prop.price}</span>
                      <div className="text-xs text-gray-600">
                        <span><i className="fas fa-bed mr-1"></i>{prop.bedrooms}</span>
                        <span className="ml-2"><i className="fas fa-bath mr-1"></i>{prop.bathrooms}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Properties for Rent */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Latest Properties for Rent</h2>
              <p className="text-gray-600">Move-in ready rental properties</p>
            </div>
            <Link href="/rent" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading properties...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {rentProperties.map((rental) => (
                <div key={rental.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-56 bg-gray-200">
                    <Image
                      src={rental.primary_image || '/images/placeholder-property.svg'}
                      alt={rental.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">Available Now</span>
                    <h3 className="text-xl font-bold mt-2 mb-2">{rental.title}</h3>
                    <p className="text-gray-600 mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{rental.location}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-2xl font-bold text-green-600">${rental.price}/mo</span>
                      <div className="text-sm text-gray-600">
                        <span><i className="fas fa-bed mr-1"></i>{rental.bedrooms === 0 ? 'Studio' : rental.bedrooms}</span>
                        <span className="ml-3"><i className="fas fa-bath mr-1"></i>{rental.bathrooms}</span>
                        <span className="ml-3"><i className="fas fa-ruler-combined mr-1"></i>{rental.area}</span>
                      </div>
                    </div>
                    {rental.features && Array.isArray(rental.features) && rental.features.length > 0 && (
                      <div className="flex justify-between text-xs text-gray-600">
                        {rental.features.slice(0, 3).map((feature, fIdx) => (
                          <span key={fIdx}><i className="fas fa-check-circle text-green-500 mr-1"></i>{feature}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Properties Under Market Value */}
      <section className="py-16 px-4 bg-linear-to-r from-red-50 to-orange-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Properties Under Market Value</h2>
              <p className="text-gray-600">Great deals below market price</p>
            </div>
            <Link href="/buy?is_featured=1" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading deals...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {underMarketValue.map((deal) => (
                <Link href={`/property/${deal.id}`} key={deal.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-56 bg-gray-200">
                    <Image
                      src={deal.primary_image || '/images/placeholder-property.svg'}
                      alt={deal.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">DEAL</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{deal.title}</h3>
                    <p className="text-gray-600 mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{deal.location}</p>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-red-600">${deal.formatted_price}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mb-4">
                      <span><i className="fas fa-bed mr-1"></i>{deal.bedrooms} Beds</span>
                      <span><i className="fas fa-bath mr-1"></i>{deal.bathrooms} Baths</span>
                      <span><i className="fas fa-ruler-combined mr-1"></i>{deal.area} {deal.area_unit}</span>
                    </div>
                    <span className="w-full block text-center bg-red-600 text-white py-2 rounded hover:bg-red-700 transition duration-300">
                      View Deal
                    </span>
                  </div>
                </Link>
              ))}
              {underMarketValue.length === 0 && (
                <div className="col-span-3 text-center py-8 text-gray-500">
                  No special deals available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Serviced Apartments for Rent */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Serviced Apartments for Rent</h2>
              <p className="text-gray-600">All-inclusive luxury living</p>
            </div>
            <Link href="/rent?property_type=Apartment" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading apartments...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {servicedApartments.slice(0, 2).map((apt, idx) => (
                <Link href={`/property/${apt.id}`} key={apt.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative w-full md:w-1/3 h-48 md:h-auto bg-gray-200">
                      <Image
                        src={apt.primary_image || '/images/placeholder-property.svg'}
                        alt={apt.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1">
                      <div className="flex items-center mb-3">
                        <span className={`${idx === 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-800'} text-xs font-semibold px-2.5 py-0.5 rounded`}>
                          {apt.is_featured ? 'FEATURED' : 'APARTMENT'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{apt.title}</h3>
                      <p className="text-gray-600 mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{apt.location}</p>
                      <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-4">
                        <span><i className="fas fa-bed mr-1"></i>{apt.bedrooms} BR</span>
                        <span><i className="fas fa-bath mr-1"></i>{apt.bathrooms} Bath</span>
                        <span><i className="fas fa-ruler-combined mr-1"></i>{apt.area} {apt.area_unit}</span>
                      </div>
                      {apt.features && Array.isArray(apt.features) && apt.features.length > 0 && (
                        <div className="text-sm text-green-600 mb-4">
                          {apt.features.slice(0, 3).map((feature, fIdx) => (
                            <span key={fIdx}>
                              <i className="fas fa-check mr-2"></i>{feature}
                              {fIdx < Math.min(apt.features!.length, 3) - 1 && <i className="ml-3"></i>}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-blue-600">${apt.formatted_price}/mo</span>
                        <span className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300">
                          View Details
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
              {servicedApartments.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-500">
                  No serviced apartments available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Luxury Villas */}
      <section className="py-16 px-4 bg-linear-to-r from-green-50 to-teal-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Luxury Villas</h2>
              <p className="text-gray-600">Premium villas for sale and rent</p>
            </div>
            <Link href="/buy?property_type=Villa" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading villas...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {luxuryVillas.map((villa) => (
                <Link href={`/property/${villa.id}`} key={villa.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-64 bg-gray-200">
                    <Image
                      src={villa.primary_image || '/images/placeholder-property.svg'}
                      alt={villa.title}
                      fill
                      className="object-cover"
                    />
                    <span className={`absolute top-4 left-4 ${villa.listing_type === 'For Sale' ? 'bg-blue-600' : 'bg-green-600'} text-white px-3 py-1 rounded text-xs font-bold`}>
                      {villa.listing_type === 'For Sale' ? 'FOR SALE' : 'FOR RENT'}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{villa.title}</h3>
                    <p className="text-gray-600 mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{villa.location}</p>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-blue-600">
                        ${villa.formatted_price}{villa.listing_type === 'For Rent' ? '/mo' : ''}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-4">
                      <span><i className="fas fa-bed mr-1"></i>{villa.bedrooms} Beds</span>
                      <span><i className="fas fa-bath mr-1"></i>{villa.bathrooms} Baths</span>
                      <span><i className="fas fa-ruler-combined mr-1"></i>{villa.area} {villa.area_unit}</span>
                    </div>
                    {villa.features && Array.isArray(villa.features) && villa.features.length > 0 && (
                      <div className="text-xs text-gray-600">
                        {villa.features.slice(0, 3).map((feature, fIdx) => (
                          <span key={fIdx} className="bg-gray-100 px-2 py-1 rounded mr-2">{feature}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
              {luxuryVillas.length === 0 && (
                <div className="col-span-3 text-center py-8 text-gray-500">
                  No luxury villas available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* News & Guides */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">News & Guides</h2>
              <p className="text-gray-600">Latest insights and helpful resources</p>
            </div>
            <Link href="/news" className="text-blue-600 hover:underline hidden md:block">View All →</Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading articles...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {newsArticles.map((news) => (
                <div key={news.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative h-48">
                    <Image
                      src={news.primary_image || news.image_url || '/images/placeholder-property.svg'}
                      alt={news.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className={`${news.category === 'Market Update' ? 'bg-blue-100 text-blue-800' :
                      news.category === 'Investment' ? 'bg-purple-100 text-purple-800' :
                        news.category === 'Development' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'} text-xs font-semibold px-2.5 py-0.5 rounded`}>
                      {news.category}
                    </span>
                    <h3 className="text-xl font-bold mt-3 mb-2">{news.title}</h3>
                    <p className="text-gray-600 mb-4">{news.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {new Date(news.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <Link href={`/news/${news.id}`} className="text-blue-600 hover:underline">Read More →</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

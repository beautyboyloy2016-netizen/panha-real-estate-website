'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import PropertyCard from '@/components/PropertyCard'
import CondoPropertyCard from '@/components/CondoPropertyCard'
import QuickSearchBar from '@/components/QuickSearchBar'
import Link from 'next/link'
import { getProperties, transformProperty, type Property, type PropertyFilters } from '@/lib/api'

function RentPageContent() {
  const searchParams = useSearchParams()
  
  // API data state
  const [properties, setProperties] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [initialized, setInitialized] = useState(false)

  // UI state
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('created_at')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [filterTrigger, setFilterTrigger] = useState(0)

  // Filter states
  const [propertyType, setPropertyType] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState(3000000)
  const [minPrice, setMinPrice] = useState(0)
  const [bedrooms, setBedrooms] = useState('')
  const [bathrooms, setBathrooms] = useState('')
  const [district, setDistrict] = useState('')
  const [minArea, setMinArea] = useState('')
  const [maxArea, setMaxArea] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // Initialize filters from URL parameters
  useEffect(() => {
    const search = searchParams.get('search')
    const propType = searchParams.get('property_type')
    const minPriceParam = searchParams.get('min_price')
    const maxPriceParam = searchParams.get('max_price')
    const minBedroomsParam = searchParams.get('min_bedrooms')
    const bathroomsParam = searchParams.get('bathrooms')

    if (search) setSearchQuery(search)
    if (propType) setPropertyType([propType])
    if (minPriceParam) setMinPrice(parseInt(minPriceParam))
    if (maxPriceParam) setPriceRange(parseInt(maxPriceParam))
    if (minBedroomsParam) setBedrooms(minBedroomsParam)
    if (bathroomsParam) setBathrooms(bathroomsParam)

    setInitialized(true)
  }, [searchParams])

  // Fetch properties from API
  useEffect(() => {
    if (!initialized) return

    async function fetchProperties() {
      setLoading(true)
      setError(null)
      try {
        const filters: PropertyFilters = {
          listing_type: 'For Rent',
          property_type: propertyType.length > 0 ? propertyType.join(',') : undefined,
          min_price: minPrice || undefined,
          max_price: priceRange,
          min_bedrooms: bedrooms && bedrooms !== '4+' ? parseInt(bedrooms) : bedrooms === '4+' ? 4 : undefined,
          bathrooms: bathrooms && bathrooms !== '4+' ? parseInt(bathrooms) : bathrooms === '4+' ? 4 : undefined,
          district: district || undefined,
          min_area: minArea ? parseInt(minArea) : undefined,
          max_area: maxArea ? parseInt(maxArea) : undefined,
          features: features.length > 0 ? features.join(',') : undefined,
          search: searchQuery || undefined,
          sort_by: sortBy as 'created_at' | 'price' | 'area',
          sort_order: sortOrder,
          page: currentPage,
          per_page: 12
        }

        const data = await getProperties(filters)
        const transformedProperties = data.data.map(transformProperty)
        setProperties(transformedProperties)
        setTotal(data.total)
        setTotalPages(data.last_page)
      } catch (err) {
        console.error('Error fetching properties:', err)
        setError('Failed to load properties. Please ensure the API server is running.')
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [initialized, currentPage, sortBy, sortOrder, propertyType, priceRange, minPrice, bedrooms, bathrooms, district, minArea, maxArea, features, searchQuery, filterTrigger])

  // Event handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePropertyTypeChange = (type: string) => {
    setPropertyType(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
    setCurrentPage(1)
  }

  const handleFeatureChange = (feature: string) => {
    setFeatures(prev =>
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    )
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setPropertyType([])
    setPriceRange(3000000)
    setBedrooms('')
    setBathrooms('')
    setDistrict('')
    setMinArea('')
    setMaxArea('')
    setFeatures([])
    setCurrentPage(1)
  }

  // Loading state
  if (loading && properties.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading properties...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Properties for Rent</h1>
            <p className="text-xl">Discover your dream home from {total} premium listings</p>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick search bar — inline + docked on scroll */}
        <QuickSearchBar defaultTab="rent" />

        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Properties for Rent</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                <button
                  onClick={handleResetFilters}
                  className="text-blue-600 text-sm hover:underline">
                  Reset All
                </button>
              </div>

              {/* Property Type */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Property Type</h3>
                <div className="space-y-2">
                  {['House', 'Villa', 'Apartment', 'Condo', 'Townhouse', 'Penthouse'].map((type) => (
                    <label key={type} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <input
                        type="checkbox"
                        checked={propertyType.includes(type)}
                        onChange={() => handlePropertyTypeChange(type)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="3000000"
                    step="50000"
                    value={priceRange}
                    onChange={(e) => {
                      setPriceRange(parseInt(e.target.value))
                      setCurrentPage(1)
                    }}
                    className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span className="font-semibold text-blue-600">${priceRange.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Bedrooms */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Bedrooms</h3>
                <div className="grid grid-cols-4 gap-2">
                  {['1', '2', '3', '4+'].map((bed) => (
                    <button
                      key={bed}
                      onClick={() => {
                        setBedrooms(bedrooms === bed ? '' : bed)
                        setCurrentPage(1)
                      }}
                      className={`px-4 py-2 border-2 rounded-lg transition-colors text-sm font-medium ${
                        bedrooms === bed
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-200 hover:border-blue-500 hover:text-blue-600'
                      }`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bathrooms */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Bathrooms</h3>
                <div className="grid grid-cols-4 gap-2">
                  {['1', '2', '3', '4+'].map((bath) => (
                    <button
                      key={bath}
                      onClick={() => {
                        setBathrooms(bathrooms === bath ? '' : bath)
                        setCurrentPage(1)
                      }}
                      className={`px-4 py-2 border-2 rounded-lg transition-colors text-sm font-medium ${
                        bathrooms === bath
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-200 hover:border-blue-500 hover:text-blue-600'
                      }`}
                    >
                      {bath}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">District</h3>
                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="">All Districts</option>
                  <option value="Chamkarmon">Chamkarmon</option>
                  <option value="Toul Kork">Toul Kork</option>
                  <option value="Daun Penh">Daun Penh</option>
                  <option value="Sen Sok">Sen Sok</option>
                  <option value="Russey Keo">Russey Keo</option>
                  <option value="Mean Chey">Mean Chey</option>
                  <option value="Chbar Ampov">Chbar Ampov</option>
                </select>
              </div>

              {/* Area Size */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Area Size (sqm)</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minArea}
                    onChange={(e) => {
                      setMinArea(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxArea}
                    onChange={(e) => {
                      setMaxArea(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
                <div className="space-y-2">
                  {['Swimming Pool', 'Garden', 'Parking', 'Security', 'Gym'].map((feature) => (
                    <label key={feature} className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <input
                        type="checkbox"
                        checked={features.includes(feature)}
                        onChange={() => handleFeatureChange(feature)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-gray-700">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button
                onClick={() => {
                  setCurrentPage(1)
                  setFilterTrigger(prev => prev + 1)
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg"
              >
                <i className="fas fa-search mr-2"></i>Apply Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden px-4 py-2 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
                  >
                    <i className="fas fa-filter mr-2"></i>Filters
                  </button>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">{total}</span> properties found
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <select
                    value={`${sortBy}_${sortOrder}`}
                    onChange={(e) => {
                      const value = e.target.value
                      const lastUnderscoreIndex = value.lastIndexOf('_')
                      const field = value.substring(0, lastUnderscoreIndex)
                      const order = value.substring(lastUnderscoreIndex + 1)
                      setSortBy(field)
                      setSortOrder(order as 'asc' | 'desc')
                      setCurrentPage(1)
                    }}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  >
                    <option value="created_at_desc">Sort by: Newest</option>
                    <option value="created_at_asc">Sort by: Oldest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="area_desc">Area: Largest First</option>
                    <option value="area_asc">Area: Smallest First</option>
                  </select>

                  {/* View Toggle */}
                  <div className="flex border-2 border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`px-4 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors`}
                    >
                      <i className="fas fa-th"></i>
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`px-4 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors`}
                    >
                      <i className="fas fa-list"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Properties Display */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-20">
                <i className="fas fa-home text-6xl text-gray-300 mb-4"></i>
                <p className="text-gray-600 text-lg">No properties found matching your criteria</p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <CondoPropertyCard key={property.id} {...property} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {properties.map((property) => (
                  <PropertyCard key={property.id} {...property} viewMode="list" />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 border-2 border-gray-200 rounded-lg transition-colors ${
                      currentPage === 1
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:border-blue-500 hover:text-blue-600'
                    }`}
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        page === currentPage
                          ? 'bg-blue-600 text-white'
                          : 'border-2 border-gray-200 hover:border-blue-500 hover:text-blue-600'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 border-2 border-gray-200 rounded-lg transition-colors ${
                      currentPage === totalPages
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:border-blue-500 hover:text-blue-600'
                    }`}
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </nav>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default function RentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    }>
      <RentPageContent />
    </Suspense>
  )
}

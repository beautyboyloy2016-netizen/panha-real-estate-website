'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createProperty, type CreatePropertyPayload } from '@/lib/api'

const PROPERTY_TYPES = ['House', 'Apartment', 'Condo', 'Villa', 'Townhouse', 'Land', 'Commercial'] as const
const LISTING_TYPES = ['For Sale', 'For Rent'] as const
const CITIES = ['Phnom Penh', 'Siem Reap', 'Sihanoukville', 'Battambang', 'Kampot', 'Kep', 'Kandal']
const DISTRICTS: Record<string, string[]> = {
  'Phnom Penh': ['BKK1', 'BKK2', 'BKK3', 'Chamkarmon', 'Toul Kork', 'Sen Sok', 'Chroy Changvar', 'Russey Keo', 'Meanchey', 'Dangkao', 'Por Sen Chey'],
  'Siem Reap': ['Svay Dangkum', 'Sla Kram', 'Krong Siem Reap'],
  'Sihanoukville': ['Sangkat Pir', 'Mittapheap', 'Prey Nob'],
  'Battambang': ['Svay Pao', 'Ratanak', 'Chamkar Samrong'],
  'Kampot': ['Kampong Bay', 'Kampong Kandal'],
  'Kep': ['Kep', 'Prey Thom'],
  'Kandal': ['Ta Khmau', 'Takhmao'],
}
const FEATURES = ['Swimming Pool', 'Garden', 'Parking', 'Security', 'Gym', 'Elevator', 'Balcony', 'Air Conditioning', 'Furnished', 'Pet Friendly']

export default function AddPropertyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [authToken, setAuthToken] = useState<string | null>(null)

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      setAuthToken(token)
      setIsAuthenticated(true)
    } else {
      setIsAuthenticated(false)
    }
  }, [])

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    listing_type: '' as '' | 'For Sale' | 'For Rent',
    property_type: '' as '' | typeof PROPERTY_TYPES[number],
    price: '',
    location: '',
    city: '',
    district: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    area_unit: 'sqm',
    latitude: '',
    longitude: '',
    features: [] as string[],
    is_featured: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData(prev => ({ ...prev, [name]: checked }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }))
  }

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      city: e.target.value,
      district: '' // Reset district when city changes
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Check authentication
      if (!authToken) {
        throw new Error('Please login to create a property listing')
      }

      // Validate required fields
      if (!formData.title || !formData.description || !formData.listing_type || 
          !formData.property_type || !formData.price || !formData.location ||
          !formData.city || !formData.bedrooms || !formData.bathrooms || !formData.area) {
        throw new Error('Please fill in all required fields')
      }

      const payload: CreatePropertyPayload = {
        title: formData.title,
        description: formData.description,
        listing_type: formData.listing_type as 'For Sale' | 'For Rent',
        property_type: formData.property_type as CreatePropertyPayload['property_type'],
        price: parseFloat(formData.price),
        location: formData.location,
        city: formData.city,
        district: formData.district || undefined,
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        area: parseFloat(formData.area),
        area_unit: formData.area_unit || 'sqm',
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,
        features: formData.features.length > 0 ? formData.features : undefined,
        is_featured: formData.is_featured,
      }

      const result = await createProperty(payload, authToken)
      setSuccess(true)
      
      // Clear draft after successful submission
      localStorage.removeItem('property_draft')
      
      // Redirect to property page after 2 seconds
      setTimeout(() => {
        router.push(`/property/${result.property.id}`)
      }, 2000)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create property')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDraft = () => {
    // Save to localStorage for later
    localStorage.setItem('property_draft', JSON.stringify(formData))
    alert('Draft saved successfully!')
  }

  // Load draft on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const draft = localStorage.getItem('property_draft')
      if (draft) {
        try {
          const parsed = JSON.parse(draft)
          setFormData(prev => ({ ...prev, ...parsed }))
        } catch (e) {
          console.error('Failed to load draft:', e)
        }
      }
    }
  }, [])

  const availableDistricts = formData.city ? DISTRICTS[formData.city] || [] : []

  // Loading state while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Not authenticated - show login required screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-lock text-blue-600 text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Login Required</h2>
          <p className="text-gray-600 mb-6">You need to be logged in to list a property on our platform.</p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              <i className="fas fa-sign-in-alt mr-2"></i>
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              <i className="fas fa-user-plus mr-2"></i>
              Register
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-check text-green-600 text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Listed Successfully!</h2>
          <p className="text-gray-600">Redirecting to your property page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">List Your Property</h1>
            <p className="text-gray-600 mt-2">Fill in the details to list your property on our platform</p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <i className="fas fa-exclamation-circle mr-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-home mr-2 text-blue-600"></i>
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Property Title *
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="e.g., Modern Villa in BKK1 with Pool"
                  />
                </div>

                <div>
                  <label htmlFor="listing_type" className="block text-sm font-medium text-gray-700 mb-2">
                    Listing Type *
                  </label>
                  <select
                    id="listing_type"
                    name="listing_type"
                    required
                    value={formData.listing_type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select Listing Type</option>
                    {LISTING_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="property_type" className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type *
                  </label>
                  <select
                    id="property_type"
                    name="property_type"
                    required
                    value={formData.property_type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select Property Type</option>
                    {PROPERTY_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                    Price (USD) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      id="price"
                      name="price"
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="500000"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer mt-8">
                    <input
                      type="checkbox"
                      name="is_featured"
                      checked={formData.is_featured}
                      onChange={handleChange}
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      <i className="fas fa-star text-yellow-500 mr-1"></i>
                      Mark as Featured Property
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-map-marker-alt mr-2 text-blue-600"></i>
                Location Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Address *
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="e.g., Street 123, Sangkat BKK1, Khan Chamkarmon"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <select
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleCityChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select City</option>
                    {CITIES.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
                    District
                  </label>
                  <select
                    id="district"
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    disabled={!formData.city}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">Select District</option>
                    {availableDistricts.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-2">
                    Latitude (Optional)
                  </label>
                  <input
                    id="latitude"
                    name="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="e.g., 11.5564"
                  />
                </div>

                <div>
                  <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-2">
                    Longitude (Optional)
                  </label>
                  <input
                    id="longitude"
                    name="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="e.g., 104.9282"
                  />
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-info-circle mr-2 text-blue-600"></i>
                Property Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrooms *
                  </label>
                  <div className="relative">
                    <i className="fas fa-bed absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id="bedrooms"
                      name="bedrooms"
                      type="number"
                      required
                      min="0"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="3"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700 mb-2">
                    Bathrooms *
                  </label>
                  <div className="relative">
                    <i className="fas fa-bath absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id="bathrooms"
                      name="bathrooms"
                      type="number"
                      required
                      min="0"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="2"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
                    Area *
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <i className="fas fa-ruler-combined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                      <input
                        id="area"
                        name="area"
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.area}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="250"
                      />
                    </div>
                    <select
                      name="area_unit"
                      value={formData.area_unit}
                      onChange={handleChange}
                      className="px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="sqm">sqm</option>
                      <option value="sqft">sqft</option>
                      <option value="ha">ha</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-star mr-2 text-blue-600"></i>
                Features & Amenities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {FEATURES.map(feature => (
                  <label
                    key={feature}
                    className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.features.includes(feature)
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.features.includes(feature)}
                      onChange={() => handleFeatureToggle(feature)}
                      className="sr-only"
                    />
                    <i className={`fas ${
                      feature === 'Swimming Pool' ? 'fa-swimming-pool' :
                      feature === 'Garden' ? 'fa-leaf' :
                      feature === 'Parking' ? 'fa-car' :
                      feature === 'Security' ? 'fa-shield-alt' :
                      feature === 'Gym' ? 'fa-dumbbell' :
                      feature === 'Elevator' ? 'fa-elevator' :
                      feature === 'Balcony' ? 'fa-door-open' :
                      feature === 'Air Conditioning' ? 'fa-snowflake' :
                      feature === 'Furnished' ? 'fa-couch' :
                      'fa-paw'
                    } text-sm`}></i>
                    <span className="text-sm font-medium">{feature}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-align-left mr-2 text-blue-600"></i>
                Description
              </h2>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Property Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={6}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Describe your property in detail. Include information about the neighborhood, nearby amenities, unique features, and any recent renovations..."
                />
                <p className="mt-2 text-sm text-gray-500">
                  {formData.description.length} characters
                </p>
              </div>
            </div>

            {/* Property Images - Placeholder for now */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                <i className="fas fa-images mr-2 text-blue-600"></i>
                Property Images
              </h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-600 transition cursor-pointer bg-gray-50">
                <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-3"></i>
                <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG up to 10MB (Coming soon)</p>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Publishing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check mr-2"></i>
                    Publish Property
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                disabled={loading}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fas fa-save mr-2"></i>
                Save as Draft
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

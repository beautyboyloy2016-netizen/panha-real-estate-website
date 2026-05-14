'use client'

import { useState, useEffect } from 'react'

export const dynamic = 'force-dynamic'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProperty, getProperties, transformProperty, type Property } from '@/lib/api'
import PropertyCard from '@/components/PropertyCard'

export default function PropertyDetailPage() {
  const params = useParams()
  const propertyId = params.id as string

  const [property, setProperty] = useState<Property | null>(null)
  const [relatedProperties, setRelatedProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showContactForm, setShowContactForm] = useState(false)
  const [showLightbox, setShowLightbox] = useState(false)

  // Contact form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [formSubmitting, setFormSubmitting] = useState(false)

  useEffect(() => {
    async function fetchProperty() {
      setLoading(true)
      setError(null)
      try {
        const data = await getProperty(parseInt(propertyId))
        setProperty(data.property)

        // Fetch related properties (same city and listing type)
        if (data.property) {
          const relatedData = await getProperties({
            listing_type: data.property.listing_type,
            city: data.property.city,
            per_page: 5,
            sort_by: 'created_at',
            sort_order: 'desc'
          })
          // Filter out current property and transform
          const filtered = relatedData.data
            .filter(p => p.id !== data.property.id)
            .slice(0, 4)
            .map(transformProperty)
          setRelatedProperties(filtered)
        }
      } catch (err) {
        console.error('Error fetching property:', err)
        setError('Failed to load property details. Please ensure the API server is running.')
      } finally {
        setLoading(false)
      }
    }

    if (propertyId) {
      fetchProperty()
    }
  }, [propertyId])

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!showLightbox) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLightbox(false)
      } else if (e.key === 'ArrowLeft') {
        setCurrentImageIndex((prev) => {
          const totalImages = property?.gallery_images?.length || 1
          return (prev - 1 + totalImages) % totalImages
        })
      } else if (e.key === 'ArrowRight') {
        setCurrentImageIndex((prev) => {
          const totalImages = property?.gallery_images?.length || 1
          return (prev + 1) % totalImages
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [showLightbox, property?.gallery_images?.length])

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitting(true)

    try {
      // Log to console for now (can integrate with API later)
      console.log('Inquiry submitted:', { property_id: propertyId, name, email, phone, message })
      alert('Thank you! Your inquiry has been submitted.')
      setShowContactForm(false)
      setName('')
      setEmail('')
      setPhone('')
      setMessage('')
    } catch (err) {
      console.error('Error submitting inquiry:', err)
      alert('Failed to submit inquiry. Please try again.')
    } finally {
      setFormSubmitting(false)
    }
  }

  const nextImage = () => {
    if (property?.gallery_images && property.gallery_images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % (property.gallery_images?.length || 1))
    }
  }

  const previousImage = () => {
    if (property?.gallery_images && property.gallery_images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + (property.gallery_images?.length || 1)) % (property.gallery_images?.length || 1))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading property details...</p>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-6xl mb-4">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The property you are looking for does not exist.'}</p>
          <Link href="/buy" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
            Browse Properties
          </Link>
        </div>
      </div>
    )
  }

  const DEFAULT_PROPERTY_IMAGE = '/images/placeholder-property.jpg'

  // Merge primary_image with gallery_images, ensuring primary is first
  const images = (() => {
    const galleryImgs = property.gallery_images || []
    const primaryImg = property.primary_image

    // If no images at all, use placeholder
    if (!primaryImg && galleryImgs.length === 0) {
      return [{ id: 0, url: DEFAULT_PROPERTY_IMAGE, thumbnail_url: '' }]
    }

    // Check if primary_image already exists in gallery_images
    const primaryInGallery = galleryImgs.some(img => img.url === primaryImg)

    if (primaryImg && !primaryInGallery) {
      // Add primary_image as first item if not in gallery
      return [{ id: -1, url: primaryImg, thumbnail_url: '' }, ...galleryImgs]
    }

    // Primary is already in gallery or no primary exists
    return galleryImgs.length > 0 ? galleryImgs : [{ id: 0, url: primaryImg || DEFAULT_PROPERTY_IMAGE, thumbnail_url: '' }]
  })()

  const currentImage = images[currentImageIndex]

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Lightbox Gallery Modal */}
      {showLightbox && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col md:flex-row">
          {/* Close Button */}
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-2 right-2 md:top-4 md:left-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition duration-300"
          >
            <i className="fas fa-times text-lg md:text-xl"></i>
          </button>

          {/* Main Image Area */}
          <div className="flex-1 relative flex items-center justify-center p-2 md:p-4">
            {/* Previous Button */}
            {images.length > 1 && (
              <button
                onClick={previousImage}
                className="absolute left-2 md:left-6 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center transition duration-300"
              >
                <i className="fas fa-chevron-left text-lg md:text-2xl"></i>
              </button>
            )}

            {/* Main Image */}
            <div className="relative w-full h-full max-w-5xl max-h-[70vh] md:max-h-[90vh]">
              <Image
                src={currentImage?.url || property.primary_image || DEFAULT_PROPERTY_IMAGE}
                alt={property.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Next Button */}
            {images.length > 1 && (
              <button
                onClick={nextImage}
                className="absolute right-2 md:right-6 z-40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center transition duration-300"
              >
                <i className="fas fa-chevron-right text-lg md:text-2xl"></i>
              </button>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-2 md:bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-semibold">
              {currentImageIndex + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnail Sidebar - Hidden on mobile, shown on desktop */}
          <div className="hidden md:block md:w-80 bg-black/90 backdrop-blur-xl border-l border-white/10 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
                <i className="fas fa-images mr-2"></i>
                Photos ({images.length})
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {images.map((img, index) => (
                  <button
                    key={img.id}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-300 transform hover:scale-105 ${index === currentImageIndex
                        ? 'border-blue-500 ring-2 ring-blue-500/50'
                        : 'border-white/20 hover:border-white/60'
                      }`}
                  >
                    <Image
                      src={img.url}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                    {index === currentImageIndex && (
                      <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                        <i className="fas fa-check-circle text-white text-2xl"></i>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Thumbnail Strip - Bottom */}
          <div className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 overflow-x-auto max-h-28">
            <div className="flex gap-2 p-2">
              {images.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${index === currentImageIndex
                      ? 'border-blue-500 ring-2 ring-blue-500/50'
                      : 'border-white/20'
                    }`}
                >
                  <Image
                    src={img.url}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                  {index === currentImageIndex && (
                    <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                      <i className="fas fa-check-circle text-white text-sm"></i>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-blue-600 transition">
              <i className="fas fa-home mr-1"></i>Home
            </Link>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            <Link href="/buy" className="text-gray-500 hover:text-blue-600 transition">Properties</Link>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            <span className="text-gray-800 font-medium truncate max-w-xs">{property.title}</span>
          </nav>
        </div>
      </div>

      {/* Image Gallery Section */}
      <section className="relative bg-linear-to-b from-gray-900 to-black">
        <div className="relative h-[400px] md:h-[650px] cursor-pointer" onClick={() => setShowLightbox(true)}>
          <Image
            src={currentImage?.url || property.primary_image || DEFAULT_PROPERTY_IMAGE}
            alt={property.title}
            fill
            className="object-cover"
            priority
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/30"></div>

          {/* View All Photos Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowLightbox(true)
            }}
            className="absolute bottom-6 left-6 bg-white/90 hover:bg-white text-gray-800 px-6 py-3 rounded-xl font-semibold shadow-2xl transition duration-300 flex items-center gap-2 backdrop-blur-sm"
          >
            <i className="fas fa-images"></i>
            View All Photos ({images.length})
          </button>

          {/* Image Navigation */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  previousImage()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full transition duration-300 shadow-2xl border border-white/20"
              >
                <i className="fas fa-chevron-left text-2xl"></i>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  nextImage()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full transition duration-300 shadow-2xl border border-white/20"
              >
                <i className="fas fa-chevron-right text-2xl"></i>
              </button>

              {/* Image Counter */}
              <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-semibold border border-white/20">
                <i className="fas fa-images mr-2"></i>
                {currentImageIndex + 1} / {images.length}
              </div>
            </>
          )}

          {/* Listing Type Badge */}
          <div className="absolute top-6 left-6">
            <span className={`${property.listing_type === 'For Sale' ? 'bg-linear-to-r from-blue-600 to-blue-700' : 'bg-linear-to-r from-green-600 to-green-700'} text-white px-6 py-3 rounded-xl text-base font-bold shadow-2xl backdrop-blur-sm border border-white/20`}>
              <i className={`fas ${property.listing_type === 'For Sale' ? 'fa-tag' : 'fa-key'} mr-2`}></i>
              {property.listing_type}
            </span>
          </div>

          {/* Featured Badge */}
          {property.is_featured && (
            <div className="absolute top-20 left-6">
              <span className="bg-linear-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-xl text-base font-bold shadow-2xl backdrop-blur-sm border border-white/20 animate-pulse">
                <i className="fas fa-star mr-2"></i>Featured
              </span>
            </div>
          )}

          {/* Property Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="max-w-8xl mx-auto py-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-2xl">{property.title}</h1>
              <div className="flex items-center text-lg md:text-xl gap-4">
                <div className="flex items-center bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg">
                  <i className="fas fa-map-marker-alt mr-2 text-red-400"></i>
                  {property.location}
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg">
                  <i className="fas fa-city mr-2 text-blue-400"></i>
                  {property.city}
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Property Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Price & Key Features Card */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Price</p>
                    <div className="text-5xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ${property.formatted_price || property.price}
                    </div>
                    {property.listing_type === 'For Rent' && (
                      <p className="text-gray-500 text-sm mt-2 font-medium">per month</p>
                    )}
                  </div>
                  <div className="mt-4 md:mt-0 flex gap-3">
                    <button className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                      <i className="fas fa-heart mr-2"></i>Save
                    </button>
                    <button className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 shadow-md">
                      <i className="fas fa-share-alt mr-2"></i>Share
                    </button>
                  </div>
                </div>

                {/* Key Features Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-5 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <div className="w-14 h-14 mx-auto mb-3 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-bed text-2xl text-white"></i>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mb-1">{property.bedrooms}</p>
                    <p className="text-sm text-gray-600 font-medium">Bedrooms</p>
                  </div>
                  <div className="text-center p-5 bg-linear-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <div className="w-14 h-14 mx-auto mb-3 bg-purple-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-bath text-2xl text-white"></i>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mb-1">{property.bathrooms}</p>
                    <p className="text-sm text-gray-600 font-medium">Bathrooms</p>
                  </div>
                  <div className="text-center p-5 bg-linear-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <div className="w-14 h-14 mx-auto mb-3 bg-green-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-ruler-combined text-2xl text-white"></i>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mb-1">{property.area}</p>
                    <p className="text-sm text-gray-600 font-medium">{property.area_unit}</p>
                  </div>
                  <div className="text-center p-5 bg-linear-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <div className="w-14 h-14 mx-auto mb-3 bg-orange-600 rounded-full flex items-center justify-center">
                      <i className="fas fa-home text-2xl text-white"></i>
                    </div>
                    <p className="text-lg font-bold text-gray-800 mb-1">{property.property_type}</p>
                    <p className="text-sm text-gray-600 font-medium">Type</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                    <i className="fas fa-file-alt text-2xl text-white"></i>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Description</h2>
                </div>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                    {property.description || 'No description available for this property.'}
                  </p>
                </div>
              </div>

              {/* Features & Amenities */}
              {property.features && Array.isArray(property.features) && property.features.length > 0 && (
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-linear-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center mr-4">
                      <i className="fas fa-check-circle text-2xl text-white"></i>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800">Features & Amenities</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center p-4 bg-linear-to-r from-green-50 to-teal-50 rounded-xl border border-green-200 hover:shadow-md transition-all duration-300 transform hover:scale-105">
                        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <i className="fas fa-check text-white"></i>
                        </div>
                        <span className="text-gray-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-linear-to-br from-red-600 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                    <i className="fas fa-map-marked-alt text-2xl text-white"></i>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Location</h2>
                </div>
                <div className="bg-linear-to-br from-gray-100 to-gray-200 h-80 rounded-xl flex items-center justify-center mb-6 border border-gray-300 relative overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5"></div>
                  <div className="text-center z-10">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                      <i className="fas fa-map-marker-alt text-4xl text-white"></i>
                    </div>
                    <p className="text-gray-600 text-lg font-medium">Map integration coming soon</p>
                  </div>
                </div>
                <div className="p-6 bg-linear-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                  <div className="flex items-start">
                    <i className="fas fa-map-marker-alt text-2xl text-red-600 mr-4 mt-1"></i>
                    <div>
                      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Address</p>
                      <p className="text-gray-800 text-lg font-medium">{property.location}, {property.city}</p>
                      {property.district && (
                        <p className="text-gray-600 mt-1">District: {property.district}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-2xl p-8 sticky top-24 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                    <i className="fas fa-envelope text-2xl text-white"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Contact Agent</h2>
                </div>

                {!showContactForm ? (
                  <div className="space-y-4">
                    <button
                      onClick={() => setShowContactForm(true)}
                      className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      <i className="fas fa-envelope mr-2"></i>Send Message
                    </button>
                    <button className="w-full bg-linear-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fas fa-phone mr-2"></i>Call Now
                    </button>
                    <button className="w-full bg-linear-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl font-bold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fas fa-video mr-2"></i>Video Tour
                    </button>
                    <button className="w-full bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-bold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
                      <i className="fas fa-calendar mr-2"></i>Schedule Visit
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitInquiry} className="space-y-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <i className="fas fa-user mr-2 text-blue-600"></i>Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <i className="fas fa-envelope mr-2 text-blue-600"></i>Email *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <i className="fas fa-phone mr-2 text-blue-600"></i>Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-300"
                        placeholder="+855 12 345 678"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <i className="fas fa-comment mr-2 text-blue-600"></i>Message *
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none resize-none transition-colors duration-300"
                        placeholder="I'm interested in this property..."
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={formSubmitting}
                        className="flex-1 bg-linear-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 disabled:from-gray-400 disabled:to-gray-400 shadow-lg"
                      >
                        {formSubmitting ? 'Sending...' : 'Send'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowContactForm(false)}
                        className="px-6 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-300 font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* Property Stats */}
                <div className="mt-8 pt-8 border-t-2 border-gray-200 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-linear-to-r from-blue-50 to-purple-50 rounded-xl">
                    <div className="flex items-center">
                      <i className="fas fa-hashtag text-blue-600 mr-3"></i>
                      <span className="text-gray-600 font-medium">Property ID</span>
                    </div>
                    <span className="font-bold text-gray-800 text-lg">#{property.id}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-linear-to-r from-green-50 to-teal-50 rounded-xl">
                    <div className="flex items-center">
                      <i className="fas fa-eye text-green-600 mr-3"></i>
                      <span className="text-gray-600 font-medium">Views</span>
                    </div>
                    <span className="font-bold text-gray-800 text-lg">{property.views || 0}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-linear-to-r from-orange-50 to-red-50 rounded-xl">
                    <div className="flex items-center">
                      <i className={`fas ${property.is_available ? 'fa-check-circle text-green-600' : 'fa-times-circle text-red-600'} mr-3`}></i>
                      <span className="text-gray-600 font-medium">Status</span>
                    </div>
                    <span className={`font-bold text-lg ${property.is_available ? 'text-green-600' : 'text-red-600'}`}>
                      {property.is_available ? 'Available' : 'Sold/Rented'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-linear-to-r from-purple-50 to-pink-50 rounded-xl">
                    <div className="flex items-center">
                      <i className="fas fa-calendar text-purple-600 mr-3"></i>
                      <span className="text-gray-600 font-medium">Listed</span>
                    </div>
                    <span className="font-bold text-gray-800 text-lg">
                      {new Date(property.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                {/* Share Buttons */}
                <div className="mt-8 pt-8 border-t-2 border-gray-200">
                  <p className="text-sm font-bold text-gray-700 mb-4 flex items-center">
                    <i className="fas fa-share-nodes mr-2 text-blue-600"></i>
                    Share this property:
                  </p>
                  <div className="grid grid-cols-4 gap-3">
                    <button className="bg-linear-to-br from-blue-600 to-blue-700 text-white p-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fab fa-facebook-f text-xl"></i>
                    </button>
                    <button className="bg-linear-to-br from-blue-400 to-blue-500 text-white p-4 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fab fa-twitter text-xl"></i>
                    </button>
                    <button className="bg-linear-to-br from-green-600 to-green-700 text-white p-4 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fab fa-whatsapp text-xl"></i>
                    </button>
                    <button className="bg-linear-to-br from-gray-700 to-gray-800 text-white p-4 rounded-xl hover:from-gray-800 hover:to-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fas fa-link text-xl"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Properties Section */}
      {relatedProperties.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-8xl mx-auto px-16 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                  <i className="fas fa-home mr-3 text-blue-600"></i>
                  Related Properties
                </h2>
                <p className="text-gray-600 text-lg">Similar properties you might be interested in</p>
              </div>
              <Link
                href={`/${property.listing_type === 'For Sale' ? 'buy' : 'rent'}?city=${property.city}`}
                className="hidden md:flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg group"
              >
                View All in {property.city}
                <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProperties.map((relatedProp) => (
                <PropertyCard
                  key={relatedProp.id}
                  {...relatedProp}
                  viewMode="grid"
                />
              ))}
            </div>

            {/* Mobile View All Button */}
            <div className="mt-8 md:hidden">
              <Link
                href={`/${property.listing_type === 'For Sale' ? 'buy' : 'rent'}?city=${property.city}`}
                className="w-full block text-center bg-linear-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg"
              >
                View All Properties in {property.city}
                <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="py-16 bg-linear-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Our team of experts is ready to help you find your perfect property. Get in touch with us today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <i className="fas fa-envelope mr-2"></i>
                Contact Us
              </Link>
              <Link
                href="/buy"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <i className="fas fa-search mr-2"></i>
                Browse All Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

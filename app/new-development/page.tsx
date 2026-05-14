'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import QuickSearchBar from '@/components/QuickSearchBar'
import { getFeaturedProjects, getHighYieldProjects, Project } from '@/lib/api'

export const dynamic = 'force-dynamic'

export default function NewDevelopmentPage() {
  const [featuredDevelopments, setFeaturedDevelopments] = useState<Project[]>([])
  const [highYieldProperties, setHighYieldProperties] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [featured, highYield] = await Promise.all([
          getFeaturedProjects(),
          getHighYieldProjects()
        ])
        setFeaturedDevelopments(featured)
        setHighYieldProperties(highYield)
      } catch (err) {
        console.error('Error loading projects:', err)
        setError('Failed to load projects. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const featuredDevelopers = [
    {
      id: 1,
      name: 'Global Titan Stone',
      projects: 15,
      logo: '/images/developers/global-titan.jpg',
      description: 'Leading real estate developer in Cambodia'
    },
    {
      id: 2,
      name: 'Century Properties',
      projects: 12,
      logo: '/images/developers/century.jpg',
      description: 'Award-winning developer since 2005'
    },
    {
      id: 3,
      name: 'Borey Peng Huoth',
      projects: 20,
      logo: '/images/developers/peng-huoth.jpg',
      description: 'Trusted name in residential development'
    },
    {
      id: 4,
      name: 'Oxley Cambodia',
      projects: 8,
      logo: '/images/developers/oxley.jpg',
      description: 'International quality standards'
    },
  ]

  const popularLocations = [
    {
      id: 1,
      name: 'BKK1',
      properties: 45,
      image: '/images/locations/bkk1.jpg',
      priceRange: '$150K - $500K'
    },
    {
      id: 2,
      name: 'Chamkarmon',
      properties: 38,
      image: '/images/locations/chamkarmon.jpg',
      priceRange: '$120K - $400K'
    },
    {
      id: 3,
      name: 'Toul Kork',
      properties: 32,
      image: '/images/locations/toul-kork.jpg',
      priceRange: '$100K - $350K'
    },
    {
      id: 4,
      name: 'Daun Penh',
      properties: 28,
      image: '/images/locations/daun-penh.jpg',
      priceRange: '$180K - $600K'
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full flex items-center justify-center text-white px-4">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">New Developments</h1>
            <p className="text-xl md:text-2xl mb-8">Discover the latest premium projects and investment opportunities</p>
            <div className="flex gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Explore Projects
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Contact Agent
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 px-4 py-12">
        {/* Quick search bar — inline + docked on scroll */}
        <div className="px-16">
          <QuickSearchBar defaultTab="buy" />
        </div>

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600 px-16">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">New Developments</span>
        </div>

        {/* Section 1: Featured New Developments */}
        <section className="mb-16 px-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured New Developments</h2>
              <p className="text-gray-600">Premium projects with exclusive investment opportunities</p>
            </div>
            <Link href="/buy" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2">
              View All <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDevelopments.map((dev) => (
              <div key={dev.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative h-64">
                  <Image
                    src={dev.image_url || '/images/placeholder-property.jpg'}
                    alt={dev.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    NEW LAUNCH
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{dev.name}</h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-gray-600 flex items-center gap-2">
                      <i className="fas fa-map-marker-alt text-blue-600"></i> {dev.location}
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <i className="fas fa-building text-blue-600"></i> {dev.developer}
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <i className="fas fa-home text-blue-600"></i> {dev.units} Units
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      <i className="fas fa-calendar text-blue-600"></i> Completion: {dev.completion}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-500">Starting From</p>
                      <p className="text-2xl font-bold text-blue-600">${dev.price_from}</p>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: High Rental Yield */}
        <section className="mb-16 px-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">High Rental Yield</h2>
              <p className="text-gray-600">Properties with exceptional investment returns</p>
            </div>
            <Link href="/buy" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2">
              View All <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highYieldProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <Image
                    src={property.image_url || '/images/placeholder-property.jpg'}
                    alt={property.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {property.rental_yield && (
                    <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-2 rounded-lg text-lg font-bold shadow-lg">
                      {property.rental_yield}%
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.name}</h3>
                  <p className="text-gray-600 flex items-center gap-2 mb-4">
                    <i className="fas fa-map-marker-alt text-blue-600"></i> {property.location}
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">From</p>
                      <p className="text-xl font-bold text-gray-900">${property.price_from}</p>
                    </div>
                    <button className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium">
                      Invest Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Featured Developers */}
        <section className="mb-16 px-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Developers</h2>
              <p className="text-gray-600">Trusted partners delivering quality projects</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDevelopers.map((developer) => (
              <div key={developer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={developer.logo}
                    alt={developer.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{developer.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{developer.description}</p>
                <div className="flex items-center justify-center gap-2 text-blue-600 mb-4">
                  <i className="fas fa-building"></i>
                  <span className="font-semibold">{developer.projects} Projects</span>
                </div>
                <button className="w-full border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                  View Projects
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Popular Locations */}
        <section className="mb-16 px-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Locations</h2>
              <p className="text-gray-600">Explore prime areas for new developments</p>
            </div>
            <Link href="/buy" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2">
              View All <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularLocations.map((location) => (
              <div key={location.id} className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer h-64">
                <Image
                  src={location.image}
                  alt={location.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{location.name}</h3>
                  <p className="text-sm mb-1 flex items-center gap-2">
                    <i className="fas fa-home"></i> {location.properties} Properties
                  </p>
                  <p className="text-sm font-semibold text-yellow-400">{location.priceRange}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white px-16">
          <h2 className="text-4xl font-bold mb-4">Ready to Invest?</h2>
          <p className="text-xl mb-8">Connect with our expert agents to find your perfect property</p>
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              <i className="fas fa-phone mr-2"></i>Call Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              <i className="fas fa-calendar mr-2"></i>Schedule Visit
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

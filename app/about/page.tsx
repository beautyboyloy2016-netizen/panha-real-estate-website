import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'About Us - RealEstate Pro',
  description: 'Learn more about RealEstate Pro and our mission to help you find your dream property in Cambodia',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl">Your Trusted Real Estate Partner in Cambodia</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">About Us</span>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            RealEstate Pro is Cambodia's leading property marketplace, connecting buyers, sellers, and renters 
            with their perfect properties. Since our establishment, we've been committed to making property 
            transactions simple, transparent, and secure.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            We specialize in residential and commercial properties across Phnom Penh and major cities in Cambodia. 
            Our platform features thousands of verified listings, from luxury villas and modern condos to 
            commercial spaces and land plots.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <i className="fas fa-bullseye text-4xl text-blue-600 mr-4"></i>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To revolutionize the real estate industry in Cambodia by providing an innovative, user-friendly 
              platform that empowers buyers, sellers, and renters to make informed decisions with confidence.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <i className="fas fa-eye text-4xl text-purple-600 mr-4"></i>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To become the most trusted and comprehensive real estate platform in Southeast Asia, setting 
              new standards for transparency, efficiency, and customer satisfaction in property transactions.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check-circle text-3xl text-blue-600"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Verified Listings</h4>
              <p className="text-gray-700">All properties are verified to ensure authenticity and accuracy</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-3xl text-green-600"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Expert Agents</h4>
              <p className="text-gray-700">Professional agents ready to assist you every step of the way</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-shield-alt text-3xl text-purple-600"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Secure Process</h4>
              <p className="text-gray-700">Safe and transparent transactions with legal support</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">5000+</div>
            <div className="text-sm">Properties Listed</div>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">3000+</div>
            <div className="text-sm">Happy Clients</div>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">200+</div>
            <div className="text-sm">Expert Agents</div>
          </div>
          <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-lg p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">10+</div>
            <div className="text-sm">Years Experience</div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Dream Property?</h2>
          <p className="text-xl mb-6">Browse thousands of verified listings or contact our expert agents</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/buy" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Properties
            </Link>
            <Link href="/contact" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

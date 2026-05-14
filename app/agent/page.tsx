import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Our Agents - RealEstate Pro',
  description: 'Meet our team of professional real estate agents ready to help you find your perfect property',
}

export default function AgentPage() {
  const agents = [
    {
      id: '1',
      name: 'Sophea Chen',
      title: 'Senior Property Consultant',
      specialization: 'Luxury Villas & Condos',
      phone: '+855 12 345 678',
      email: 'sophea@realestatepro.com',
      properties: 45,
      experience: '8 years',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400'
    },
    {
      id: '2',
      name: 'David Kim',
      title: 'Property Investment Advisor',
      specialization: 'Commercial & Investment',
      phone: '+855 12 345 679',
      email: 'david@realestatepro.com',
      properties: 38,
      experience: '6 years',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
    },
    {
      id: '3',
      name: 'Linda Pov',
      title: 'Residential Specialist',
      specialization: 'Family Homes & Apartments',
      phone: '+855 12 345 680',
      email: 'linda@realestatepro.com',
      properties: 52,
      experience: '10 years',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
    },
    {
      id: '4',
      name: 'James Wong',
      title: 'Land & Development Expert',
      specialization: 'Land Plots & Development',
      phone: '+855 12 345 681',
      email: 'james@realestatepro.com',
      properties: 29,
      experience: '7 years',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
    },
    {
      id: '5',
      name: 'Sreymom Sok',
      title: 'Rental Property Manager',
      specialization: 'Rental Properties',
      phone: '+855 12 345 682',
      email: 'sreymom@realestatepro.com',
      properties: 61,
      experience: '9 years',
      imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400'
    },
    {
      id: '6',
      name: 'Michael Tan',
      title: 'Borey Development Consultant',
      specialization: 'Borey & Gated Communities',
      phone: '+855 12 345 683',
      email: 'michael@realestatepro.com',
      properties: 33,
      experience: '5 years',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400'
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Expert Agents</h1>
            <p className="text-xl">Professional real estate consultants ready to serve you</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Agents</span>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            Our team of experienced real estate professionals is dedicated to helping you find the perfect 
            property. With extensive local market knowledge and a commitment to excellence, we're here to 
            guide you through every step of your real estate journey.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              {/* Agent Image */}
              <div className="relative h-64 bg-gray-200">
                <Image
                  src={agent.imageUrl}
                  alt={agent.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Agent Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{agent.title}</p>
                <p className="text-gray-600 text-sm mb-4">{agent.specialization}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4 py-4 border-t border-b border-gray-200">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{agent.properties}</div>
                    <div className="text-xs text-gray-600">Properties Sold</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{agent.experience}</div>
                    <div className="text-xs text-gray-600">Experience</div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-phone text-blue-600 w-5"></i>
                    <span className="ml-2">{agent.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-envelope text-blue-600 w-5"></i>
                    <span className="ml-2">{agent.email}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-semibold">
                    <i className="fas fa-phone mr-1"></i>Call
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
                    <i className="fas fa-envelope mr-1"></i>Email
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help Finding a Property?</h2>
          <p className="text-xl mb-6">Our agents are here to assist you with personalized service</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Us
            </Link>
            <Link href="/buy" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Browse Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

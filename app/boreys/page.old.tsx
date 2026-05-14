'use client'

import { useState } from 'react'
import BoreyPropertyCard from '@/components/BoreyPropertyCard'

export default function BoreysPage() {
  const [location, setLocation] = useState('')
  const [bedrooms, setBedrooms] = useState('')
  const [priceRange, setPriceRange] = useState('')
  
  const allProperties = [
    {
      id: '1',
      title: 'Green Valley Borey',
      price: '550,000',
      location: 'Chbar Ampov, Phnom Penh',
      bedrooms: 4,
      bathrooms: 3,
      area: '240 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'
    },
    {
      id: '2',
      title: 'Sunrise Garden Borey',
      price: '480,000',
      location: 'Sen Sok, Phnom Penh',
      bedrooms: 3,
      bathrooms: 3,
      area: '200 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    },
    {
      id: '3',
      title: 'Royal Park Borey',
      price: '720,000',
      location: 'Chbar Ampov, Phnom Penh',
      bedrooms: 5,
      bathrooms: 4,
      area: '320 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
    },
    {
      id: '4',
      title: 'Modern Living Borey',
      price: '620,000',
      location: 'Sen Sok, Phnom Penh',
      bedrooms: 4,
      bathrooms: 3,
      area: '280 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811'
    },
    {
      id: '5',
      title: 'Paradise Borey',
      price: '580,000',
      location: 'Chbar Ampov, Phnom Penh',
      bedrooms: 4,
      bathrooms: 3,
      area: '260 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6'
    },
    {
      id: '6',
      title: 'Elite Residence Borey',
      price: '890,000',
      location: 'Sen Sok, Phnom Penh',
      bedrooms: 5,
      bathrooms: 4,
      area: '360 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea'
    },
    {
      id: '7',
      title: 'Harmony Gardens Borey',
      price: '520,000',
      location: 'Mean Chey, Phnom Penh',
      bedrooms: 4,
      bathrooms: 3,
      area: '250 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'
    },
    {
      id: '8',
      title: 'Prestige Borey',
      price: '950,000',
      location: 'Chbar Ampov, Phnom Penh',
      bedrooms: 5,
      bathrooms: 4,
      area: '400 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    },
  ]

  const filteredProperties = allProperties.filter((property) => {
    const matchesLocation = !location || property.location.includes(location)
    const matchesBedrooms = !bedrooms || property.bedrooms >= parseInt(bedrooms)
    
    let matchesPriceRange = true
    if (priceRange === '400-600') {
      const price = parseInt(property.price.replace(/,/g, ''))
      matchesPriceRange = price >= 400000 && price <= 600000
    } else if (priceRange === '600-800') {
      const price = parseInt(property.price.replace(/,/g, ''))
      matchesPriceRange = price >= 600000 && price <= 800000
    } else if (priceRange === '800+') {
      const price = parseInt(property.price.replace(/,/g, ''))
      matchesPriceRange = price >= 800000
    }
    
    return matchesLocation && matchesBedrooms && matchesPriceRange
  })

  const handleReset = () => {
    setLocation('')
    setBedrooms('')
    setPriceRange('')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12  px-16">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Borey Communities</h1>
          <p className="text-gray-600">Safe, modern gated communities for families</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Locations</option>
              <option value="Chbar Ampov">Chbar Ampov</option>
              <option value="Sen Sok">Sen Sok</option>
              <option value="Mean Chey">Mean Chey</option>
            </select>
            <select 
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Bedrooms</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
            <select 
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Price Range</option>
              <option value="400-600">$400,000 - $600,000</option>
              <option value="600-800">$600,000 - $800,000</option>
              <option value="800+">$800,000+</option>
            </select>
            <button onClick={handleReset} className="btn-primary">Reset Filters</button>
          </div>
        </div>

        <div className="mb-4 text-gray-600">
          <span className="font-semibold text-gray-900">{filteredProperties.length}</span> properties found
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProperties.map((property) => (
            <BoreyPropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </div>
  )
}

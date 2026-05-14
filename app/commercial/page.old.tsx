'use client'

import { useState } from 'react'
import BoreyPropertyCard from '@/components/BoreyPropertyCard'

export default function CommercialPage() {
  const [propertyType, setPropertyType] = useState('')
  const [saleOrRent, setSaleOrRent] = useState('')
  const [location, setLocation] = useState('')
  
  const allProperties = [
    {
      id: '1',
      title: 'Office Building',
      price: '3,200,000',
      location: 'BKK1, Phnom Penh',
      bedrooms: 0,
      bathrooms: 8,
      area: '850 sqm',
      type: 'For Sale',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab'
    },
    {
      id: '2',
      title: 'Retail Space',
      price: '8,500',
      location: 'Riverside, Phnom Penh',
      bedrooms: 0,
      bathrooms: 2,
      area: '180 sqm',
      type: 'For Rent',
      propertyType: 'Retail',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8'
    },
    {
      id: '3',
      title: 'Shopping Complex',
      price: '8,500,000',
      location: 'Toul Kork, Phnom Penh',
      bedrooms: 0,
      bathrooms: 12,
      area: '2400 sqm',
      type: 'For Sale',
      propertyType: 'Retail',
      imageUrl: 'https://images.unsplash.com/photo-1519079218640-007ec9a1b5ad'
    },
    {
      id: '4',
      title: 'Warehouse Facility',
      price: '1,850,000',
      location: 'Sen Sok, Phnom Penh',
      bedrooms: 0,
      bathrooms: 4,
      area: '1500 sqm',
      type: 'For Sale',
      propertyType: 'Warehouse',
      imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c'
    },
    {
      id: '5',
      title: 'Restaurant Space',
      price: '6,200',
      location: 'BKK1, Phnom Penh',
      bedrooms: 0,
      bathrooms: 3,
      area: '220 sqm',
      type: 'For Rent',
      propertyType: 'Restaurant',
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'
    },
    {
      id: '6',
      title: 'Business Center',
      price: '4,800,000',
      location: 'Daun Penh, Phnom Penh',
      bedrooms: 0,
      bathrooms: 10,
      area: '1200 sqm',
      type: 'For Sale',
      propertyType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c'
    },
    {
      id: '7',
      title: 'Showroom Space',
      price: '12,000',
      location: 'Chamkarmon, Phnom Penh',
      bedrooms: 0,
      bathrooms: 3,
      area: '350 sqm',
      type: 'For Rent',
      propertyType: 'Retail',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8'
    },
    {
      id: '8',
      title: 'Corporate Headquarters',
      price: '15,000,000',
      location: 'BKK1, Phnom Penh',
      bedrooms: 0,
      bathrooms: 20,
      area: '4500 sqm',
      type: 'For Sale',
      propertyType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab'
    },
    {
      id: '9',
      title: 'Medical Clinic Space',
      price: '7,800',
      location: 'Toul Kork, Phnom Penh',
      bedrooms: 0,
      bathrooms: 4,
      area: '280 sqm',
      type: 'For Rent',
      propertyType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1519079218640-007ec9a1b5ad'
    },
    {
      id: '10',
      title: 'Hotel Building',
      price: '12,000,000',
      location: 'Riverside, Phnom Penh',
      bedrooms: 0,
      bathrooms: 35,
      area: '3200 sqm',
      type: 'For Sale',
      propertyType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c'
    },
    {
      id: '11',
      title: 'Co-Working Space',
      price: '15,000',
      location: 'BKK1, Phnom Penh',
      bedrooms: 0,
      bathrooms: 6,
      area: '600 sqm',
      type: 'For Rent',
      propertyType: 'Office',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c'
    },
    {
      id: '12',
      title: 'Factory Building',
      price: '5,500,000',
      location: 'Por Sen Chey, Phnom Penh',
      bedrooms: 0,
      bathrooms: 8,
      area: '3500 sqm',
      type: 'For Sale',
      propertyType: 'Warehouse',
      imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c'
    },
  ]

  const filteredProperties = allProperties.filter((property: any) => {
    const matchesType = !propertyType || property.propertyType === propertyType
    const matchesSaleOrRent = !saleOrRent || property.type === saleOrRent
    const matchesLocation = !location || property.location.includes(location)
    
    return matchesType && matchesSaleOrRent && matchesLocation
  })

  const handleReset = () => {
    setPropertyType('')
    setSaleOrRent('')
    setLocation('')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-16">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Commercial Properties</h1>
          <p className="text-gray-600">Find the perfect space for your business</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select 
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Property Type</option>
              <option value="Office">Office</option>
              <option value="Retail">Retail</option>
              <option value="Warehouse">Warehouse</option>
              <option value="Restaurant">Restaurant</option>
            </select>
            <select 
              value={saleOrRent}
              onChange={(e) => setSaleOrRent(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Sale or Rent</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
            </select>
            <select 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Locations</option>
              <option value="BKK1">BKK1</option>
              <option value="Riverside">Riverside</option>
              <option value="Toul Kork">Toul Kork</option>
              <option value="Chamkarmon">Chamkarmon</option>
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

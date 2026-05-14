'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface CondoPropertyCardProps {
  id: string
  title: string
  price: string
  location: string
  bedrooms: number
  bathrooms: number
  area: string
  imageUrl: string
  type: string
}

export default function CondoPropertyCard({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  imageUrl,
  type
}: CondoPropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div suppressHydrationWarning className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      {/* Header */}
      <div className="bg-gray-800 text-white px-4 py-3 flex justify-between items-center">
        <h3 className="text-lg font-bold truncate flex-1">{title}</h3>
        <button
          onClick={(e) => {
            e.preventDefault()
            setIsFavorite(!isFavorite)
          }}
          className="hover:scale-110 transition-transform ml-2"
        >
          <i className={`${isFavorite ? 'fas text-red-500' : 'far text-white'} fa-heart text-xl`}></i>
        </button>
      </div>

      {/* Image Section */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded shadow-lg">
            FEATURED
          </span>
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded shadow-lg">
            {type.toUpperCase()}
          </span>
        </div>

        {/* Video Badge */}
        <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-3 py-1 rounded text-xs font-medium">
          <i className="fas fa-video mr-1"></i>VIDEO
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price & Category */}
        <div className="flex justify-between items-start mb-3">
          <span className="text-xs font-semibold text-gray-600 uppercase bg-gray-100 px-2 py-1 rounded">
            Property
          </span>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-800">${price}</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2 text-gray-600 mb-4">
          <i className="fas fa-map-marker-alt mt-1 text-blue-600"></i>
          <p className="text-sm">{location}</p>
        </div>

        {/* Property Stats */}
        <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-gray-200 mb-4">
          <div className="flex items-center gap-2">
            <i className="fas fa-bed text-gray-600"></i>
            <span className="text-sm text-gray-700">
              Bedrooms: <strong>{bedrooms}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-bath text-gray-600"></i>
            <span className="text-sm text-gray-700">
              Bathrooms: <strong>{bathrooms}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <i className="fas fa-ruler-combined text-gray-600"></i>
            <span className="text-sm text-gray-700">
              Floor area: <strong>{area}</strong>
            </span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
            <i className="fas fa-check-circle text-green-600 text-xs"></i>
            <span className="text-xs font-medium">Verified</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
            <i className="fas fa-shield-alt text-blue-600 text-xs"></i>
            <span className="text-xs font-medium">Safe Area</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
            <i className="fas fa-parking text-purple-600 text-xs"></i>
            <span className="text-xs font-medium">Parking</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center gap-2 px-3 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            <i className="fas fa-phone text-blue-600"></i>
            <span className="font-medium">Call</span>
          </button>
          <Link href={`/property/${id}`}>
            <button className="w-full px-3 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm">
              <i className="fas fa-info-circle mr-1"></i>Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

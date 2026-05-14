'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface BoreyPropertyCardProps {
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

export default function BoreyPropertyCard({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  imageUrl,
  type
}: BoreyPropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              {type}
            </span>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              <i className="fas fa-check-circle mr-1"></i>Verified
            </span>
          </div>
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all duration-300 shadow-lg group/heart"
          >
            <i className={`${isFavorite ? 'fas text-red-500' : 'far text-gray-600'} fa-heart text-lg group-hover/heart:scale-110 transition-transform`}></i>
          </button>
        </div>

        {/* Bottom Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-2">
            <button className="flex-1 bg-white text-blue-600 py-2 px-3 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors">
              <i className="fas fa-eye mr-1"></i>View
            </button>
            <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
              <i className="fas fa-phone mr-1"></i>Contact
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <Link href={`/property/${id}`}>
          <h3 className="text-xl font-bold mb-2 text-gray-800 hover:text-blue-600 transition-colors line-clamp-1 cursor-pointer">
            {title}
          </h3>
        </Link>

        {/* Location */}
        <p className="text-gray-600 mb-3 flex items-center text-sm">
          <i className="fas fa-map-marker-alt mr-2 text-blue-600"></i>
          {location}
        </p>

        {/* Features */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
          <div className="flex items-center text-gray-600 text-sm">
            <i className="fas fa-bed mr-2 text-gray-400"></i>
            <span className="font-medium">{bedrooms}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <i className="fas fa-bath mr-2 text-gray-400"></i>
            <span className="font-medium">{bathrooms}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <i className="fas fa-ruler-combined mr-2 text-gray-400"></i>
            <span className="font-medium">{area}</span>
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Price</p>
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              ${price}
            </p>
          </div>
          <Link href={`/property/${id}`}>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
              <i className="fas fa-arrow-right"></i>
            </button>
          </Link>
        </div>

        {/* Additional Info Tags */}
        <div className="flex gap-2 mt-4 flex-wrap">
          <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">
            <i className="fas fa-shield-alt mr-1"></i>Safe Area
          </span>
          <span className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs font-medium">
            <i className="fas fa-leaf mr-1"></i>Garden
          </span>
          <span className="bg-purple-50 text-purple-600 px-2 py-1 rounded text-xs font-medium">
            <i className="fas fa-car mr-1"></i>Parking
          </span>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-xl transition-all duration-300 pointer-events-none"></div>
    </div>
  )
}

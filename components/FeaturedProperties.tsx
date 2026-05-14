import PropertyCard from '@/components/PropertyCard'
import Link from 'next/link'
import { getFeaturedProperties, transformProperty } from '@/lib/api'

export default async function FeaturedProperties() {
  // Fetch featured properties from API
  let featuredProperties: any[] = []
  
  try {
    const properties = await getFeaturedProperties()
    featuredProperties = properties.slice(0, 6).map(transformProperty)
  } catch (error) {
    console.error('Failed to fetch featured properties:', error)
    // Fallback to empty array - component will show nothing or a message
    featuredProperties = []
  }

  if (featuredProperties.length === 0) {
    return (
      <>
        {/* Featured Properties - No data */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Properties</h2>
            <p className="text-center text-gray-500">No featured properties available at the moment.</p>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Buy', href: '/buy', icon: '🏠' },
                { name: 'Rent', href: '/rent', icon: '🔑' },
                { name: 'Condo', href: '/condo', icon: '🏢' },
                { name: 'Boreys', href: '/boreys', icon: '🏘️' },
                { name: 'Land', href: '/land', icon: '🌳' },
                { name: 'Commercial', href: '/commercial', icon: '🏬' },
              ].map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition text-center"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Buy', href: '/buy', icon: '🏠' },
              { name: 'Rent', href: '/rent', icon: '🔑' },
              { name: 'Condo', href: '/condo', icon: '🏢' },
              { name: 'Boreys', href: '/boreys', icon: '🏘️' },
              { name: 'Land', href: '/land', icon: '🌳' },
              { name: 'Commercial', href: '/commercial', icon: '🏬' },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition text-center"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-semibold">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

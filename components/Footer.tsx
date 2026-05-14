import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-8xl mx-auto px-16 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">RealEstate</h3>
            <p className="text-gray-400">Find your dream property in Cambodia</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Property Types</h4>
            <ul className="space-y-2">
              <li><Link href="/buy" className="text-gray-400 hover:text-white transition">Buy</Link></li>
              <li><Link href="/rent" className="text-gray-400 hover:text-white transition">Rent</Link></li>
              <li><Link href="/condo" className="text-gray-400 hover:text-white transition">Condo</Link></li>
              <li><Link href="/land" className="text-gray-400 hover:text-white transition">Land</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/news" className="text-gray-400 hover:text-white transition">News</Link></li>
              <li><Link href="/more" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link href="/more" className="text-gray-400 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Get Started</h4>
            <ul className="space-y-2">
              <li><Link href="/login" className="text-gray-400 hover:text-white transition">Login</Link></li>
              <li><Link href="/register" className="text-gray-400 hover:text-white transition">Register</Link></li>
              <li><Link href="/add-property" className="text-gray-400 hover:text-white transition">List Property</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 RealEstate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

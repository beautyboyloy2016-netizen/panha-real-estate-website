export default function Hero() {
  return (
    <div className="relative h-[600px] bg-cover bg-center bg-gray-800" 
         style={{backgroundImage: 'url(/images/hero-bg.jpg)'}}>
      <div className="absolute inset-0 bg-black bg-opacity-50">
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Find Your Dream Home
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Discover the perfect property from our extensive collection
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
              Start Your Search
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

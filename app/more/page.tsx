export const metadata = {
  title: 'More Information | Real Estate',
  description: 'Learn more about our services and company',
}

export default function MorePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12  px-16">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-center">More Information</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-4">About Us</h2>
            <p className="text-gray-600 mb-4">
              We are Cambodia's leading real estate platform, connecting buyers, sellers, and renters
              with their perfect properties. With years of experience in the market, we provide
              comprehensive property solutions tailored to your needs.
            </p>
            <button className="btn-primary">Learn More</button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <div className="space-y-3 text-gray-600">
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                info@realestate.com
              </p>
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                +855 12 345 678
              </p>
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Phnom Penh, Cambodia
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2">Award Winning</h3>
            <p className="text-gray-600">Recognized as Cambodia's top property platform</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">Expert Team</h3>
            <p className="text-gray-600">Professional agents ready to assist you</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure Transactions</h3>
            <p className="text-gray-600">Safe and verified property listings</p>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'How do I list my property?',
                a: 'Click on "Add Property" in the navigation menu and fill out the required information.'
              },
              {
                q: 'Are there any fees for browsing properties?',
                a: 'No, browsing and searching for properties is completely free.'
              },
              {
                q: 'How can I schedule a property viewing?',
                a: 'Contact the property agent directly through the listing or call our hotline.'
              },
              {
                q: 'Do you offer property management services?',
                a: 'Yes, we provide comprehensive property management solutions for landlords.'
              },
            ].map((faq, index) => (
              <details key={index} className="border-b border-gray-200 pb-4">
                <summary className="font-semibold cursor-pointer hover:text-blue-600 transition">
                  {faq.q}
                </summary>
                <p className="mt-2 text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

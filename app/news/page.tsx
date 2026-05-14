'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getNewsArticles, getNewsCategories, NewsArticle } from '@/lib/api'

export const dynamic = 'force-dynamic'

export default function NewsPage() {
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    async function loadCategories() {
      try {
        const cats = await getNewsCategories()
        setCategories(cats)
      } catch (err) {
        console.error('Error loading categories:', err)
      }
    }
    loadCategories()
  }, [])

  useEffect(() => {
    async function loadNews() {
      try {
        setLoading(true)
        const response = await getNewsArticles({
          category: selectedCategory || undefined,
          per_page: 10,
          page: currentPage,
          sort_by: 'published_at',
          sort_order: 'desc',
        })
        setNewsArticles(response.data)
        setTotalPages(response.last_page)
      } catch (err) {
        console.error('Error loading news:', err)
        setError('Failed to load news articles. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [selectedCategory, currentPage])

  const handleCategoryClick = (category: string | null) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (error && newsArticles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Latest Updates</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                Real Estate News <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">& Insights</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-2xl">
                Stay ahead with expert analysis, market trends, and the latest developments in Cambodia's real estate sector
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <i className="fas fa-newspaper text-blue-400"></i>
                  <span>{newsArticles.length} Articles</span>
                </div>
                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-tags text-purple-400"></i>
                  <span>{categories.length} Categories</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <div className="relative">
                <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl rotate-6 opacity-20 blur-2xl absolute"></div>
                <div className="relative w-48 h-48 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
                  <i className="fas fa-newspaper text-7xl text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-4 overflow-x-auto">
            <span className="text-sm font-semibold text-gray-700 whitespace-nowrap hidden md:block">
              <i className="fas fa-filter mr-2"></i>Filter:
            </span>
            <button
              onClick={() => handleCategoryClick(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === null
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              All News
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Articles Grid */}
          <div className="lg:col-span-8">
            {loading && newsArticles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative">
                  <div className="animate-spin rounded-full h-20 w-20 border-4 border-gray-200"></div>
                  <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-600 border-t-transparent absolute inset-0"></div>
                </div>
                <p className="text-gray-600 mt-6 text-lg font-medium">Loading articles...</p>
              </div>
            ) : newsArticles.length === 0 ? (
              <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl border-2 border-dashed border-gray-300">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-lg mb-6">
                  <i className="fas fa-newspaper text-5xl text-gray-400"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Articles Found</h3>
                <p className="text-gray-600 mb-6">Try selecting a different category or check back later</p>
                <button
                  onClick={() => handleCategoryClick(null)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  View All Articles
                </button>
              </div>
            ) : (
              <>
                {/* Magazine Grid Layout */}
                <div className="space-y-6">
                  {newsArticles.map((article, index) => (
                    <Link key={article.id} href={`/news/${article.id}`}>
                      <article className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100">
                        <div className={`flex ${index % 3 === 0 ? 'flex-col' : 'flex-col md:flex-row'} h-full`}>
                          {/* Image Section */}
                          <div className={`relative overflow-hidden ${index % 3 === 0 ? 'h-72 md:h-96' : 'h-56 md:h-auto md:w-2/5'}`}>
                            <img
                              src={article.primary_image || article.image_url || '/images/placeholder-news.jpg'}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            {/* Floating Category Badge */}
                            <div className="absolute top-4 left-4">
                              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-bold text-gray-900 shadow-lg">
                                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                                {article.category}
                              </span>
                            </div>
                            {/* Featured Badge for first article */}
                            {index === 0 && (
                              <div className="absolute top-4 right-4">
                                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full text-xs font-bold text-white shadow-lg">
                                  <i className="fas fa-star"></i>
                                  FEATURED
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Content Section */}
                          <div className={`flex-1 p-6 ${index % 3 === 0 ? 'md:p-8' : 'md:p-6'} flex flex-col`}>
                            {/* Meta Info */}
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                              <div className="flex items-center gap-2">
                                <i className="fas fa-calendar-alt text-blue-600"></i>
                                <span>{formatDate(article.published_at)}</span>
                              </div>
                              {(article as any).views !== undefined && (
                                <>
                                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                  <div className="flex items-center gap-2">
                                    <i className="fas fa-eye text-purple-600"></i>
                                    <span>{(article as any).views} views</span>
                                  </div>
                                </>
                              )}
                            </div>

                            {/* Title */}
                            <h2 className={`font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 ${index % 3 === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
                              {article.title}
                            </h2>

                            {/* Excerpt */}
                            <p className="text-gray-600 mb-4 flex-grow line-clamp-3 leading-relaxed">
                              {article.excerpt}
                            </p>

                            {/* Read More CTA */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                              <div className="flex items-center gap-3 text-blue-600 font-semibold group-hover:gap-4 transition-all">
                                <span>Read Full Article</span>
                                <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                              </div>
                              {(article as any).author && (
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                  <i className="fas fa-user-circle text-lg"></i>
                                  <span>{(article as any).author}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>

                {/* Enhanced Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex flex-col items-center gap-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="group px-5 py-2.5 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-white transition-all font-semibold text-gray-700"
                      >
                        <i className="fas fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i>
                        Previous
                      </button>

                      <div className="flex items-center gap-2">
                        {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                          const pageNum = i + 1
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                              className={`w-12 h-12 rounded-xl font-bold transition-all ${currentPage === pageNum
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-110'
                                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-600 hover:bg-blue-50'
                                }`}
                            >
                              {pageNum}
                            </button>
                          )
                        })}
                      </div>

                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="group px-5 py-2.5 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-white transition-all font-semibold text-gray-700"
                      >
                        Next
                        <i className="fas fa-chevron-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                      </button>
                    </div>
                    <p className="text-sm text-gray-500">
                      Page <span className="font-semibold text-gray-900">{currentPage}</span> of <span className="font-semibold text-gray-900">{totalPages}</span>
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Trending Topics Card */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <i className="fas fa-fire text-2xl text-orange-300"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Trending</h3>
                  <p className="text-blue-100 text-sm">Popular topics</p>
                </div>
              </div>

              <div className="space-y-3">
                {categories.slice(0, 5).map((category, index) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className={`w-full text-left p-4 rounded-2xl transition-all ${selectedCategory === category
                      ? 'bg-white text-blue-600 shadow-xl scale-105'
                      : 'bg-white/10 backdrop-blur-sm hover:bg-white/20'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white/20'
                          }`}>
                          {index + 1}
                        </div>
                        <span className="font-semibold">{category}</span>
                      </div>
                      <i className="fas fa-chevron-right text-sm"></i>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mb-4">
                  <i className="fas fa-envelope-open-text text-3xl text-blue-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Stay Informed</h3>
                <p className="text-gray-600">Get the latest insights delivered to your inbox</p>
              </div>

              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-blue-600 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-2xl hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <i className="fas fa-paper-plane mr-2"></i>
                  Subscribe Now
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                <i className="fas fa-lock mr-1"></i>
                We respect your privacy
              </p>
            </div>

            {/* Quick Links Card */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <i className="fas fa-link text-blue-600"></i>
                Quick Links
              </h3>
              <div className="space-y-3">
                {[
                  { icon: 'fa-home', label: 'Browse Properties', href: '/buy' },
                  { icon: 'fa-map-marked-alt', label: 'Explore Areas', href: '/buy' },
                  { icon: 'fa-question-circle', label: 'FAQs', href: '/about' },
                  { icon: 'fa-phone', label: 'Contact Us', href: '/contact' }
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white transition-all group"
                  >
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <i className={`fas ${link.icon} text-white`}></i>
                    </div>
                    <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">{link.label}</span>
                    <i className="fas fa-arrow-right text-gray-400 ml-auto group-hover:translate-x-1 transition-transform"></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Explore thousands of properties across Cambodia with expert guidance
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/buy"
                className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-gray-100 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <i className="fas fa-search mr-2"></i>
                Start Searching
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-2xl font-bold hover:bg-white hover:text-blue-600 transition-all"
              >
                <i className="fas fa-envelope mr-2"></i>
                Get Expert Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

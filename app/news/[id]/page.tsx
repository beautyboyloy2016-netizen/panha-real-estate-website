'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { NewsArticle } from '@/lib/api'

export const dynamic = 'force-dynamic'

export default function NewsDetailPage() {
  const params = useParams()
  const newsId = params.id as string

  const [article, setArticle] = useState<NewsArticle | null>(null)
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchArticle() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/news/${newsId}`)
        if (!response.ok) {
          throw new Error('Article not found')
        }
        const data = await response.json()
        setArticle(data.article)

        // Fetch related articles (same category)
        if (data.article) {
          const relatedResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/news?category=${encodeURIComponent(data.article.category)}&per_page=4`
          )
          const relatedData = await relatedResponse.json()
          // Filter out current article
          const filtered = relatedData.data.filter((a: NewsArticle) => a.id !== data.article.id).slice(0, 3)
          setRelatedArticles(filtered)
        }
      } catch (err) {
        console.error('Error fetching article:', err)
        setError('Failed to load article. Please ensure the API server is running.')
      } finally {
        setLoading(false)
      }
    }

    if (newsId) {
      fetchArticle()
    }
  }, [newsId])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading article...</p>
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-6xl mb-4">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The article you are looking for does not exist.'}</p>
          <Link href="/news" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 inline-block">
            Back to News
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-blue-600 transition">
              <i className="fas fa-home mr-1"></i>Home
            </Link>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            <Link href="/news" className="text-gray-500 hover:text-blue-600 transition">News</Link>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            <span className="text-gray-800 font-medium truncate max-w-xs">{article.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Image Section */}
      <section className="relative bg-gradient-to-b from-gray-900 to-black">
        <div className="relative h-[300px] md:h-[500px]">
          <Image
            src={article.primary_image || article.image_url || '/images/placeholder-news.jpg'}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>

          {/* Article Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <i className="fas fa-tag mr-2"></i>
                  {article.category}
                </span>
                <span className="text-white/90 text-sm flex items-center">
                  <i className="fas fa-calendar-alt mr-2"></i>
                  {formatDate(article.published_at)}
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold drop-shadow-2xl">{article.title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article Content */}
            <div className="lg:col-span-2">
              <article className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
                {/* Article Meta */}
                <div className="flex flex-wrap items-center gap-4 pb-6 mb-6 border-b border-gray-200">
                  <div className="flex items-center">
                    <i className="fas fa-user-circle text-2xl text-blue-600 mr-2"></i>
                    <div>
                      <p className="text-xs text-gray-500">Author</p>
                      <p className="text-sm font-semibold text-gray-800">{(article as any).author || 'Admin'}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-eye text-2xl text-green-600 mr-2"></i>
                    <div>
                      <p className="text-xs text-gray-500">Views</p>
                      <p className="text-sm font-semibold text-gray-800">{(article as any).views || 0}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-clock text-2xl text-orange-600 mr-2"></i>
                    <div>
                      <p className="text-xs text-gray-500">Published</p>
                      <p className="text-sm font-semibold text-gray-800">{formatDate(article.published_at)}</p>
                    </div>
                  </div>
                </div>

                {/* Excerpt */}
                {article.excerpt && (
                  <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-600 rounded-r-xl">
                    <p className="text-lg text-gray-700 italic leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                )}

                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  <div className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-line">
                    {article.content || article.excerpt || 'No content available for this article.'}
                  </div>
                </div>

                {/* Tags */}
                {(article as any).tags && (article as any).tags.length > 0 && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {(article as any).tags.map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-blue-100 hover:text-blue-600 transition cursor-pointer"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Share Buttons */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center">
                    <i className="fas fa-share-nodes mr-2 text-blue-600"></i>
                    Share this article:
                  </h3>
                  <div className="flex gap-3">
                    <button className="bg-gradient-to-br from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fab fa-facebook-f mr-2"></i>Facebook
                    </button>
                    <button className="bg-gradient-to-br from-blue-400 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fab fa-twitter mr-2"></i>Twitter
                    </button>
                    <button className="bg-gradient-to-br from-gray-700 to-gray-800 text-white px-6 py-3 rounded-xl hover:from-gray-800 hover:to-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <i className="fas fa-link mr-2"></i>Copy
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Back to News Button */}
              <Link href="/news" className="block">
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer">
                  <div className="flex items-center justify-center text-blue-600 hover:text-blue-700 font-semibold text-lg">
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back to News
                  </div>
                </div>
              </Link>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mr-3">
                    <i className="fas fa-envelope text-2xl text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Newsletter</h3>
                    <p className="text-sm text-white/90">Get updates</p>
                  </div>
                </div>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl mb-3 text-gray-800 border-2 border-transparent focus:border-white focus:outline-none transition-all"
                />
                <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl hover:bg-gray-100 transition-all shadow-lg">
                  <i className="fas fa-paper-plane mr-2"></i>
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                <i className="fas fa-newspaper mr-3 text-blue-600"></i>
                Related Articles
              </h2>
              <p className="text-gray-600">More news you might be interested in</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Link key={relatedArticle.id} href={`/news/${relatedArticle.id}`}>
                  <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer h-full">
                    <div className="relative h-48">
                      <Image
                        src={relatedArticle.primary_image || relatedArticle.image_url || '/images/placeholder-news.jpg'}
                        alt={relatedArticle.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {relatedArticle.category}
                        </span>
                        <span className="text-gray-500 text-xs">
                          {formatDate(relatedArticle.published_at)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 hover:text-blue-600 transition line-clamp-2 mb-2">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {relatedArticle.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Looking for Properties?
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Browse our extensive collection of properties for sale and rent across Cambodia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/buy"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <i className="fas fa-home mr-2"></i>
                Browse Properties
              </Link>
              <Link
                href="/news"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <i className="fas fa-newspaper mr-2"></i>
                More News
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

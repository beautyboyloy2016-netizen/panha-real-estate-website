export async function getUnsplashImage(query: string = 'house', count: number = 1) {
  const accessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY
  
  if (!accessKey) {
    console.error('Unsplash access key not found')
    return []
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/photos/random?query=${query}&count=${count}&client_id=${accessKey}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    )
    
    if (!response.ok) {
      throw new Error('Failed to fetch images')
    }
    
    const data = await response.json()
    return Array.isArray(data) ? data : [data]
  } catch (error) {
    console.error('Error fetching Unsplash images:', error)
    return []
  }
}

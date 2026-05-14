// API Configuration
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://192.168.1.14:8000/api";

export const apiUrl = API_URL;

export interface Property {
  id: number;
  title: string;
  description: string;
  listing_type: "For Sale" | "For Rent";
  property_type: string;
  price: string;
  formatted_price: string;
  location: string;
  city: string;
  district: string | null;
  bedrooms: number;
  bathrooms: number;
  area: string;
  area_unit: string;
  latitude: number | null;
  longitude: number | null;
  features: string[] | null;
  is_featured: boolean;
  is_available: boolean;
  views: number;
  primary_image: string | null;
  gallery_images: GalleryImage[];
  created_at: string;
  updated_at: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  thumbnail_url: string;
}

export interface PropertyImage {
  id: number;
  property_id: number;
  url: string;
  thumbnail_url: string | null;
  is_primary: boolean;
  order: number;
}

export interface Project {
  id: number;
  name: string;
  location: string;
  developer: string;
  units: number;
  price_from: string;
  completion: string;
  image_url: string | null;
  primary_image: string | null;
  gallery_images: GalleryImage[];
  featured: boolean;
  rental_yield: number | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  content: string | null;
  image_url: string | null;
  primary_image: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
  author?: string;
  views?: number;
  tags?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface PropertyFilters {
  listing_type?: "For Sale" | "For Rent";
  property_type?: string;
  city?: string;
  district?: string;
  min_price?: number;
  max_price?: number;
  min_bedrooms?: number;
  bedrooms?: number;
  bathrooms?: number;
  min_area?: number;
  max_area?: number;
  is_featured?: boolean;
  features?: string;
  search?: string;
  sort_by?: "price" | "area" | "bedrooms" | "created_at" | "views";
  sort_order?: "asc" | "desc";
  per_page?: number;
  page?: number;
}

export interface ProjectFilters {
  featured?: boolean;
  location?: string;
  developer?: string;
  min_price?: number;
  max_price?: number;
  min_yield?: number;
  search?: string;
  sort_by?: "name" | "price_from" | "units" | "rental_yield" | "created_at";
  sort_order?: "asc" | "desc";
  per_page?: number;
  page?: number;
}

export interface NewsFilters {
  category?: string;
  search?: string;
  sort_by?: "title" | "published_at" | "created_at";
  sort_order?: "asc" | "desc";
  per_page?: number;
  page?: number;
}

/**
 * Fetch properties with optional filters
 */
export async function getProperties(
  filters: PropertyFilters = {}
): Promise<PaginatedResponse<Property>> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const url = `${API_URL}/properties${
    params.toString() ? `?${params.toString()}` : ""
  }`;

  try {
    const response = await fetch(url, {
      cache: "no-store", // Always get fresh data
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch properties:", error);
    throw error;
  }
}

/**
 * Fetch featured properties
 */
export async function getFeaturedProperties(): Promise<Property[]> {
  try {
    const response = await fetch(`${API_URL}/properties/featured`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch featured properties:", error);
    throw error;
  }
}

/**
 * Fetch single property by ID
 */
export async function getProperty(id: number): Promise<{ property: Property }> {
  try {
    const response = await fetch(`${API_URL}/properties/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch property:", error);
    throw error;
  }
}

/**
 * Submit property inquiry
 */
export async function submitInquiry(data: {
  property_id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  try {
    const response = await fetch(`${API_URL}/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to submit inquiry:", error);
    throw error;
  }
}

/**
 * Default placeholder image when no image is available
 */
const DEFAULT_PROPERTY_IMAGE = "/images/placeholder-property.jpg";
const DEFAULT_PROJECT_IMAGE = "/images/placeholder-project.jpg";
const DEFAULT_NEWS_IMAGE = "/images/placeholder-news.jpg";

/**
 * Transform API property to component prop format
 */
export function transformProperty(property: Property) {
  return {
    id: String(property.id),
    title: property.title,
    price: property.formatted_price,
    location: property.location,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    area: `${property.area} ${property.area_unit}`,
    type: property.listing_type,
    imageUrl:
      property.primary_image ||
      property.gallery_images?.[0]?.url ||
      DEFAULT_PROPERTY_IMAGE,
    galleryImages: property.gallery_images || [],
  };
}

/**
 * Transform API project to component prop format
 */
export function transformProject(project: Project) {
  return {
    id: String(project.id),
    name: project.name,
    location: project.location,
    developer: project.developer,
    units: project.units,
    priceFrom: project.price_from,
    completion: project.completion,
    imageUrl:
      project.primary_image || project.image_url || DEFAULT_PROJECT_IMAGE,
    galleryImages: project.gallery_images || [],
    featured: project.featured,
    rentalYield: project.rental_yield,
    description: project.description,
  };
}

/**
 * Transform API news article to component prop format
 */
export function transformNewsArticle(article: NewsArticle) {
  return {
    id: String(article.id),
    title: article.title,
    category: article.category,
    excerpt: article.excerpt,
    content: article.content,
    imageUrl: article.primary_image || article.image_url || DEFAULT_NEWS_IMAGE,
    publishedAt: article.published_at,
  };
}

/**
 * Fetch projects with optional filters
 */
export async function getProjects(
  filters: ProjectFilters = {}
): Promise<PaginatedResponse<Project>> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const url = `${API_URL}/projects${
    params.toString() ? `?${params.toString()}` : ""
  }`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    throw error;
  }
}

/**
 * Fetch featured projects
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_URL}/projects/featured`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch featured projects:", error);
    throw error;
  }
}

/**
 * Fetch high yield projects
 */
export async function getHighYieldProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_URL}/projects/high-yield`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch high yield projects:", error);
    throw error;
  }
}

/**
 * Fetch news articles with optional filters
 */
export async function getNewsArticles(
  filters: NewsFilters = {}
): Promise<PaginatedResponse<NewsArticle>> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const url = `${API_URL}/news${
    params.toString() ? `?${params.toString()}` : ""
  }`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch news articles:", error);
    throw error;
  }
}

/**
 * Fetch latest news articles
 */
export async function getLatestNews(): Promise<NewsArticle[]> {
  try {
    const response = await fetch(`${API_URL}/news/latest`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch latest news:", error);
    throw error;
  }
}

/**
 * Fetch news categories
 */
export async function getNewsCategories(): Promise<string[]> {
  try {
    const response = await fetch(`${API_URL}/news/categories`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch news categories:", error);
    throw error;
  }
}

/**
 * Location data returned from API
 */
export interface Location {
  name: string;
  count: number;
}

/**
 * Fetch popular locations with property counts
 */
export async function getLocations(): Promise<Location[]> {
  try {
    const response = await fetch(`${API_URL}/properties/locations`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch locations:", error);
    throw error;
  }
}

/**
 * Fetch serviced apartments
 */
export async function getServicedApartments(
  limit: number = 4
): Promise<Property[]> {
  try {
    const response = await fetch(
      `${API_URL}/properties/serviced-apartments?limit=${limit}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch serviced apartments:", error);
    throw error;
  }
}

/**
 * Fetch boreys (gated communities)
 */
export async function getBoreys(limit: number = 4): Promise<Property[]> {
  try {
    const response = await fetch(
      `${API_URL}/properties/boreys?limit=${limit}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch boreys:", error);
    throw error;
  }
}

/**
 * Fetch luxury villas
 */
export async function getLuxuryVillas(limit: number = 3): Promise<Property[]> {
  try {
    const response = await fetch(
      `${API_URL}/properties/luxury-villas?limit=${limit}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch luxury villas:", error);
    throw error;
  }
}

/**
 * Fetch properties under market value (deals)
 */
export async function getUnderMarketValue(
  limit: number = 3
): Promise<Property[]> {
  try {
    const response = await fetch(
      `${API_URL}/properties/under-market-value?limit=${limit}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch under market value properties:", error);
    throw error;
  }
}

/**
 * Property creation payload interface
 */
export interface CreatePropertyPayload {
  title: string;
  description: string;
  listing_type: "For Sale" | "For Rent";
  property_type:
    | "House"
    | "Apartment"
    | "Condo"
    | "Villa"
    | "Townhouse"
    | "Land"
    | "Commercial";
  price: number;
  location: string;
  city: string;
  district?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  area_unit?: string;
  latitude?: number;
  longitude?: number;
  features?: string[];
  is_featured?: boolean;
  featured_image_id?: number;
  gallery_ids?: number[];
}

/**
 * Create a new property (requires authentication)
 */
export async function createProperty(
  payload: CreatePropertyPayload,
  token?: string
): Promise<{ message: string; property: Property }> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/properties`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to create property:", error);
    throw error;
  }
}

/**
 * Auth response interface
 */
export interface AuthResponse {
  user: {
    id: number;
    name: string;
    email: string;
    created_at: string;
  };
  token: string;
  message?: string;
}

/**
 * Login user
 */
export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Invalid credentials");
    }

    return await response.json();
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
}

/**
 * Register new user
 */
export async function register(
  name: string,
  email: string,
  password: string,
  password_confirmation: string
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, password, password_confirmation }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Registration failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Registration failed:", error);
    throw error;
  }
}

/**
 * Logout user
 */
export async function logout(token: string): Promise<void> {
  try {
    await fetch(`${API_URL}/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
  } catch (error) {
    console.error("Logout failed:", error);
    throw error;
  }
}

/**
 * Get current user
 */
export async function getCurrentUser(
  token: string
): Promise<AuthResponse["user"]> {
  try {
    const response = await fetch(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to get user");
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to get user:", error);
    throw error;
  }
}

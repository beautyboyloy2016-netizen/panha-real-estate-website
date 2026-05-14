# Real Estate Website - AI Agent Instructions

## 🏗️ Full-Stack Architecture

**Frontend:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4  
**Backend:** Laravel 12 RESTful API + SQLite + Sanctum auth  
**Integration:** Type-safe `lib/api.ts` client bridges both systems

This is a **monorepo workspace** with two projects:
- `c:\laragon\www\panha-real-estate-website\` - Next.js frontend (port 3000)
- `c:\laragon\www\panha-real-estate-api\` - Laravel API (port 8000)

**Critical:** Always use absolute paths starting with `c:\laragon\www\` when referencing files or running commands.

## 🚀 Development Workflow

### Start Both Servers
```bash
# Terminal 1: Laravel API
cd c:\laragon\www\panha-real-estate-api
php artisan serve

# Terminal 2: Next.js Frontend  
cd c:\laragon\www\panha-real-estate-website
npm run dev
```

### Build & Type Checking
```bash
npm run build     # Production build - checks TypeScript, generates static pages
npm run lint      # ESLint (configured in eslint.config.mjs)
# No separate type-check command - TypeScript is checked during build
```

### Database Management (Laravel)
```bash
php artisan migrate:fresh --seed  # Reset database with sample data
php artisan db:seed --class=PropertySeeder  # Add 10 sample properties
php artisan tinker  # Interactive shell: Property::count()
```

### Environment Setup
**Frontend `.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=optional_key
```

**Backend `.env`:**
```env
DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/database.sqlite
```

## 🔌 API Integration Pattern

### Type-Safe Data Fetching (`lib/api.ts`)
```ts
// Fetch with filters
const data = await getProperties({
  listing_type: 'For Sale',
  min_price: 100000,
  max_price: 500000,
  city: 'Phnom Penh',
  sort_by: 'price',
  sort_order: 'asc',
  page: 1,
  per_page: 12
})

// Returns: PaginatedResponse<Property> with { data, total, last_page, ... }
```

**Critical:** All category pages (`/buy`, `/rent`, `/land`, etc.) use `useEffect` to fetch from API. NO hardcoded data in these pages anymore.

### Data Transformation
`transformProperty()` converts Laravel API response to component props:
- `property.id` (number) → `id` (string)  
- `property.formatted_price` → `price` (e.g., "850,000")
- `property.primary_image || images[0]?.url` → `imageUrl`
- `property.area + area_unit` → `area` ("320 sqm")

### API Response Structure
```ts
{
  data: Property[],           // Array of properties
  current_page: number,
  last_page: number,
  total: number,
  per_page: number,
  // ... standard Laravel pagination
}
```

## 📦 Data Models

### Frontend Interface (lib/api.ts)
```ts
interface Property {
  id: number
  title: string
  listing_type: 'For Sale' | 'For Rent'
  property_type: 'House' | 'Apartment' | 'Condo' | 'Villa' | 'Townhouse' | 'Land' | 'Commercial'
  price: string              // Raw number
  formatted_price: string    // "850,000"
  location: string           // Full address
  city: string              // "Phnom Penh"
  district: string | null    // "Chamkarmon"
  bedrooms: number
  bathrooms: number
  area: string               // Number
  area_unit: string          // "sqm"
  features: string[] | null  // ['Pool', 'Garden']
  is_featured: boolean
  primary_image: string | null
  images?: PropertyImage[]
}
```

### Backend Model (Laravel)
**Eloquent Scopes:**
- `available()` - Filters `is_available = true`
- `featured()` - Filters `is_featured = true`
- `forSale()` / `forRent()` - Filters by listing type
- `priceRange($min, $max)` - Price filtering
- `areaRange($min, $max)` - Area filtering

**Auto-computed attributes:**
- `formatted_price` - Number format: "1,250,000"
- `primary_image` - First image with `is_primary = true` or first image

## 🎨 Critical RSC Pattern

**MUST use `'use client'` for:**
- Pages with state: filters, pagination, forms (`app/buy/`, `/rent/`, `/add-property/`)
- Pages with `useEffect`, `useState`, event handlers
- Pages with interactive components (sliders, dropdowns, tabs)
- Any component using browser APIs (window, localStorage, etc.)

**Server components only for:**
- Static pages: `/about`, simple landing sections
- **NOT** for homepage or category pages (they have search/filter state)

**Architecture note:** Most pages in this app require `'use client'` due to API data fetching in `useEffect` and filter state management. The project prioritizes interactivity over SSR for property listings.

## 🎨 Tailwind v4 Critical Rules

**DO:**
```css
/* globals.css */
@import "tailwindcss";

@layer components {
  .btn-primary {
    background-color: rgb(37 99 235);  /* Direct RGB values */
    color: rgb(255 255 255);
  }
}
```

**NEVER:**
- `@tailwind base|components|utilities` (v3 syntax)
- `@apply` directive (removed in v4)
- Traditional `tailwind.config.js` file

**PostCSS config only:**
```js
// postcss.config.mjs
plugins: { "@tailwindcss/postcss": {} }
```

## 🖼️ Image Handling

All images via `next/image` with `fill` prop:
```tsx
<Image 
  src={property.imageUrl} 
  alt={property.title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

**Image sources:**
1. Unsplash URLs (hardcoded or via `lib/unsplash.ts`)
2. Configured in `next.config.ts`: `remotePatterns: [{ hostname: 'images.unsplash.com' }]`

## 🧩 Component Patterns

### Dual View Modes
`PropertyCard.tsx` and `CondoPropertyCard.tsx` support grid/list via `viewMode` prop:
```tsx
<PropertyCard {...property} viewMode="list" />  // Horizontal: 35% image, 65% content
<PropertyCard {...property} viewMode="grid" />  // Vertical card (default)
```

### Icon Strategy
- **lucide-react**: Navigation icons (`Menu`, `X`, `Home`, `Plus`, `ChevronDown`)
- **Font Awesome** (CDN): UI icons (`fa-bed`, `fa-bath`, `fa-map-marker-alt`)
- Loaded via `<link>` in `app/layout.tsx`

### Filter State Pattern
Category pages follow this structure:
```tsx
const [properties, setProperties] = useState<any[]>([])
const [currentPage, setCurrentPage] = useState(1)
const [priceRange, setPriceRange] = useState(3000000)

useEffect(() => {
  async function fetchProperties() {
    const filters = { listing_type: 'For Sale', max_price: priceRange, page: currentPage }
    const data = await getProperties(filters)
    setProperties(data.data.map(transformProperty))
  }
  fetchProperties()
}, [currentPage, priceRange]) // Re-fetch on filter changes
```

## 🗄️ Backend API Endpoints

**Properties:**
- `GET /api/properties` - List with filters (paginated)
- `GET /api/properties/featured` - 9 featured listings
- `GET /api/properties/{id}` - Single property + view counter increment
- `POST /api/properties` - Create (requires auth)

**Projects & News:**
- `GET /api/projects` - New development projects
- `GET /api/projects/featured` - Featured projects
- `GET /api/news` - News articles with categories
- `GET /api/news/latest` - Latest news

**Inquiries:**
- `POST /api/inquiries` - Submit property inquiry (public)

**Auth (Sanctum):**
- `POST /api/register`, `POST /api/login`, `POST /api/logout`
- Protected routes require: `Authorization: Bearer {token}`

See `real-estate-api/routes/api.php` for full route list.

## 📂 Navigation Structure

`components/Navbar.tsx` defines routes:
- Main: Buy, Rent, New Development, Condo, Boreys, Land, Commercial, News
- "More" dropdown: About, Agent, Contact
- Mobile: Burger menu with same structure

**To add new route:**
1. Create page in `app/[name]/page.tsx`
2. Add to `navItems` array in `Navbar.tsx`
3. If category page, copy `app/buy/page.tsx` structure with API integration

## 🔍 Common Tasks

### Adding a New Property Category Page
1. Copy `app/buy/page.tsx` as template (485 lines)
2. Update `getProperties()` filter: `{ listing_type: 'For Rent', property_type: 'Condo' }`
3. Adjust filters in UI (bedrooms, price ranges specific to category)
4. Update metadata: `<title>`, description
5. Add route to `Navbar.tsx`

### Styling Custom Components
Use `.btn-primary`, `.btn-secondary` classes from `globals.css` instead of inline Tailwind.

### Responsive Grid Standard
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

### Loading & Error States
```tsx
{loading && <div className="text-center py-12"><i className="fas fa-spinner fa-spin" /></div>}
{error && <div className="bg-red-50 text-red-600 p-4 rounded">{error}</div>}
{!loading && properties.length === 0 && <p>No properties found</p>}
```

## 🐛 Troubleshooting

**"Failed to load properties" error:**
1. Check Laravel server is running: `php artisan serve`
2. Verify `.env.local` has `NEXT_PUBLIC_API_URL=http://localhost:8000/api`
3. Check browser console for CORS errors
4. Test API directly: `curl http://localhost:8000/api/properties`

**No properties displayed:**
1. Seed database: `php artisan db:seed --class=PropertySeeder`
2. Check data: `php artisan tinker` → `Property::count()`
3. Verify filters aren't too restrictive

**TypeScript errors:**
Run `npm run build` to see compilation errors. Check `lib/api.ts` interfaces match Laravel response.

## 📚 Key Files Reference

**Frontend:**
- `lib/api.ts` - API client with all endpoints
- `app/buy/page.tsx` - Reference category page with full filters
- `components/PropertyCard.tsx` - Reusable property card
- `app/globals.css` - Tailwind v4 config + custom styles
- `postcss.config.mjs` - PostCSS v4 plugin

**Backend:**
- `routes/api.php` - All API endpoints
- `app/Http/Controllers/Api/PropertyController.php` - Property CRUD logic
- `app/Models/Property.php` - Eloquent model with scopes
- `database/seeders/PropertySeeder.php` - 10 sample properties
- `config/cors.php` - CORS config (allows localhost:3000)

## 🎯 TypeScript Configuration

**Type Safety:**
- Strict mode enabled in `tsconfig.json`
- No separate type checking script - validated during `npm run build`
- All API responses typed via interfaces in `lib/api.ts`
- Use `Property`, `Project`, `PaginatedResponse<T>` types consistently

**ESLint:**
- Config in `eslint.config.mjs` (ESLint flat config format)
- Next.js recommended rules applied
- Run `npm run lint` to check before committing

## 🔐 Production Notes

- **CORS:** Update `config/cors.php` to production domains before deploy
- **Auth:** Sanctum tokens for protected routes (favorites, property management)
- **Database:** Switch from SQLite to MySQL/PostgreSQL in production
- **Images:** Consider CDN or storage service (currently Unsplash URLs)
- **Cache:** Add Redis for API response caching
- **Rate Limiting:** Configure in Laravel routes for API endpoints

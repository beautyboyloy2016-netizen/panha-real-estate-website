# Cambodia Real Estate Website

A modern real estate listing platform built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind v4**, powered by a **Laravel 12** backend API.

## 🏗️ Architecture

### Frontend (Next.js 16)
- **Framework:** Next.js 16 with App Router
- **UI:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (PostCSS-based)
- **Icons:** Lucide React + Font Awesome
- **Images:** Next.js Image with Unsplash API

### Backend (Laravel 12)
- **API:** RESTful API with Laravel Sanctum authentication
- **Database:** SQLite (development)
- **Models:** Properties, PropertyImages, Favorites, Inquiries
- **Features:** Filtering, sorting, pagination, search

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- PHP 8.2+
- Composer

### 1. Start Laravel API Backend

```bash
cd c:\laragon\www\real-estate-api
composer install
php artisan migrate
php artisan db:seed --class=PropertySeeder
php artisan serve
```

API runs at: http://localhost:8000

### 2. Start Next.js Frontend

```bash
cd c:\laragon\www\real-estate-website
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

## 📁 Project Structure

```
real-estate-website/
├── app/
│   ├── page.tsx              # Homepage
│   ├── buy/page.tsx          # Properties for sale (API-powered)
│   ├── rent/page.tsx         # Properties for rent (API-powered)
│   ├── condo/page.tsx        # Condo listings
│   ├── boreys/page.tsx       # Borey listings
│   ├── add-property/         # Property submission form
│   └── ...
├── components/
│   ├── PropertyCard.tsx      # Property card (grid/list views)
│   ├── CondoPropertyCard.tsx # Condo-specific card
│   ├── Navbar.tsx            # Main navigation
│   └── ...
├── lib/
│   ├── api.ts                # API client utilities
│   └── unsplash.ts           # Unsplash image integration
└── .env.local                # Environment variables
```

## 🔧 Environment Setup

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

## 🎨 Tech Stack Details

### Tailwind v4 Critical Rules
- Use `@import "tailwindcss"` in `globals.css` (NOT `@tailwind`)
- NO `@apply` directive allowed
- NO traditional `tailwind.config.js`
- PostCSS config only: `@tailwindcss/postcss`

### Component Patterns
- **RSC Pattern:** Most pages use `'use client'` directive for interactivity
- **Dual View Modes:** PropertyCard supports both grid and list layouts
- **Icon Strategy:** Lucide React for navigation, Font Awesome for UI icons

### API Integration
- **Fetch Wrapper:** Type-safe API client in `lib/api.ts`
- **TypeScript Interfaces:** `Property`, `PropertyFilters`, `PaginatedResponse`
- **Error Handling:** Loading states and error boundaries
- **Caching:** `cache: 'no-store'` for fresh data

## 📚 Key Features

✅ Property browsing with advanced filters  
✅ Pagination and sorting  
✅ Grid/List view toggle  
✅ Responsive design (mobile-first)  
✅ Image optimization with Next.js Image  
✅ Type-safe API integration  
✅ Real-time property search  
✅ Category-based navigation  

## 🔗 API Endpoints

### Properties
- `GET /api/properties` - List with filters
- `GET /api/properties/featured` - Featured listings
- `GET /api/properties/{id}` - Single property

### Inquiries
- `POST /api/inquiries` - Submit property inquiry

See `real-estate-api/README.md` for full API documentation.

## 📖 Documentation

- **[API Integration Guide](./API_INTEGRATION_GUIDE.md)** - Complete integration walkthrough
- **[Copilot Instructions](./.github/copilot-instructions.md)** - AI coding agent guidelines
- **[Laravel API Docs](../real-estate-api/README.md)** - Backend API reference

## 🛠️ Development Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🧪 Testing the Integration

1. Start both servers (Laravel + Next.js)
2. Visit http://localhost:3000/buy or http://localhost:3000/rent
3. Test filters: price range, bedrooms, location, area
4. Test sorting: price, newest, area
5. Test pagination: navigate through pages
6. Toggle between grid and list views

## 🐛 Troubleshooting

**"Failed to load properties" error:**
- Ensure Laravel server is running
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Verify CORS settings in Laravel

**No properties displayed:**
- Run: `php artisan db:seed --class=PropertySeeder`
- Check database: `php artisan tinker` → `Property::count()`

**Build errors:**
- Run: `npm run build` to check TypeScript errors
- Verify all imports are correct

## 📦 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Backend (Laravel)
1. Configure production database
2. Update CORS origins
3. Set up queue workers
4. Deploy to server (Laravel Forge, Vapor, etc.)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions welcome! Please read the Copilot instructions for coding guidelines.

---

**Built with ❤️ for Cambodia Real Estate Market**
# realestate-frontent
# panha-real-estate-website

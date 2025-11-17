# mini-e-comm
E-Store — Mini E-Commerce UI (Next.js + TypeScript)  A fully functional mock e-commerce front-end built using Next.js App Router, TypeScript, and Tailwind CSS. This project demonstrates real-world concepts like server-side rendering, client components, dynamic routing, and external API integration using FakeStoreAPI.

# tech stack
Next.js 14 (App Router)
TypeScript
React Server Components
Client Components
Tailwind CSS
FakeStoreAPI (Public API)
Next/Image Optimization
CSS Modules

# Folder Structure
src/
  app/
    page.tsx
    store/
      page.tsx
      product-details/
        [product_id]/
          page.tsx
  components/
    home/
      HeroSection.tsx
      Slider.tsx
      FeaturedProduct.tsx
      RecentlyAdded.tsx
    ProductBox.tsx
    Container.tsx
  styles/
    home/
      Hero.module.css
    product-details/
      ProductDetail.module.css
  library.ts

# API USED
GET https://fakestoreapi.com/products — All products

GET https://fakestoreapi.com/products/{id} — Product details

GET https://fakestoreapi.com/products/categories — List of categories

# What I Learned
Through building this project, I gained hands-on understanding of:

# ✔ Routing in App Router

File-based routing

Nested routes

Dynamic routes ([product_id])

Layout inheritance

# ✔ Server Components vs Client Components

Server components render instantly with no JS bundle

Client components fetch data after hydration

Observed performance differences directly

Understood SSR benefits for SEO

# ✔ Data Fetching

Fetching from third-party APIs on both server & client

Learned about caching, no-store, and fetch behavior

# ✔ Dynamic Routing With Params

Accessing URL parameters inside server components

Fetching the correct product using dynamic ID

# ✔ External Image Optimization

Used Next.js Image component

Configured remote image domains in next.config.js

# ✔ Path Aliases

Used @/components, @/styles, and @/library to avoid complex relative imports.

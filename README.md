# StyleAI Try-On

Build a modern e-commerce web app called "StyleAI" — a clothing store with an AI-powered virtual try-on feature. Users can browse products, upload their photo, and see themselves wearing the clothes using AI image generation.

Tech Stack

React 18 + Vite + TypeScript

Tailwind CSS + shadcn/ui components

React Router for navigation

Backend with authentication, database, and edge functions (use Lovable Cloud / Supabase)

AI image generation via Google Gemini image preview model (google/gemini-3-pro-image-preview)

Pages & Routes

Home (/) — Hero section with bold headline ("Try Before You Buy with AI"), CTA buttons to Shop and Try-On, feature highlights (AI-powered, instant results, realistic fitting), and a preview of trending products.

Shop (/shop) — Grid of products with image, name, price, original price (strikethrough), discount %, rating with stars, and a "Try On" button that routes to /try-on?product=<id>. Add category filters (Shirts, T-Shirts) and sort options.

Try-On (/try-on) — Protected route. Two flows:

Product flow (?product=<id>): clothing is locked to the pre-selected product.

Custom flow: user uploads both their photo AND a clothing image. Layout is two columns: left = upload steps + Generate button, right = result preview with loading state.

Auth (/auth) — Email/password sign-up and sign-in (no email confirmation required for dev). Include Google OAuth.

404 NotFound page.

Core Feature: Virtual Try-On Edge Function

Create a backend edge function virtual-tryon that:

Requires authenticated user (validates JWT)

Accepts userImageBase64 and clothImageBase64 (validate they're images < 10MB)

Calls the AI gateway with a detailed prompt that instructs the model to: detect the person's pose, shoulder width, and torso; place the clothing precisely; preserve the original face, hair, hands, skin tone, background, and accessories; only replace torso clothing; apply realistic fabric folds, shadows, and lighting

Handles 402 (credits exhausted) and 429 (rate limit) gracefully

Returns { resultImage: <base64> }

Sample Products (6 items)

Dark formal shirt, beige waffle shirt, yellow t-shirt, black casual shirt, red crew-neck t-shirt, vintage denim shirt — each with price, original price, rating, reviews, and AI-generated product images on plain backgrounds.

Design System

Modern, premium fashion-store aesthetic

Use semantic Tailwind tokens in index.css (HSL only) — never hardcoded colors in components

Define a hero gradient (bg-hero-gradient) used on primary CTAs

Display font for headings, clean sans-serif for body

Soft shadows, rounded corners (rounded-xl), generous spacing

Responsive: mobile-first, works great at all breakpoints

Sticky top Navbar with logo, links (Home, Shop, Try-On), and auth state (Sign In / Sign Out)

Components to Create

Navbar, ProtectedRoute, ProductCard

TryOnUpload (drag-and-drop user photo upload with preview + remove)

TryOnResult (shows loading spinner during processing, result image with download button when done)

useAuth hook + AuthProvider context

UX Details

Toast notifications (sonner) for success/error states

Loading spinners during AI processing

Clear step labels ("Step 1: Your Photo", "Step 2: Select Clothing")

Reset button to start over

Lock icon on pre-selected product to indicate it can't be changed

Friendly error messages for credit/quota issues

Build it clean, production-ready, and visually polished.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://styleai3.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4b2d91f4-43b8-486c-9fa9-6de394eedf4e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

# Saree Elegance - Premium Saree E-Commerce Website

A production-ready, visually stunning, mobile-first website for a premium saree business built with Next.js 15+, TypeScript, Tailwind CSS, and Firebase.

## 🚀 Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **Backend & CMS:** Firebase (Firestore, Storage, Auth)
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Image Handling:** Next/Image
- **Deployment:** Vercel

## ✨ Features

### Current (Phase 1)
- 🏠 **Home Page** - Hero section, categories, new arrivals, best sellers, testimonials, Instagram gallery
- 🛍️ **Product Catalog** - Filter by category, fabric, occasion, price range
- 🔍 **Product Search** - Search products by name, description, tags
- 📄 **Product Detail Page** - Image gallery, specifications, WhatsApp inquiry
- 📞 **Contact Page** - Contact form, WhatsApp integration, social links
- 👤 **About Page** - Brand story, values, stats
- 🔐 **Admin Dashboard** - Login, product management, inquiry management
- 📱 **Fully Responsive** - Mobile-first design
- ⚡ **Performance Optimized** - SSR, ISR, lazy loading
- 🔍 **SEO Optimized** - Meta tags, Open Graph, JSON-LD ready
- 🎨 **Premium Design** - Luxury Indian fashion aesthetic

### Coming (Phase 2)
- 🛒 Shopping Cart & Checkout
- 💳 Razorpay Integration
- 👥 User Authentication & Accounts
- ❤️ Wishlist
- ⭐ Product Reviews & Ratings
- 📦 Order Tracking
- 🏷️ Coupons & Discounts
- 📱 PWA Support
- 🌐 Multi-language Support
- 💱 Multi-currency Support

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account (for backend features)

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd saree-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

Fill in your Firebase credentials and business information in `.env.local`:
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Business Configuration
NEXT_PUBLIC_BUSINESS_NAME=Your Brand Name
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_PHONE_NUMBER=+919876543210
NEXT_PUBLIC_EMAIL=contact@yourbrand.com
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open in browser**
Visit [http://localhost:3000](http://localhost:3000)

## 🔥 Firebase Setup

1. **Create a Firebase project** at [console.firebase.google.com](https://console.firebase.google.com)

2. **Enable Firestore Database**
   - Go to Firestore → Create database
   - Choose "Start in test mode" for development

3. **Enable Authentication**
   - Go to Authentication → Sign-in method
   - Enable "Email/Password"

4. **Set up Storage**
   - Go to Storage → Get started
   - Set up security rules for development

5. **Add your web app** in Project Settings → General → Add app

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access for products and categories
    match /products/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /categories/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    // Authenticated write for inquiries
    match /inquiries/{document} {
      allow read: if request.auth != null;
      allow create: if true;
    }
    // Admin only
    match /settings/{document} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles + Tailwind
│   ├── shop/               # Shop/Product Listing
│   ├── product/[slug]/     # Product Detail
│   ├── about/              # About Us
│   ├── contact/            # Contact Page
│   └── admin/              # Admin Dashboard
│       ├── page.tsx        # Dashboard
│       ├── login/          # Admin Login
│       ├── products/       # Product Management
│       ├── inquiries/      # Inquiry Management
│       └── settings/       # Store Settings
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── products/           # ProductCard, etc.
│   └── ui/                 # shadcn/ui components
├── data/
│   └── sample-products.ts  # Product seed data
├── lib/
│   ├── constants.ts        # Site configuration
│   ├── firebase.ts         # Firebase setup
│   └── utils.ts            # Utility functions
└── types/
    └── index.ts            # TypeScript types
```

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Add environment variables from `.env.local`
   - Deploy

3. **Custom Domain** (Optional)
   - Go to Vercel project → Domains
   - Add your custom domain
   - Update DNS settings

### Environment Variables for Production

Add these in Vercel project settings:
```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXX (optional)
NEXT_PUBLIC_META_PIXEL_ID=XXXXXXXXX (optional)
```

## 🎨 Customization

### Branding
Edit `src/lib/constants.ts` to update:
- Business name, tagline, description
- Contact information
- Navigation items
- Social media links

### Styling
Edit `src/app/globals.css` to customize:
- Color palette (primary, secondary, accent)
- Typography
- Shadows and animations

### Products
Edit `src/data/sample-products.ts` to add or modify products.
Replace sample data with Firebase data in production.

## 📈 Performance

- Lighthouse Score: 95+ target
- Server-side rendering for SEO
- Image optimization with Next/Image
- Lazy loading for off-screen content
- Code splitting with Next.js dynamic imports
- ISR for product pages

## 🔒 Security

- Protected admin routes with Firebase Auth
- Input validation with Zod
- Environment variables for sensitive data
- Firestore security rules
- HTTPS enforced

## 📊 SEO

- Dynamic metadata for all pages
- Open Graph tags for social sharing
- Twitter cards
- Product schema.org markup ready
- Sitemap.xml generation ready
- Robots.txt configuration

## 🔄 Phase 2 - E-Commerce Roadmap

### Shopping Features
- [ ] Shopping Cart (context/redux)
- [ ] Checkout Flow (address, shipping, payment)
- [ ] Razorpay Payment Integration
- [ ] Order Management
- [ ] Wishlist Functionality
- [ ] Coupon/Discount System

### User Features
- [ ] User Registration & Login
- [ ] Address Management
- [ ] Order History
- [ ] Product Reviews & Ratings
- [ ] Size Guide

### Business Features
- [ ] Inventory Management
- [ ] Shipping Tracking
- [ ] Multi-vendor Support
- [ ] Advanced Analytics
- [ ] Email Notifications

### Technical Improvements
- [ ] PWA Support
- [ ] Multi-language Support
- [ ] Multi-currency Support
- [ ] Advanced Caching
- [ ] CDN Optimization

## 🧩 Future Migration Options

The architecture is designed for easy migration to:
- **Shopify** - Via Storefront API
- **Medusa** - Open-source headless commerce
- **Custom Backend** - Any REST/GraphQL API

## 📄 License

This project is licensed under the MIT License.

## 🤝 Support

For support, email: contact@sareeelegance.com
Or reach out via WhatsApp: +91 98765 43210

---

Built with ❤️ for saree lovers everywhere.
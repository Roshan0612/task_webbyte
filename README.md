# WhatBytes - E-Commerce Product Listing

A modern, responsive e-commerce web application built with Next.js, React, Tailwind CSS, and Zustand state management.

## 🚀 Features

- **Product Listing Page**: Browse products with responsive grid layout (3 columns desktop, 2 tablet, 1 mobile)
- **Advanced Filtering**: Filter by category, price range, and search functionality
- **Product Detail Page**: Detailed product information with images, descriptions, and ratings
- **Shopping Cart**: Add to cart, update quantities, and manage items with localStorage persistence
- **Responsive Design**: Fully responsive UI that works on all device sizes
- **Modern UI**: Built with Tailwind CSS and Lucide React icons

## 📋 Pages

### 1. Home Page (`/`)
- Product grid with filtering sidebar
- Category and price range filters
- Search functionality
- Product cards with ratings and quick add-to-cart

### 2. Product Detail Page (`/product/[id]`)
- Large product image
- Complete product information
- Quantity selector
- Add to cart functionality
- Additional product features and shipping information

### 3. Cart Page (`/cart`)
- List of cart items
- Quantity management
- Item removal
- Order summary with shipping calculations
- Free shipping over $50

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **React**: 18.2.0
- **Styling**: Tailwind CSS
- **State Management**: Zustand with localStorage persistence
- **Icons**: Lucide React
- **Language**: TypeScript

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd whatbytes-ecommerce

# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

## 🚀 Deployment

This project is ready to be deployed on [Vercel](https://vercel.com).

```bash
# Deploy to Vercel
npm run build
vercel
```

## 📂 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page with product listing
│   ├── cart/
│   │   └── page.tsx          # Shopping cart page
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx      # Product detail page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer
│   ├── ProductCard.tsx       # Product card component
│   └── Filters.tsx           # Filter sidebar
├── data/
│   └── products.ts           # Product data and constants
└── store/
    └── cartStore.ts          # Zustand cart store
```

## 🎨 Key Features Implementation

### Filtering Logic
- **Category Filter**: Radio button filter for product categories
- **Price Range**: Predefined price range options
- **Search**: Real-time search across title, description, and category

### State Management
- **Zustand Store**: Client-side cart state with localStorage persistence
- **Cart Operations**: Add, remove, update quantity, clear cart
- **Calculations**: Total price, item count, shipping calculations

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Responsive grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Sticky header and sidebar for better UX

## 📝 Git Commit Strategy

The project follows feature-based commits:
- Initial setup and configuration
- Header and footer components
- Product listing and filtering
- Product detail page
- Shopping cart implementation
- Styling and responsive design
- Final refinements and optimizations

## 📄 License

MIT

## 🤝 Support

For questions or issues, please open an issue on GitHub.

---

**Built with ❤️ using Next.js**

# Ttech SOLUTIONS - Official Website  

> **Think. Transform. Trust.**  
> Enterprise-grade software development, SaaS platforms, and digital solutions.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]() 
[![License](https://img.shields.io/badge/license-Proprietary-blue)]()
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript)]()
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite)]()

---

## Interactive website

Use Node.js 22.12 or newer. The project was tested with Node.js 24. Unzip the project and run these commands from the folder containing `package.json`.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To check the production version with the inquiry and chat endpoints, run the following in a POSIX shell after stopping the development server.

```sh
npm run lint
npm run build
NODE_ENV=production npm start
```

### Content and media

- The Blue Glass logo is in `public/studio/blue-glass.webp` with the original PNG in `brand/`. The earlier logo demo in `brand/Ttech-Logo.html` is separate. The larger cup's animated paths align with `public/studio/ttech.webp`. Adjust them if you change the illustration. Both versions honor reduced motion preferences.

- Edit the three rotating headlines and links in `src/components/HeroSection.tsx` and the stacked service cards, process and FAQ selection in `src/pages/HomePage.tsx`.
- The case studies in `src/data/projects.ts` supply the product menu, project carousel and portfolio. The 22-second silent video in `public/studio/showreel.mp4` is a separate export. Replace that file when changing the reel.
- The generated glass artwork and the Simple Icons technology marks live in `public/studio/`. The DM Sans and Manrope fonts come from Fontsource and load locally.
- Edit the service pages in `src/data/landingPages.ts`. Check the estimates in `src/components/ProjectEstimatorSection.tsx` against your current rates before publishing. The new mobile option uses your listed $5,000 starting price and 6–10 week timeline, with the existing feature and urgency calculations.

### Hosting and leads

- A production build creates 18 pre-rendered routes under `dist/`. Run the Node server or the included Cloudflare Worker to handle form submissions and chat. Serving the static folder alone omits those API routes.
- The Node server writes confirmed inquiries to `data/inquiries.jsonl`. Use persistent storage and keep that folder private. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `INQUIRY_TO` on the server to email inquiries.
- On Cloudflare, configure the notification secrets described in `worker/index.ts` for Resend or Telegram. The Worker has no local inquiry file. Keep private keys out of the client bundle.
- Without a Gemini API key, chat uses the included Ttech advisor. The booking link uses WhatsApp unless you provide `VITE_BOOKING_URL`. Analytics and its consent prompt stay off unless you set `VITE_GA_MEASUREMENT_ID`. Rebuild after changing any Vite variables.
- See `env.example` for the optional integration settings. Test the live notification channel with your own contact details before taking real inquiries.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Development](#-development)
- [Building](#-building-for-production)
- [Deployment](#-deployment)
- [SEO & Performance](#-seo--performance)
- [Environment Variables](#-environment-variables)
- [Scripts](#-available-scripts)
- [Contact](#-contact)

---

## ✨ Features

### Core Features
- 🎨 **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 📱 **Mobile-First** - Fully responsive across all devices
- ⚡ **High Performance** - Fast loading times, optimized assets
- 🔍 **SEO Optimized** - Complete SEO implementation with structured data
- ♿ **Accessible** - WCAG compliant, keyboard navigation
- 🎯 **Conversion Focused** - Strategic CTAs and user journeys

### Pages
- **Home** - Hero section, stats, process overview, testimonials
- **Services** - Service showcase, tech stack, project estimator, FAQ
- **Work** - Portfolio, case studies, client testimonials
- **Contact** - Smart inquiry form with WhatsApp & Email integration
- **404** - Custom error page with navigation

### Integrations
- ✅ WhatsApp Business Integration
- ✅ Firebase Firestore (inquiry storage)
- ✅ Email Contact (mailto: links)
- ✅ Social Media Links (Facebook, Instagram, X)
- ✅ Google Fonts
- ✅ Confetti Animations

---

## 🛠 Tech Stack

### Frontend
- **React 19** - Latest React with concurrent features
- **TypeScript 7** - Type-safe code
- **Vite 8** - Lightning-fast build tool
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router 6** - Client-side routing
- **Lucide React** - Beautiful icons

### SEO & Meta
- **React Helmet Async** - Dynamic meta tags
- **Structured Data** - Schema.org JSON-LD
- **Open Graph** - Social sharing optimization
- **Sitemap & Robots.txt** - Search engine configuration

### Backend/Services
- **Firebase** - Firestore database
- **Express.js** - API server (server.ts)
- **Gemini AI** - AI-powered features

---

## 📁 Project Structure

```
Ttech-main/
├── public/                 # Static assets
│   ├── favicon.svg        # Site favicon
│   ├── og-image.svg       # Social sharing image
│   ├── robots.txt         # Search engine rules
│   └── sitemap.xml        # SEO sitemap
│
├── src/
│   ├── components/        # React components
│   │   ├── SEO.tsx              # SEO meta tags
│   │   ├── StructuredData.tsx   # JSON-LD schema
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── InquirySection.tsx   # Contact form
│   │   └── ...
│   │
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── WorkPage.tsx
│   │   ├── ContactPage.tsx
│   │   └── NotFoundPage.tsx     # 404 page
│   │
│   ├── context/           # React context
│   │   └── ThemeContext.tsx
│   │
│   ├── lib/               # Utilities & config
│   │   ├── firebase.ts
│   │   └── firebaseConfig.ts
│   │
│   ├── utils/             # Helper functions
│   │   └── lazyLoad.ts
│   │
│   ├── types.ts           # TypeScript types
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
│
├── dist/                  # Production build output
├── node_modules/          # Dependencies
│
├── .env.example           # Environment variables template
├── .env.production.example
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite config
├── DEPLOYMENT.md          # Deployment guide
└── README.md              # This file
```

---

## 💻 Development

### Start Development Server

```bash
npm run dev
```

Server starts at `http://localhost:3000`

Features:
- ⚡ Hot Module Replacement (HMR)
- 🔄 Auto-reload on file changes
- 🐛 Source maps for debugging

### Code Quality

```bash
# Type checking
npm run lint

# Build test
npm run build
```

---

## 🏗 Building for Production

### Standard Build

```bash
npm run build
```

Output: `/dist` folder

### Build Statistics

```
- HTML: ~7 KB (2 KB gzipped)
- CSS: ~117 KB (17 KB gzipped)
- JavaScript: ~1 MB (318 KB gzipped)
```

### Preview Production Build

```bash
npm run preview
```

---

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guide.

### Quick Deploy

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Firebase
```bash
npm run build
firebase deploy --only hosting
```

### Pre-Deployment Checklist

- [ ] Update domain in `public/robots.txt`
- [ ] Update domain in `public/sitemap.xml`
- [ ] Update domain in `src/components/SEO.tsx`
- [ ] Update domain in `src/components/StructuredData.tsx`
- [ ] Configure environment variables
- [ ] Test production build locally
- [ ] Verify all links work
- [ ] Test mobile responsiveness

---

## 🔍 SEO & Performance

### SEO Features
✅ Dynamic page titles  
✅ Meta descriptions  
✅ Canonical URLs  
✅ Open Graph tags  
✅ Twitter Cards  
✅ Structured data (JSON-LD)  
✅ XML sitemap  
✅ robots.txt  
✅ Favicon  
✅ Custom 404 page  

### Performance Optimizations
✅ Code splitting (Vite)  
✅ Asset minification  
✅ CSS purging (Tailwind)  
✅ Lazy loading support  
✅ Preconnect to external resources  
✅ Efficient animations  

### Lighthouse Scores (Target)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## 🔐 Environment Variables

### Development (.env)

```env
# Firebase (Demo mode - optional)
VITE_FIREBASE_API_KEY=demo-key
VITE_FIREBASE_PROJECT_ID=demo-project
```

### Production (.env.production)

Required variables:

```env
# Site
VITE_SITE_URL=https://yourdomain.com

# Firebase
VITE_FIREBASE_API_KEY=your-key
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_AUTH_DOMAIN=your-domain
VITE_FIRESTORE_DATABASE_ID=your-db
VITE_FIREBASE_STORAGE_BUCKET=your-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender

# Gemini AI (Optional)
GEMINI_API_KEY=your-gemini-key
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run TypeScript type check |
| `npm run clean` | Remove dist folder |

---

## 🎨 Customization

### Colors

Main brand colors in Tailwind CSS:

```css
Primary Blue: #2563EB
Light Blue: #3B82F6
Cyan: #60A5FA
Background: #F8FBFF
Text Dark: #0B1220
Text Gray: #475569
```

### Fonts

```css
Primary: Inter, Plus Jakarta Sans
Display: Manrope
Mono: JetBrains Mono
```

### Components

All components are in `/src/components/`:
- Fully typed with TypeScript
- Self-contained and reusable
- Follow existing patterns when adding new ones

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Contact form submits
- [ ] WhatsApp button opens correctly
- [ ] Email button opens correctly
- [ ] All social links work
- [ ] Mobile responsive
- [ ] 404 page displays on invalid URL
- [ ] Favicon appears in browser tab

### Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📞 Contact

**Ttech SOLUTIONS**

- **Email:** teatech.solutionz@gmail.com
- **WhatsApp:** +92 348 9763998
- **Website:** https://yourdomain.com (update after deployment)

**Social Media:**
- Facebook: https://facebook.com/Ttechsolutionz
- Instagram: https://instagram.com/TtechSolutionz
- X (Twitter): https://x.com/TtechSolutionz

---

## 📄 License

**Proprietary** - © 2026 Ttech SOLUTIONS. All rights reserved.

This code is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

---

## 🙏 Acknowledgments

- Design: Ttech Solutions Design Team
- Development: Ttech Solutions Engineering Team
- Icons: Lucide React
- Animations: Framer Motion
- Fonts: Google Fonts

---

## 📝 Changelog

### Version 1.0.0 (October 2026)
- ✅ Initial production release
- ✅ Complete SEO implementation
- ✅ Performance optimizations
- ✅ WhatsApp & Email integration
- ✅ Custom 404 page
- ✅ Structured data
- ✅ Social sharing optimization
- ✅ Production-ready build

---

## 🚦 Status

**Current Version:** 1.0.0  
**Build Status:** ✅ Passing  
**Deployment Status:** Ready for Production  
**Last Updated:** October 4, 2026

---

**Made with ❤️ by Ttech SOLUTIONS**  
*Think. Transform. Trust.*

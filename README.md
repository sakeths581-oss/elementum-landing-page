# Elementum — Landing Page

A clean, Figma-faithful React landing page for **Elementum** built with React + Vite + CSS.

## ✨ Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Sticky header with brand logo, nav links, mobile hamburger |
| 2 | **Hero** | Bold headline with highlight words, floating circular avatars, decorative SVG curves |
| 3 | **Features** | About (circular team image + read-more) + Progress (circular image + red dashed curve) |
| 4 | **Offer** | Numbered service list with arrow buttons — Collaborative, Talk, Piloting |
| 5 | **Testimonials** | 3-column card grid with floating avatars and soft green circle backdrop |
| 6 | **Newsletter** | Soft-green background, email input + subscribe, privacy note |
| 7 | **Footer** | Dark footer with brand, 3 link columns, social icons, legal row |

## 🎨 Design Tokens

| Token | Value |
|-------|-------|
| Font (display) | Playfair Display |
| Font (body) | DM Sans |
| Primary green | `#b5d5a8` |
| Accent red | `#e8453c` |
| Accent purple | `#7c5cbf` |
| Background | `#ffffff` |

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📦 Deploy to Vercel

### Option A — Vercel CLI

```bash
# Install Vercel CLI (once)
npm i -g vercel

# Deploy from project root
vercel

# Follow prompts:
#   - Framework: Vite
#   - Build command: npm run build
#   - Output directory: dist

# Production deploy
vercel --prod
```

### Option B — Vercel Dashboard (no CLI)

1. Push this repo to GitHub / GitLab / Bitbucket
2. Visit [vercel.com/new](https://vercel.com/new) and import your repository
3. Vercel auto-detects Vite — click **Deploy**
4. Your site is live in ~60 seconds 🎉

### Environment variables
No `.env` variables are required for this project.

## 📁 Project Structure

```
elementum/
├── index.html
├── vite.config.js
├── vercel.json           ← SPA rewrite rules
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css             ← design tokens + global styles
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── Features.jsx / .css
        ├── Offer.jsx / .css
        ├── Testimonials.jsx / .css
        ├── Newsletter.jsx / .css
        └── Footer.jsx / .css
```

## 🖼 Image Sources

- Team/progress images: [Unsplash](https://unsplash.com) (no key required, embedded via CDN)
- Avatar illustrations: [DiceBear Personas](https://www.dicebear.com/) API (free, no key)

---

Made with ❤️ for Elementum.

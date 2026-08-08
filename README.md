# Darkline Arts Tattoo

A single-page website for Darkline Arts Tattoo studio in Upland, CA. Built with React, TypeScript, Vite, and Tailwind CSS.

**Live site:** [darkline-arts-tattoo-site](https://yourusername.github.io/darkline-arts-tattoo-site/)

## Features

- Dark-themed responsive design (mobile-first, 320px–2560px)
- Portfolio gallery with artist filtering and Load More pagination
- Multi-step scheduling consultation form with validation
- Contact form with inline validation (blur + submit)
- Form submissions via Web3Forms API
- Google Maps embed with graceful fallback
- Smooth scroll navigation with active section tracking
- WCAG 2.1 AA color contrast compliance

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build:** Vite 6
- **Styling:** Tailwind CSS 3
- **Testing:** Vitest + React Testing Library + fast-check (property-based)
- **Deployment:** GitHub Pages via GitHub Actions

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env.local` file in the project root:

```
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

Get your access key from [web3forms.com](https://web3forms.com/).

## Project Structure

```
src/
├── components/
│   ├── contact/         # Contact form section
│   ├── portfolio/       # Portfolio gallery with filtering
│   ├── scheduling/      # Multi-step booking form
│   ├── Footer.tsx       # Footer with map + social links
│   ├── HeroSection.tsx  # Hero branding section
│   └── Navbar.tsx       # Responsive navigation
├── data/
│   └── portfolio.json   # Artist and artwork data
├── types/
│   └── index.ts         # Shared TypeScript interfaces
├── utils/
│   └── validation.ts    # Form validation utilities
├── App.tsx              # Main layout assembly
├── index.css            # Tailwind directives + global styles
└── main.tsx             # React entry point
```

## Deployment

The site auto-deploys to GitHub Pages on push to `main` via the workflow in `.github/workflows/deploy.yml`.

**Setup:**
1. Enable GitHub Pages in repo settings (source: GitHub Actions)
2. Add `WEB3FORMS_KEY` to repository secrets

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| primary-bg | `#0F0F11` | Main background |
| secondary-bg | `#000000` | Hero, footer background |
| charcoal | `#1A1A1D` | Cards, navbar |
| charcoal-light | `#2C2C2E` | Borders, inactive elements |
| gold | `#D4AF37` | Accents, headings, CTAs |
| crimson | `#DC143C` | Errors, required markers |

## License

All rights reserved. © 2025 Darkline Arts Tattoo.

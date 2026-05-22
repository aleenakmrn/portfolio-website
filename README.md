# Aleena Kamran's Portfolio Website

A modern, accessible portfolio website showcasing UX/UI design work with a cute Y2K-inspired aesthetic.

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes (Dark/Light mode)
- **Icons**: Lucide React

## Features

✨ **Modern Design**
- Y2K-inspired aesthetic with soft gradients and glassmorphism
- Smooth animations and micro-interactions
- Dark/light mode toggle
- Responsive design (mobile-first)

♿ **Accessibility**
- WCAG AA contrast compliance
- Semantic HTML
- Keyboard navigation support
- Accessible animations (prefers-reduced-motion)
- Focus indicators

🚀 **Performance**
- Optimized for Core Web Vitals
- Image optimization
- Code splitting
- SEO-friendly

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── work/              # Work/Projects page
│   └── case-studies/      # Individual case study pages
│       ├── blank/
│       └── otter-wise/
├── components/            # Reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Button.tsx
│   ├── ProjectCard.tsx
│   ├── CaseStudySection.tsx
│   ├── Timeline.tsx
│   ├── ScrollProgress.tsx
│   └── AnimatedBlobs.tsx
├── lib/                   # Utilities and helpers
│   ├── metadata.ts
│   └── utils.ts
├── styles/               # Global styles
│   └── globals.css
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── next.config.js        # Next.js configuration
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
npm run build
npm start
```

## Pages

- **Home** (`/`) - Hero section with featured projects
- **About** (`/about`) - Bio, timeline, skills, and interests
- **Work** (`/work`) - Grid of all projects
- **Case Study: BLANK** (`/case-studies/blank`) - Chrome extension for executive dysfunction
- **Case Study: Otter Wise** (`/case-studies/otter-wise`) - Romance scam prevention platform

## Design System

### Colors
- **Lavender**: `#CDB4FF` (primary accent)
- **Baby Pink**: `#FFB7D5` (secondary accent)
- **Soft Blue**: `#BDE0FE` (tertiary accent)
- **Cream**: `#fffbf5` (light background)
- **Dark Gray**: `#2d2d2d` (dark mode text)

### Typography
- **Font**: Inter and Satoshi (sans-serif)
- **Hierarchy**: Large bold headings, clear visual weight

### Animations
- Fade-up on scroll
- Subtle parallax
- Smooth hover transitions
- Floating blobs
- Staggered reveals

## Customization

### Update Your Information
Edit `lib/metadata.ts` with your own:
- Name and title
- Email and contact info
- Social media links
- Site URL

### Modify Case Studies
- Update content in `/app/case-studies/[project]/page.tsx`
- Replace placeholder images
- Adjust colors using Tailwind classes

### Change Colors
Update the color palette in `tailwind.config.ts`:
```ts
colors: {
  lavender: { /* custom shades */ },
  'baby-pink': { /* custom shades */ },
  // ...
}
```

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub, then:
# 1. Visit vercel.com
# 2. Import your repository
# 3. Click Deploy
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Accessibility

This site follows WCAG 2.1 Level AA guidelines:
- ✅ Color contrast (minimum 4.5:1)
- ✅ Keyboard navigation
- ✅ Semantic HTML
- ✅ ARIA labels where needed
- ✅ Focus indicators
- ✅ Reduced motion support

## Performance

- Lighthouse scores: 95+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## License

© 2024 Aleena Kamran. All rights reserved.

## Questions?

Have questions about the design or code? Feel free to reach out at hello@aleenakamran.com

---

Built with care using Next.js, TypeScript, Tailwind CSS, and Framer Motion.
# portfolio-website

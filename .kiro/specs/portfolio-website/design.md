# Design Document

## Overview

This document outlines the technical design for a modern portfolio website built with Next.js 14 (App Router), React 18, TypeScript, and Tailwind CSS. The portfolio will feature a single-page application with smooth scroll navigation, contemporary animations using Framer Motion, and a responsive design system that adapts seamlessly across all device sizes.

The design emphasizes performance through Next.js optimizations, accessibility through semantic HTML and ARIA attributes, and maintainability through component-based architecture and TypeScript type safety.

## Architecture

### Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 3.x with custom configuration
- **Animations:** Framer Motion 11.x
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Inter for body, Space Grotesk for headings)
- **Deployment:** Vercel (optimized for Next.js)

### Project Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page (main portfolio)
│   ├── blog/
│   │   ├── page.tsx              # Blog listing page
│   │   └── [slug]/
│   │       └── page.tsx          # Individual blog post page
│   └── globals.css               # Global styles and Tailwind imports
├── components/
│   ├── Hero.tsx                  # Hero section component
│   ├── Navigation.tsx            # Navigation bar component
│   ├── Resume.tsx                # Resume section component
│   ├── Projects.tsx              # Projects section component
│   ├── Blog.tsx                  # Blog section component
│   ├── Contact.tsx               # Contact section component
│   ├── ProjectCard.tsx           # Reusable project card
│   ├── BlogCard.tsx              # Reusable blog card
│   ├── SkillBadge.tsx           # Reusable skill badge
│   └── AnimatedSection.tsx       # Wrapper for scroll animations
├── lib/
│   ├── blog-data.ts             # Blog posts data
│   ├── projects-data.ts         # Projects data
│   └── utils.ts                 # Utility functions
├── types/
│   └── index.ts                 # TypeScript type definitions
├── public/
│   └── images/                  # Static images
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## Components and Interfaces

### 1. Navigation Component

**Purpose:** Fixed navigation bar with smooth scroll links and mobile hamburger menu.

**Props Interface:**
```typescript
interface NavigationProps {
  activeSection?: string;
}
```

**Features:**
- Fixed position with backdrop blur effect
- Smooth scroll to sections using `scrollIntoView`
- Active section highlighting based on scroll position
- Mobile hamburger menu with slide-in animation
- Logo/name on the left, nav links on the right

**Styling:**
- Background: `bg-white/80 dark:bg-gray-900/80` with `backdrop-blur-md`
- Height: 64px on desktop, 56px on mobile
- Z-index: 50 to stay above content
- Border bottom: subtle border for depth

### 2. Hero Component

**Purpose:** Eye-catching introduction with name, title, and call-to-action buttons.

**Props Interface:**
```typescript
interface HeroProps {
  name: string;
  title: string;
  description: string;
}
```

**Features:**
- Full viewport height with centered content
- Animated gradient background
- Typewriter effect for title
- Staggered fade-in animations for text elements
- CTA buttons: "View Resume" and "Contact Me"
- Floating animation for profile image/avatar

**Styling:**
- Background: Animated gradient (`bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500`)
- Typography: Large heading (text-5xl md:text-7xl), subtitle (text-xl md:text-2xl)
- Buttons: Primary (solid) and secondary (outline) with hover effects

### 3. Resume Component

**Purpose:** Comprehensive display of education, skills, experience, and certifications.

**Props Interface:**
```typescript
interface ResumeProps {
  education: Education[];
  skills: SkillCategory[];
  objective: string;
  internships: Internship[];
  certificates: Certificate[];
  workshops: Workshop[];
}

interface Education {
  institution: string;
  location: string;
  degree?: string;
  cgpa?: number;
  percentage?: number;
  period: string;
}

interface SkillCategory {
  category: string;
  skills: string[];
}

interface Certificate {
  name: string;
  issuer: string;
  year?: string;
}
```

**Features:**
- Grid layout for different sections (2 columns on desktop, 1 on mobile)
- Timeline-style education display
- Skill badges with hover effects
- Card-based certificate display
- Scroll-triggered animations for each section

**Styling:**
- Section padding: py-20 md:py-32
- Cards: `bg-white dark:bg-gray-800` with shadow and rounded corners
- Skill badges: Pill-shaped with gradient backgrounds
- Typography: Clear hierarchy with section headings (text-3xl md:text-4xl)

### 4. Projects Component

**Purpose:** Showcase portfolio projects with descriptions and technologies.

**Props Interface:**
```typescript
interface ProjectsProps {
  projects: Project[];
}

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  repoUrl?: string;
  image?: string;
}
```

**Features:**
- Grid layout (3 columns on desktop, 2 on tablet, 1 on mobile)
- Project cards with hover lift effect
- Technology badges
- Feature list with bullet points
- Optional demo/repo links with icons
- Staggered entrance animations

**Styling:**
- Cards: White background with hover shadow elevation
- Hover effect: `transform: translateY(-8px)` with shadow increase
- Technology badges: Small pills with color coding
- Images: Aspect ratio 16:9 with object-fit cover

### 5. Blog Component

**Purpose:** Display blog posts with filtering and navigation to individual posts.

**Props Interface:**
```typescript
interface BlogProps {
  posts: BlogPost[];
  categories: string[];
}

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
}
```

**Features:**
- Category filter buttons (All, Web Development, Machine Learning, etc.)
- Grid layout for blog cards (2 columns on desktop, 1 on mobile)
- Date formatting and read time display
- Excerpt truncation (150 characters)
- Smooth filter transitions with Framer Motion AnimatePresence
- "Read More" link to individual post pages

**Styling:**
- Filter buttons: Pill-shaped with active state highlighting
- Cards: Similar to project cards with hover effects
- Date/category: Small text with muted colors
- Read more link: Underline on hover with arrow icon

### 6. Contact Component

**Purpose:** Display contact information and social links.

**Props Interface:**
```typescript
interface ContactProps {
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
}
```

**Features:**
- Centered layout with contact cards
- Icon + text for each contact method
- Clickable links with appropriate protocols (mailto:, tel:, https://)
- Hover animations on contact cards
- Social media icons with brand colors

**Styling:**
- Cards: Large, centered with icon on top
- Icons: 48px size with gradient backgrounds
- Hover effect: Scale up slightly with color transition
- Background: Subtle gradient or pattern

### 7. AnimatedSection Component

**Purpose:** Reusable wrapper for scroll-triggered animations.

**Props Interface:**
```typescript
interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}
```

**Features:**
- Uses Framer Motion's `motion.div` with `whileInView`
- Fade-in and slide-up animation
- Configurable delay for staggered effects
- Respects `prefers-reduced-motion`

**Animation:**
```typescript
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6, delay }}
viewport={{ once: true, margin: "-100px" }}
```

## Data Models

### Blog Post Data Structure

Blog posts will be stored as TypeScript objects in `lib/blog-data.ts` for this initial implementation. Future enhancement could use MDX files or a CMS.

```typescript
export const blogPosts: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 14",
    excerpt: "Learn how to build modern web applications with Next.js 14 and the App Router.",
    content: "Full markdown content here...",
    date: "2024-01-15",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript"],
    readTime: "5 min read"
  },
  // More posts...
];
```

### Projects Data Structure

```typescript
export const projects: Project[] = [
  {
    id: "virtual-try-on",
    title: "Virtual Try-On",
    description: "A platform to predict the size of individuals with 3D model implementation for clothing try-on.",
    technologies: ["3D Modeling", "Computer Vision", "React", "Three.js"],
    features: [
      "3D body scanning and measurement",
      "Real-time clothing visualization",
      "Size recommendation algorithm"
    ],
    image: "/images/virtual-try-on.jpg"
  },
  // More projects...
];
```

## Color Scheme

### Primary Palette

- **Primary Blue:** `#3B82F6` (blue-500)
- **Primary Purple:** `#8B5CF6` (purple-500)
- **Accent Teal:** `#14B8A6` (teal-500)

### Semantic Colors

- **Success:** `#10B981` (green-500)
- **Warning:** `#F59E0B` (amber-500)
- **Error:** `#EF4444` (red-500)

### Neutral Palette

- **Background Light:** `#FFFFFF`
- **Background Dark:** `#0F172A` (slate-900)
- **Surface Light:** `#F8FAFC` (slate-50)
- **Surface Dark:** `#1E293B` (slate-800)
- **Text Primary:** `#0F172A` (slate-900) / `#F8FAFC` (slate-50)
- **Text Secondary:** `#64748B` (slate-500)

### Gradients

- **Hero Gradient:** `from-blue-500 via-purple-500 to-pink-500`
- **Card Hover:** `from-blue-500/10 to-purple-500/10`
- **Button Gradient:** `from-blue-600 to-purple-600`

## Animations

### Page Load Animations

1. **Hero Section:**
   - Name: Fade in from top (0.6s delay)
   - Title: Typewriter effect (1s delay)
   - Description: Fade in from bottom (1.4s delay)
   - Buttons: Staggered fade in (1.8s, 2s delay)

2. **Navigation:**
   - Slide down from top (0.3s delay)
   - Logo fade in (0.5s delay)

### Scroll Animations

All sections use the `AnimatedSection` component with:
- Initial: `opacity: 0, y: 50`
- Animate: `opacity: 1, y: 0`
- Duration: 0.6s
- Viewport trigger: 100px before entering view

### Hover Animations

1. **Buttons:**
   - Scale: 1.05
   - Shadow: Increase elevation
   - Duration: 0.2s

2. **Cards (Projects/Blog):**
   - Transform: `translateY(-8px)`
   - Shadow: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`
   - Duration: 0.3s

3. **Navigation Links:**
   - Underline: Expand from center
   - Color: Transition to primary
   - Duration: 0.2s

4. **Skill Badges:**
   - Scale: 1.1
   - Background: Gradient shift
   - Duration: 0.2s

### Transition Effects

- **Filter Changes:** Fade out/in with 0.3s duration
- **Mobile Menu:** Slide in from right with backdrop fade
- **Smooth Scroll:** `scroll-behavior: smooth` with easing

## Responsive Breakpoints

Following Tailwind's default breakpoints:

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1023px (sm to lg)
- **Desktop:** ≥ 1024px (lg)
- **Large Desktop:** ≥ 1280px (xl)

### Layout Adjustments

**Navigation:**
- Mobile: Hamburger menu, full-screen overlay
- Desktop: Horizontal links

**Hero:**
- Mobile: Single column, smaller text
- Desktop: Centered with larger typography

**Resume:**
- Mobile: Single column, stacked sections
- Tablet: 2 columns for skills/certificates
- Desktop: 2-3 columns with optimal spacing

**Projects:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

**Blog:**
- Mobile: 1 column
- Desktop: 2 columns

## Error Handling

### Client-Side Errors

1. **Image Loading Failures:**
   - Fallback to placeholder image
   - Alt text always provided

2. **Navigation Errors:**
   - Graceful fallback if section doesn't exist
   - Console warning in development

3. **Filter Errors:**
   - Default to "All" category if invalid filter
   - Maintain UI stability

### Type Safety

- All props validated with TypeScript interfaces
- Strict mode enabled in tsconfig.json
- No implicit any types

## Testing Strategy

### Component Testing

1. **Unit Tests (Jest + React Testing Library):**
   - Navigation link functionality
   - Filter button state changes
   - Card hover interactions
   - Form validation (if contact form added)

2. **Snapshot Tests:**
   - Hero component rendering
   - Resume section layout
   - Project card structure

### Integration Testing

1. **Navigation Flow:**
   - Smooth scroll to sections
   - Active section highlighting
   - Mobile menu open/close

2. **Blog Filtering:**
   - Category filter application
   - Post display updates
   - URL state management (future)

### Accessibility Testing

1. **Automated (axe-core):**
   - Color contrast ratios (WCAG AA)
   - ARIA labels presence
   - Semantic HTML structure

2. **Manual Testing:**
   - Keyboard navigation (Tab, Enter, Escape)
   - Screen reader compatibility (NVDA/JAWS)
   - Focus indicators visibility

### Performance Testing

1. **Lighthouse Audits:**
   - Performance: Target 90+
   - Accessibility: Target 95+
   - Best Practices: Target 95+
   - SEO: Target 100

2. **Core Web Vitals:**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

### Browser Testing

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## Performance Optimizations

### Next.js Optimizations

1. **Image Optimization:**
   - Use `next/image` for all images
   - Lazy loading with blur placeholder
   - Responsive srcset generation

2. **Font Optimization:**
   - Use `next/font/google` for automatic font optimization
   - Preload critical fonts
   - Font display: swap

3. **Code Splitting:**
   - Automatic route-based splitting
   - Dynamic imports for heavy components (if needed)

4. **Static Generation:**
   - Pre-render all pages at build time
   - ISR (Incremental Static Regeneration) for blog posts (future)

### CSS Optimizations

1. **Tailwind Purging:**
   - Remove unused CSS in production
   - Minification enabled

2. **Critical CSS:**
   - Inline critical styles
   - Defer non-critical CSS

### Animation Performance

1. **GPU Acceleration:**
   - Use `transform` and `opacity` for animations
   - Avoid animating layout properties (width, height, top, left)

2. **Reduced Motion:**
   - Respect `prefers-reduced-motion` media query
   - Disable animations for users who prefer reduced motion

## Accessibility Features

### Semantic HTML

- Use proper heading hierarchy (h1 → h2 → h3)
- `<nav>` for navigation
- `<main>` for main content
- `<section>` for content sections
- `<article>` for blog posts

### ARIA Attributes

- `aria-label` for icon-only buttons
- `aria-current="page"` for active navigation
- `aria-expanded` for mobile menu state
- `role="button"` for clickable divs (avoid if possible)

### Keyboard Navigation

- All interactive elements focusable
- Visible focus indicators (ring-2 ring-blue-500)
- Logical tab order
- Escape key closes mobile menu

### Color Contrast

- Text: Minimum 4.5:1 ratio (WCAG AA)
- Large text: Minimum 3:1 ratio
- Interactive elements: Minimum 3:1 ratio

## Deployment Configuration

### Vercel Deployment

1. **Build Command:** `npm run build`
2. **Output Directory:** `.next`
3. **Environment Variables:** None required for initial version

### Build Optimizations

- Minification enabled
- Tree shaking enabled
- Gzip compression
- Image optimization API

### SEO Configuration

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Vaishnavi Mahendran | Frontend Developer Portfolio',
  description: 'Portfolio of Vaishnavi Mahendran, an aspiring frontend developer specializing in React, Next.js, and modern web technologies.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'Web Development', 'Portfolio'],
  authors: [{ name: 'Vaishnavi Mahendran' }],
  openGraph: {
    title: 'Vaishnavi Mahendran | Frontend Developer Portfolio',
    description: 'Portfolio showcasing projects and skills in web development',
    type: 'website',
  },
};
```

## Future Enhancements

1. **CMS Integration:** Connect to Contentful or Sanity for blog management
2. **Dark Mode Toggle:** User-controlled theme switching
3. **Contact Form:** Add functional contact form with email service
4. **Analytics:** Integrate Google Analytics or Plausible
5. **Blog Comments:** Add comment system (Disqus or custom)
6. **Search Functionality:** Add search for blog posts
7. **Internationalization:** Multi-language support
8. **PWA Features:** Service worker for offline access

# Automata Labs - Portfolio Website

A stunning, high-performance single-page portfolio website built with Next.js 14, featuring a premium Silicon Valley tech studio aesthetic inspired by Linear.app and Vercel.

## 🎨 Design Features

- **Dark Mode First**: Deep slate/black backgrounds with subtle blue/cyan glowing gradients
- **Premium Animations**: Smooth Framer Motion animations throughout
- **Bento Grid Layout**: Modern grid-based services section
- **Responsive Design**: Beautiful on all devices
- **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with dark mode
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section with animated background
│   │   ├── Services.tsx    # Bento grid services section
│   │   ├── Showcase.tsx    # Portfolio showcase
│   │   └── Footer.tsx      # Footer with social links
│   └── ui/
│       ├── button.tsx      # Button component
│       └── card.tsx        # Card component
└── lib/
    └── utils.ts            # Utility functions
```

## 🎯 Page Sections

### 1. Hero Section
- Full-screen animated hero with gradient mesh background
- Headline: "We Engineer Digital Growth"
- Two CTAs: "View Our Work" and "Contact Us"
- Floating particles and animated gradient orbs

### 2. Services (Lab Grid)
Three service divisions in a Bento grid layout:
- **Automata Promos**: Video ads for Shopify brands
- **Automata Engineers**: Python & Next.js automation
- **Future Labs**: AI and Manim R&D

### 3. Showcase
- Portfolio grid with 3 placeholder project cards
- Hover effects with play button overlays
- *Note: Replace placeholder images with actual project videos*

### 4. Footer
- Company branding
- Email: team.automatalabs@gmail.com
- Instagram link
- Copyright notice

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors
The project uses a custom Tailwind theme with cyan/blue accents. To customize:
- Edit `tailwind.config.ts` for theme colors
- Modify `src/app/globals.css` for CSS variables

### Content
Update content in the following files:
- `src/components/sections/Hero.tsx` - Hero text and CTAs
- `src/components/sections/Services.tsx` - Service descriptions
- `src/components/sections/Showcase.tsx` - Portfolio projects
- `src/components/sections/Footer.tsx` - Contact info and social links

### Images
Replace placeholder images in `Showcase.tsx` with your actual project videos or screenshots.

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
Build the production bundle:
```bash
npm run build
```
Then deploy the `.next` folder to your hosting provider.

## 📧 Contact

- **Email**: team.automatalabs@gmail.com
- **Instagram**: [@automatalabs](https://instagram.com/automatalabs)

## 📄 License

© 2025 Automata Labs. All rights reserved.

---

Built with ❤️ by Automata Labs

# PlayCity - Next.js Gaming Website

A modern, professional gaming website built with Next.js 16, React 19, and TypeScript.

## Features

- 🎮 Modern dark gaming theme with vibrant gradients
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Built with Next.js 16 App Router (Turbopack)
- 🎨 Smooth animations and transitions
- 🔄 Interactive components with React hooks
- 🎯 SEO optimized
- ⚙️ TypeScript support

## Getting Started

### Prerequisites

- Node.js 22+ installed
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

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
PlayCity/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Hero section
│   ├── Games.tsx       # Games showcase
│   ├── About.tsx       # About section
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer component
├── public/             # Static assets
└── package.json        # Dependencies
```

## Customization

- Update game data in `components/Games.tsx`
- Modify stats in `components/About.tsx`
- Update contact information in `components/Contact.tsx`
- Change colors and styles in `app/globals.css` CSS variables

## Technologies Used

- Next.js 16.0.3
- React 19.2.0
- TypeScript 5.7
- Tailwind CSS 3.4
- CSS Modules (via globals.css)

## License

© 2025 PlayCity. All rights reserved.


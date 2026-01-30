# Adam Foster - Portfolio Website

A modern, dark-themed portfolio website built with Next.js, TypeScript, and Tailwind CSS. Showcasing platform engineering expertise, professional experience, and technical projects.

## Features

- 🌙 **Dark Mode Design** - Modern techie aesthetic with gradient accents
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Fast Performance** - Built with Next.js 15 and App Router
- 🎨 **Tailwind CSS** - Custom dark theme with gradient animations
- 📊 **Interactive Sections** - Expandable experience timeline, filterable projects
- 🔗 **GitHub Integration** - Direct links to project repositories
- 🚀 **Vercel Ready** - Optimized for deployment on Vercel

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal_website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
personal_website/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx    # Sticky navigation with smooth scroll
│   │   ├── Hero.tsx          # Landing section with CTA
│   │   ├── About.tsx         # Professional summary and skills
│   │   ├── Experience.tsx    # Work history timeline
│   │   ├── Projects.tsx      # Project showcase with filters
│   │   └── Contact.tsx       # Contact information
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Home page composition
│   └── globals.css           # Global styles and animations
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── next.config.ts            # Next.js configuration
```

## Customization

### Updating Personal Information

1. **Contact Details** - Edit `app/components/Contact.tsx`:
   - Email, phone, LinkedIn, location

2. **Projects** - Edit `app/components/Projects.tsx`:
   - Update the `projects` array with your GitHub repository URLs
   - Modify project titles, descriptions, and technologies

3. **Experience** - Edit `app/components/Experience.tsx`:
   - Update the `experiences` array with your work history
   - Modify roles, dates, highlights, and technologies

4. **About Section** - Edit `app/components/About.tsx`:
   - Update professional summary
   - Modify skills categories and items

5. **Hero Section** - Edit `app/components/Hero.tsx`:
   - Change tagline and tech stack badges

### Customizing Theme Colors

Edit `tailwind.config.ts` to change color schemes:

```typescript
colors: {
  accent: {
    primary: '#8b5cf6',    // Main accent color
    secondary: '#a78bfa',   // Secondary accent
    hover: '#7c3aed',       // Hover state
  },
  // ... other colors
}
```

## Building for Production

```bash
npm run build
```

Test the production build locally:

```bash
npm start
```

## Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Import your repository in [Vercel Dashboard](https://vercel.com/new)
3. Vercel will automatically detect Next.js and configure settings
4. Click "Deploy"

Your site will be live at `https://your-project.vercel.app`

### Custom Domain

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain and follow DNS configuration instructions

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

## Contact

Adam Foster
- Email: adam.foster93@hotmail.co.uk
- Phone: 07963271062
- LinkedIn: [adam-foster-54a66a9a](https://uk.linkedin.com/in/adam-foster-54a66a9a)
- Location: Nottingham, UK

---

Built with ❤️ using Next.js and Tailwind CSS

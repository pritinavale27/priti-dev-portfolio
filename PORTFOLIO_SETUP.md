# 🚀 Priti - Full Stack Developer Portfolio

A modern, professional, and fully responsive Full Stack Developer portfolio website built with **React**, **Vite**, **Framer Motion**, and **Pure CSS**. Designed for recruiters and showcasing your development skills in 2026.

## ✨ Features

### 🎨 Design & UX
- **Dark Modern UI** with cyan/blue accent colors
- **Fully Responsive** - Mobile, Tablet, and Desktop optimized
- **Smooth Animations** using Framer Motion
- **Professional Typography** with custom CSS variables
- **Glassmorphism Effects** and modern gradients
- **Zero Tailwind CSS** - Pure, production-level CSS only
- **Premium Minimalist Aesthetic**

### 📱 Responsive Sections

1. **Navbar** ✓
   - Fixed navigation with smooth scrolling
   - Mobile hamburger menu
   - Logo with gradient text
   - Smooth transitions and hover effects

2. **Hero Section** ✓
   - Large, bold heading with gradient effects
   - Professional introduction
   - Call-to-action buttons
   - Animated code snippet display
   - Floating visual elements
   - Scroll indicator animation

3. **About Section** ✓
   - Professional background information
   - MCA student & MERN stack developer
   - Card-based layout
   - Hover animations and effects

4. **Skills Section** ✓
   - 12+ Technical skills displayed
   - Animated skill cards with icons
   - Progress bars with smooth animations
   - Responsive grid layout
   - Hover effects with rotation

5. **Projects Section** ✓
   - Beautiful project cards
   - Project images with overlay effects
   - Technology badges
   - Live demo and GitHub links
   - Smooth hover animations

6. **Experience Section** ✓
   - Timeline-based experience display
   - Internship details
   - Key responsibilities list
   - Technologies used tags
   - Professional styling

7. **Contact Section** ✓
   - Multiple contact methods (Email, Phone, GitHub, LinkedIn)
   - Contact form UI
   - Social media links
   - Hover animations on cards
   - Professional contact information display

8. **Footer** ✓
   - Quick navigation links
   - Social media integration
   - Copyright information
   - Modern minimal design

## 🛠️ Tech Stack

- **React 19.2** - UI Library
- **Vite 8.0** - Build tool & Dev server
- **Framer Motion 12.38** - Animations
- **React Icons 5.6** - Icon library
- **Pure CSS** - Styling (NO Tailwind, NO Bootstrap)
- **ES6+ JavaScript** - Modern syntax
- **Responsive Design** - Mobile-first approach

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Skills.jsx
│   │   ├── Skills.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Experience.jsx
│   │   ├── Experience.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── styles/
│   │   └── globals.css (Theme variables & base styles)
│   ├── assets/
│   │   └── (Images & media files)
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css (CSS imports)
├── public/
├── package.json
├── vite.config.js
├── eslint.config.js
└── index.html
```

## 🎨 Color Scheme

### Primary Colors
- **Primary Dark**: `#0a0e27`
- **Secondary Dark**: `#1a1f3a`
- **Tertiary Dark**: `#242a45`

### Accent Colors
- **Cyan**: `#00d4ff` (Primary accent)
- **Blue**: `#0099ff` (Secondary accent)
- **Purple**: `#7c3aed` (Gradient complement)

### Text Colors
- **Primary Text**: `#ffffff`
- **Secondary Text**: `#a0aec0`
- **Muted Text**: `#718096`

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to project directory:
```bash
cd portfolio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5174
```

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🎯 Customization Guide

### Update Personal Information

1. **Hero Section** (`src/sections/Hero.jsx`):
   - Change the heading and description
   - Update button links
   - Modify code snippet display

2. **About Section** (`src/sections/About.jsx`):
   - Edit your professional bio
   - Update background information

3. **Skills Section** (`src/sections/Skills.jsx`):
   - Add/remove skills from the array
   - Adjust skill levels (0-100)
   - Change icon colors

4. **Projects Section** (`src/sections/Projects.jsx`):
   - Add your actual projects
   - Update project images (replace placeholder URLs)
   - Add GitHub and live demo links
   - Modify tech stack tags

5. **Experience Section** (`src/sections/Experience.jsx`):
   - Update internship/job details
   - Modify timeline information
   - Add responsibilities

6. **Contact Section** (`src/sections/Contact.jsx`):
   - Update contact links (email, phone, GitHub, LinkedIn)
   - Modify form submission handling

7. **Navbar** (`src/components/Navbar.jsx`):
   - Change "Priti." to your name
   - Update navigation links

8. **Footer** (`src/components/Footer.jsx`):
   - Update copyright year (automatic)
   - Modify footer links
   - Update social media profiles

### Update Theme Colors

Edit `src/styles/globals.css` and modify the CSS variables in `:root`:

```css
:root {
  --accent-cyan: #00d4ff;
  --accent-blue: #0099ff;
  /* ... other variables */
}
```

### Modify Animations

- Adjust animation timing in `globals.css`
- Modify Framer Motion variants in component files
- Change transition speeds with CSS variables

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px (480px for small phones)

All components are fully optimized for each breakpoint.

## 🔧 Performance Optimizations

- ✅ Smooth scroll behavior
- ✅ Lazy loading of components
- ✅ Optimized animations with Framer Motion
- ✅ CSS variables for efficient theming
- ✅ Minimal bundle size
- ✅ Fast Vite build process

## 🎬 Animation Features

- **Page transitions** with fade-in effects
- **Staggered animations** for lists and grids
- **Hover animations** on interactive elements
- **Scroll-triggered animations** with Framer Motion
- **Floating animations** for visual elements
- **Gradient animations** on text and buttons
- **Smooth scroll behavior** across the page

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📦 Dependencies

```json
{
  "react": "^19.2.5",
  "react-dom": "^19.2.5",
  "framer-motion": "^12.38.0",
  "react-icons": "^5.6.0"
}
```

## 📄 License

This portfolio template is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to customize and improve this portfolio. Make it your own!

## 📞 Support & Maintenance

- Update React and dependencies regularly
- Test responsiveness across devices
- Update project links and information
- Refresh images and content periodically
- Monitor browser compatibility

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [React Icons](https://react-icons.github.io/react-icons)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

---

**Built with ❤️ for recruiters and developers in 2026**

Happy coding! 🚀

# Quick Customization Guide

## 🎯 First Steps to Personalize Your Portfolio

### 1. Update Your Name

**File: `src/components/Navbar.jsx` (Line 28)**
```jsx
Priti<span className="dot">.</span>
```
Change "Priti" to your name.

### 2. Update Hero Section

**File: `src/sections/Hero.jsx`**
- Line 27: Change heading "Full Stack Developer" to your title
- Line 30: Update the professional introduction paragraph
- Line 34-35: Customize button text and links

### 3. Update Skills

**File: `src/sections/Skills.jsx`**
```javascript
const skills = [
  { name: 'Your Skill', level: 90, icon: IconComponent, color: '#color' },
  // Add/remove skills
];
```

Add your skills, update proficiency levels (0-100), and assign appropriate icons.

### 4. Update Projects

**File: `src/sections/Projects.jsx`**
```javascript
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'your-github-link',
    live: 'your-live-link',
  },
];
```

Replace placeholder images with your actual project images (URL format).

### 5. Update Experience

**File: `src/sections/Experience.jsx`**
```javascript
const experiences = [
  {
    title: 'Your Job Title',
    company: 'Company Name',
    duration: 'X months',
    description: 'Your description',
    responsibilities: ['Responsibility 1', 'Responsibility 2'],
    technologies: ['React', 'Node.js'],
  },
];
```

### 6. Update Contact Info

**File: `src/sections/Contact.jsx` (Line 11-30)**
```javascript
const contactLinks = [
  { label: 'Email', value: 'your-email@example.com', link: 'mailto:...' },
  { label: 'Phone', value: '+91 your-number', link: 'tel:...' },
  { label: 'GitHub', value: 'github.com/username', link: 'your-github' },
  { label: 'LinkedIn', value: 'linkedin.com/in/username', link: 'your-linkedin' },
];
```

### 7. Update Footer

**File: `src/components/Footer.jsx`**
- Line 25: Update the description
- Line 35-45: Update Quick Links
- Line 54-62: Update social media links

### 8. Change Color Theme

**File: `src/styles/globals.css` (Lines 1-26)**
```css
:root {
  --accent-cyan: #00d4ff;    /* Primary accent */
  --accent-blue: #0099ff;    /* Secondary accent */
  --accent-purple: #7c3aed;  /* Gradient accent */
  /* Update these colors to your brand colors */
}
```

## 📝 Content Tips

1. **Hero Section**: Keep it short, punchy, and professional
2. **Skills**: Include technical skills and tools you're proficient with
3. **Projects**: Show 3-5 best projects with live links
4. **Experience**: Highlight achievements and responsibilities
5. **Contact**: Make it easy for recruiters to reach you

## 🖼️ Project Images

Replace the placeholder images with your actual project screenshots:

```javascript
// Change from:
image: 'https://via.placeholder.com/400x250/1a1f3a/00d4ff?text=Project+Name'

// To your actual image URL:
image: 'https://your-image-url.com/project-image.jpg'
```

## 🎨 Customization Examples

### Change Primary Accent Color

**In `src/styles/globals.css`:**
```css
--accent-cyan: #your-color;
--accent-blue: #your-color-variant;
```

### Modify Animation Speed

**In `src/styles/globals.css`:**
```css
--transition-fast: 150ms;    /* Change this */
--transition-base: 250ms;    /* Change this */
--transition-slow: 350ms;    /* Change this */
```

### Adjust Spacing

**In `src/styles/globals.css`:**
```css
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
/* Modify spacing variables */
```

## 🚀 Before Going Live

- [ ] Update all personal information
- [ ] Replace all placeholder images
- [ ] Verify all links work correctly
- [ ] Test on mobile devices
- [ ] Check form submission
- [ ] Update social media links
- [ ] Customize color scheme
- [ ] Review all copy for typos
- [ ] Test animations on slower devices
- [ ] Update favicon (if needed)

## 📋 SEO Optimization Tips

1. Add meaningful meta tags in `index.html`
2. Update page title
3. Add meta description
4. Use semantic HTML
5. Optimize image sizes
6. Add alt text to images

## 🔗 Useful Links

- Icon Library: https://react-icons.github.io/react-icons
- Color Picker: https://colordot.pet/
- Placeholder Images: https://via.placeholder.com/
- Font Awesome Icons: Search icon names in react-icons docs

## ⚡ Performance Tips

1. Optimize project images (compress them)
2. Use WebP format for better performance
3. Lazy load project images
4. Minify before deployment
5. Use CDN for images

## 🐛 Common Issues & Solutions

**Navbar links not scrolling**: Ensure section IDs match nav links
**Images not loading**: Check image URLs and CORS settings
**Animations not smooth**: Check browser performance, may need to reduce animations on mobile
**Colors not updating**: Clear browser cache and rebuild with `npm run build`

---

Need help? Check the main `PORTFOLIO_SETUP.md` file for more details!

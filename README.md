# Wedding Website - React Version

A high-performance React wedding website with smooth animations and optimized loading.

## Features

- ⚡ Built with Vite for lightning-fast builds
- 🎨 Smooth scroll with Lenis
- ✨ GSAP animations optimized for React
- 📱 Fully responsive design
- 🖼️ Lazy loading for images
- 📦 Code splitting for better performance

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Performance Optimizations

- **Code Splitting**: React vendor and animation libraries are split into separate chunks
- **Lazy Loading**: All images use lazy loading
- **Optimized Animations**: GSAP ScrollTrigger with proper cleanup
- **Smooth Scroll**: Lenis integration for buttery smooth scrolling
- **Modern Build**: Vite for ultra-fast HMR and optimized production builds

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx
│   ├── Story.jsx
│   ├── Moments.jsx
│   ├── Gallery.jsx
│   ├── Message.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies

- React 18
- Vite
- GSAP (GreenSock Animation Platform)
- Lenis (Smooth Scroll)
- CSS3 with CSS Variables

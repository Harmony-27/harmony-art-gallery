/** @type {import('tailwindcss').Config} */
const __codewithchatTailwindConfig = {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        navy: {
          950: '#0a0e1a',
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
        },
        pink: {
          500: '#ec4899',
          400: '#f472b6',
        },
        purple: {
          600: '#9333ea',
          500: '#a855f7',
          400: '#c084fc',
        }
      }
    },
  },
  plugins: [],
};
;
/* CodewithChat: production Tailwind content */
const __codewithchatContent = __codewithchatTailwindConfig.content;
const __codewithchatFiles = Array.isArray(__codewithchatContent)
  ? __codewithchatContent
  : (__codewithchatContent?.files || []);
export default {
  ...__codewithchatTailwindConfig,
  content: {
    relative: true,
    ...(Array.isArray(__codewithchatContent) ? {} : __codewithchatContent),
    files: [...new Set([
      ...__codewithchatFiles,
      ...[
  "./index.html",
  "./src/App.tsx",
  "./src/components/AuthModal.tsx",
  "./src/components/Footer.tsx",
  "./src/components/GalleryGrid.tsx",
  "./src/components/Hero.tsx",
  "./src/components/Navbar.tsx",
  "./src/components/UploadModal.tsx",
  "./src/components/ZoomModal.tsx",
  "./src/components/common/ErrorBoundary.tsx",
  "./src/components/common/SafeImage.tsx",
  "./src/data/artworks.ts",
  "./src/main.tsx",
  "./src/vite-env.d.ts"
],
    ])],
  },
};

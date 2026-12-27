import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the build working from any folder or sub-path (Vercel, Netlify, GitHub Pages).
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: true, port: 5180 },
});

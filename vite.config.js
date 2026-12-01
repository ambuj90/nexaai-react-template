import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the same build serve from "/" (Vercel, Netlify, custom domain)
// or from "/<repo>/" (GitHub Pages project sites). The Pages workflow sets it.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: { react: ['react', 'react-dom'], icons: ['lucide-react'] },
      },
    },
  },
});

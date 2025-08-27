import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'


import { viteStaticCopy } from 'vite-plugin-static-copy';
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteStaticCopy({
      targets: [
        { src: 'assets/config.json', dest: 'assets' },
        { src: 'assets/markdown/*', dest: 'assets/markdown' },
        { src: 'assets/images/*', dest: 'assets/images'}
      ],
    }),
  ],
  assetsInclude: ['**/*.json', '**/*.md', '**/*.png'],
  server: {
    fs: {
      allow: ['assets', 'src'],
    },
  },
  build: {
    // rollupOptions: {
    //   input: '/src/main.jsx', // Explicit entry point
    // },
    assetsDir: 'assets',
    emptyOutDir: true, // Clear dist/ before build
    outDir: 'dist', // Ensure output directory is dist/
  },
});
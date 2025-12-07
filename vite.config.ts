// vite.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Get the repository name from the environment or assume for GH Pages
// const repoName = 'bangalore-press-calendar-ts'; 

export default defineConfig({
  plugins: [react()],
  base: './', // Use relative paths for static assets (crucial for local/docs hosting)
  build: {
    // Set the output directory to 'docs'
    outDir: 'docs',
    emptyOutDir: true, // Clean the docs folder before building
  }
});
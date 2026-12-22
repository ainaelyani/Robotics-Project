import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// viteSingleFile inlines all JS/CSS into dist/index.html so the site
// opens offline by double-clicking (file://), as the brief requires.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});

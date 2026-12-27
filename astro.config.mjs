// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // Keep spaces at line breaks between inline elements (Astro 7 drops them by default)
  compressHTML: true,
  vite: {
      plugins: [tailwindcss()]
	},

  integrations: [react()],
  adapter: vercel()
});
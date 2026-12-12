// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://thomaspcole.com',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Michroma',
      cssVariable: '--font-michroma',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Mr Dafoe',
      cssVariable: '--font-mr-dafoe',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

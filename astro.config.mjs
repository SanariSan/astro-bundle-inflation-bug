// @ts-check
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  output: 'static',
  integrations: [react()],

  vite: {
    plugins: [
      visualizer({
        filename: './bundle-stats.ignore.html',
        open: true,
      }),
    ],

    build: {
      // Manual chunking to isolate vendors
      //
      // rollupOptions: {
      //   output: {
      //     manualChunks(id) {
      //       if (id.includes('node_modules')) {
      //         // Extract package name from the path
      //         const parts = id.split('node_modules/');
      //         const packageName = parts[parts.length - 1].split('/')[0];

      //         // Sanitize the name for the filename
      //         const safePackageName = packageName.replace('@', '').replace('/', '-');
      //         return `vendor-${safePackageName}`;
      //       }

      //       return null;
      //     },
      //   },
      // },
      sourcemap: false,
      minify: true,
      emptyOutDir: true,
      outDir: 'dist',
    },
  },
});

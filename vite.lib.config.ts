import { defineConfig } from 'vite';

// Library build: ESM (dist/index.mjs) + UMD for require() and <script> tags.
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2019',
    minify: 'esbuild',
    lib: {
      entry: 'src/index.ts',
      name: 'SnowGlobe',
      formats: ['es', 'umd'],
      fileName: (format) => (format === 'es' ? 'index.mjs' : 'snowdust.umd.js'),
    },
  },
});

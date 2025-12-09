import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// import tsconfigPaths from 'vite-tsconfig-paths';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    // tsconfigPaths(),
    svgr(),
  ],
  server: {
    open: true,
    port: 3000,
  },
  resolve: {
    alias: {
      // Add any aliases you need here
      // '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'recoil',
      // Add other common dependencies here
    ],
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  build: {
    outDir: 'build',
    // sourcemap: true,
  },
});

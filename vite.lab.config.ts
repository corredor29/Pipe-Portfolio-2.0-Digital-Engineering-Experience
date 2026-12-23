import { defineConfig, mergeConfig } from 'vite';
import base from './vite.config.ts';
export default mergeConfig(
  base,
  defineConfig({
    build: { rollupOptions: { input: 'design-lab-benchmark.html' } },
  }),
);

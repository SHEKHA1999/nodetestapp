import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    // Pre-bundle the icon set at server start. KEEP THIS when you edit this file: its entry re-exports ~1,900 icon modules,
    // and a dev page that is not pre-bundled fetches every one of them before it can paint — in WasmPod that is minutes of
    // a white preview (never an `exclude` entry for it).
    include: ['@lucide/vue'],
  },
});

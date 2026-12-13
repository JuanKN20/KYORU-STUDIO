import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { localizedHtml, type InternationalBuild } from './build/localizedHtml';
import { releaseAssets } from './build/releaseAssets.mjs';

export default defineConfig(({ command, mode }) => {
  const internationalBuild: InternationalBuild | undefined =
    mode === 'i18n-preview' ? 'preview' : mode === 'i18n-candidate' ? 'candidate' : undefined;

  if (command === 'build' && internationalBuild &&
      loadEnv(mode, '.').VITE_SHOW_INTERNAL_ROUTES === 'true') {
    throw new Error('Bilingual public artifacts must be built with VITE_SHOW_INTERNAL_ROUTES disabled.');
  }

  return {
    plugins: [react(), localizedHtml(internationalBuild), ...(internationalBuild ? [releaseAssets()] : [])],
    ...(internationalBuild && { build: { outDir: `dist-i18n-${internationalBuild}`, copyPublicDir: false } }),
  };
});

import { build } from 'vite';

// Workers Builds supplies WORKERS_CI_BRANCH. A local or non-main build defaults to noindex.
// Both Wrangler commands consume this same directory through wrangler.toml.
const mode = process.env.WORKERS_CI_BRANCH === 'main' ? 'i18n-candidate' : 'i18n-preview';
console.log(`Workers build: ${mode} → dist-i18n-workers`);
await build({ mode, build: { outDir: 'dist-i18n-workers' } });

// @ts-check
import { defineConfig } from 'astro/config';

// En GitHub Actions (GitHub Pages) el sitio vive en /datamint-landing/.
// En Cloudflare (u otro hosting en la raíz) no se usa base.
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGitHubPages ? 'https://jaimegb96.github.io' : undefined,
  base: isGitHubPages ? '/datamint-landing' : '/',
});

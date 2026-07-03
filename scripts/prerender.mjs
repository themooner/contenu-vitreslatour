// Pré-rendu statique : génère un fichier HTML complet (balises SEO incluses)
// pour chaque route du site, ainsi que le sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const clientDir = resolve(root, 'dist/client');
const { render } = await import(resolve(root, 'dist/server/entry-server.js'));
// Les slugs des services sont la source de vérité des routes dynamiques.
const { services } = await import(resolve(root, 'src/data/services.js'));
const serviceSlugs = services.map((s) => s.slug);

const routes = [
  '/',
  '/services/',
  ...serviceSlugs.map((slug) => `/services/${slug}/`),
  '/realisations/',
  '/contact/',
];

const template = readFileSync(resolve(clientDir, 'index.html'), 'utf-8');

function writePage(route, outFile) {
  const { html, headTags } = render(route);
  // Remplacement par fonction : évite l'interprétation des motifs `$…`
  // de String.replace dans le contenu injecté.
  const page = template
    .replace('<!--app-head-->', () => headTags)
    .replace('<!--app-html-->', () => html);
  const file = resolve(clientDir, outFile);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  console.log(`✓ ${outFile}`);
}

for (const route of routes) {
  writePage(route, route === '/' ? 'index.html' : `${route.replace(/^\/|\/$/g, '')}/index.html`);
}
writePage('/page-introuvable/', '404.html');

// Sitemap
const siteUrl = 'https://innovationmboisvert.ca';
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${r === '/' ? '1.0' : r === '/contact/' ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(clientDir, 'sitemap.xml'), sitemap);
console.log('✓ sitemap.xml');

import type { APIRoute } from 'astro';
import { site } from '../config';
import { produits } from '../lib/products';

export const prerender = true;

export const GET: APIRoute = async () => {
  const baseUrl = site.url.replace(/\/+$/, '');
  const aujourdhui = new Date().toISOString().split('T')[0];

  const pagesStatiques = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/catalogue/', priority: '0.9', changefreq: 'daily' },
    { url: '/qui-sommes-nous/', priority: '0.8', changefreq: 'monthly' },
    { url: '/zones-de-livraison/', priority: '0.8', changefreq: 'weekly' },
    { url: '/commande/', priority: '0.7', changefreq: 'weekly' },
    { url: '/faq/', priority: '0.6', changefreq: 'monthly' },
    { url: '/mentions-legales/', priority: '0.3', changefreq: 'monthly' },
  ];

  const urlsProduits = produits.map((p) => ({
    url: `/produits/${p.slug}/`,
    priority: p.populaire ? '0.8' : '0.7',
    changefreq: 'weekly',
  }));

  const toutesLesUrls = [...pagesStatiques, ...urlsProduits];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${toutesLesUrls
  .map(
    (item) => `  <url>
    <loc>${baseUrl}${item.url}</loc>
    <lastmod>${aujourdhui}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};


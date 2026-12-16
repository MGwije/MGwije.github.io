import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const rawSiteUrl = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const baseHtml = fs.readFileSync(indexPath, 'utf8');

function applySiteUrl(content) {
  if (!rawSiteUrl) return content;
  return content
    .replaceAll('https://memeloop.studio', rawSiteUrl)
    .replaceAll('https://memeloopstudio.com', rawSiteUrl);
}

const updatedRootHtml = applySiteUrl(baseHtml);
fs.writeFileSync(indexPath, updatedRootHtml, 'utf8');

// Update sitemap.xml and robots.txt with live SITE_URL when deployed via GitHub Actions
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath) && rawSiteUrl) {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  fs.writeFileSync(sitemapPath, applySiteUrl(sm), 'utf8');
}

const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath) && rawSiteUrl) {
  const rb = fs.readFileSync(robotsPath, 'utf8');
  fs.writeFileSync(
    robotsPath,
    rb.replace(/^Sitemap:\s*\/sitemap\.xml$/m, `Sitemap: ${rawSiteUrl}/sitemap.xml`),
    'utf8'
  );
}

// Create .nojekyll so GitHub Pages serves all files verbatim without Jekyll interference
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

// Create SPA 404.html fallback
fs.writeFileSync(path.join(distDir, '404.html'), updatedRootHtml, 'utf8');

// Generate true HTTP 200 OK static entry pages for GitHub Pages crawlers (Googlebot, AdSense, AI bots)
const STATIC_ROUTES = [
  {
    slug: 'about',
    title: 'About Us — MemeLoop Studio',
    description:
      'Learn about MemeLoop Studio — our mission, 29 original copyright-free meme templates, 30 FPS animated GIF studio, and 100% client-side privacy guarantee.',
    h1: 'About Us — MemeLoop Studio',
    body: 'MemeLoop Studio is a 100% free, zero-watermark, client-side meme creation suite featuring 29 original illustrated meme templates, a 30 FPS animated GIF & WebM loop studio, and social meme post cards.',
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy — MemeLoop Studio',
    description:
      'MemeLoop Studio Privacy Policy: 100% client-side local image processing with zero server uploads, GDPR & CCPA rights, local storage, and advertising cookie preferences.',
    h1: 'Privacy Policy — MemeLoop Studio',
    body: 'MemeLoop Studio processes all memes, captions, and uploaded photos 100% locally in your browser with zero server storage. Third-party advertising partners including Google may use cookies; manage preferences anytime via Google My Ad Center or aboutads.info.',
  },
  {
    slug: 'contact',
    title: 'Contact Us — MemeLoop Studio',
    description:
      'Contact MemeLoop Studio for general feedback, original template requests, bug reports, privacy requests, or copyright inquiries.',
    h1: 'Contact Us — MemeLoop Studio',
    body: 'Reach MemeLoop Studio anytime via our online contact form or by emailing algansiya@gmail.com for feedback, template requests, privacy inquiries, or copyright notices.',
  },
  {
    slug: 'terms',
    title: 'Terms of Service — MemeLoop Studio',
    description:
      'MemeLoop Studio Terms of Service: 100% user ownership of generated memes, free commercial and social media usage rights, and acceptable use guidelines.',
    h1: 'Terms of Service — MemeLoop Studio',
    body: 'You retain 100% ownership over all memes created with MemeLoop Studio and are free to publish and share them commercially or socially with zero watermarks.',
  },
  {
    slug: 'dmca',
    title: 'DMCA & Copyright Notice — MemeLoop Studio',
    description:
      'MemeLoop Studio DMCA & Copyright Notice: 100% original locally hosted artwork, zero server hosting of user uploads, and copyright takedown procedure.',
    h1: 'DMCA & Copyright Notice — MemeLoop Studio',
    body: 'All built-in meme templates and character rigs in MemeLoop Studio are 100% original illustrations hosted locally. Contact algansiya@gmail.com for any copyright inquiries.',
  },
];

for (const route of STATIC_ROUTES) {
  const routeDir = path.join(distDir, route.slug);
  fs.mkdirSync(routeDir, { recursive: true });

  const canonicalUrl = rawSiteUrl
    ? `${rawSiteUrl}/${route.slug}`
    : `https://memeloopstudio.com/${route.slug}`;

  let routeHtml = updatedRootHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<main[\s\S]*?<\/main>/,
      `<main style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;background:#020617;"><h1>${route.h1}</h1><p>${route.body}</p></main>`
    );

  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
}

console.log(
  `GitHub Pages postbuild complete: generated HTTP-200 route pages (${STATIC_ROUTES.map((r) => '/' + r.slug).join(', ')}), 404.html, and .nojekyll.`
);

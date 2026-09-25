const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '../src/app');
const PUBLIC_DIR = path.join(__dirname, '../public');
const SITEMAP_FILE = path.join(PUBLIC_DIR, 'sitemap.xml');
const BASE_URL = 'https://example.com'; // Replace with your production domain

function getRoutes(dir, basePath = '') {
  const routes = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      routes.push(...getRoutes(fullPath, `${basePath}/${entry.name}`));
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.js')) {
      // Ignore layout, sitemap, not-found and other special files
      if (entry.name.startsWith('_') || entry.name.startsWith('+')) {
        continue;
      }
      
      let routePath = basePath;
      const nameWithoutExt = entry.name.replace(/\.[tj]sx?$/, '');
      if (nameWithoutExt !== 'index') {
        routePath = `${basePath}/${nameWithoutExt}`;
      }
      if (routePath === '') {
        routePath = '/';
      }
      routes.push(routePath);
    }
  }
  
  // Ensure unique routes
  return [...new Set(routes)];
}

function generateSitemap() {
  console.log('Generating sitemap...');
  
  let routes = [];
  try {
    if (fs.existsSync(APP_DIR)) {
      routes = getRoutes(APP_DIR);
    } else {
      console.warn(`App directory not found: ${APP_DIR}`);
      routes = ['/'];
    }
  } catch (err) {
    console.error('Error generating routes:', err);
    routes = ['/'];
  }
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${BASE_URL}${route === '/' ? '' : route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  fs.writeFileSync(SITEMAP_FILE, xml);
  console.log(`Sitemap generated successfully at ${SITEMAP_FILE} with ${routes.length} route(s).`);
}

generateSitemap();

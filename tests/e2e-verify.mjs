import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const srcDir = path.join(root, 'src');

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

describe('juvania-website E2E build, media, form & design verification', () => {
  const requiredPages = [
    'index.html',
    path.join('vendor', 'index.html'),
    path.join('about', 'index.html'),
    path.join('faq', 'index.html'),
    path.join('contact', 'index.html'),
    path.join('privacy', 'index.html'),
    path.join('terms', 'index.html'),
    '404.html',
  ];

  it('builds all 8 required Astro HTML pages and sitemap-index.xml', () => {
    assert.ok(fs.existsSync(distDir), 'dist/ directory is missing — run npm run build first');
    for (const rel of requiredPages) {
      assert.ok(fs.existsSync(path.join(distDir, rel)), `Missing built page: dist/${rel}`);
    }
    assert.ok(
      fs.existsSync(path.join(distDir, 'sitemap-index.xml')),
      'Missing dist/sitemap-index.xml',
    );
  });

  it('ships 4 unique editorial photographs and uses each on at most one page', () => {
    const photos = [
      'hero-garments.jpg',
      'local-press-craft.jpg',
      'vendor-shop-shelves.jpg',
      'doorstep-handover.jpg',
    ];
    const hashes = new Set();
    const htmlFiles = requiredPages.map((rel) => ({
      rel,
      html: fs.readFileSync(path.join(distDir, rel), 'utf8'),
    }));

    for (const photo of photos) {
      const fullPath = path.join(distDir, 'images', photo);
      assert.ok(fs.existsSync(fullPath), `Missing image: dist/images/${photo}`);
      const hash = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
      assert.ok(!hashes.has(hash), `Duplicate image bytes detected for ${photo}`);
      hashes.add(hash);

      const usedOnPages = htmlFiles.filter(({ html }) => html.includes(photo));
      assert.ok(
        usedOnPages.length <= 1,
        `Editorial image ${photo} is used on multiple pages: ${usedOnPages.map((p) => p.rel).join(', ')}`,
      );
      assert.equal(usedOnPages.length, 1, `Editorial image ${photo} is unused`);
    }
  });

  it('renders VendorForm matching NestJS RegisterVendorDto required fields and security controls', () => {
    const vendorHtml = fs.readFileSync(path.join(distDir, 'vendor', 'index.html'), 'utf8');
    assert.match(vendorHtml, /id="partner-form"/);
    assert.match(vendorHtml, /data-api-base="https:\/\//);
    for (const field of ['email', 'ownerName', 'shopName', 'shopAddress', 'latitude', 'longitude']) {
      assert.match(vendorHtml, new RegExp(`name="${field}"`), `Missing field "${field}" in VendorForm`);
    }
    assert.match(vendorHtml, /name="email"[^>]*required|required[^>]*name="email"/);
    assert.match(vendorHtml, /name="companyWebsite"/, 'Missing honeypot field');
    assert.match(vendorHtml, /name="partnerConsent"/, 'Missing privacy/terms consent checkbox');
    assert.match(vendorHtml, /maxlength="120"/, 'Missing shopName maxlength');
    assert.match(vendorHtml, /min="-90"/, 'Missing latitude min bound');
    assert.match(vendorHtml, /max="180"/, 'Missing longitude max bound');
  });

  it('ships security headers, robots.txt, noindex 404, valid binary brand assets, and zero dev/placeholder strings in dist/', () => {
    assert.ok(fs.existsSync(path.join(root, 'public', '_headers')), 'Missing public/_headers');
    assert.ok(fs.existsSync(path.join(root, 'public', 'robots.txt')), 'Missing public/robots.txt');
    assert.ok(fs.existsSync(path.join(distDir, '_headers')), 'Missing dist/_headers');
    assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')), 'Missing dist/robots.txt');

    const fourOhFour = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
    assert.match(fourOhFour, /name="robots"\s+content="noindex/i, 'dist/404.html must include noindex meta tag');

    for (const asset of ['og-image.png', 'apple-touch-icon.png']) {
      const buf = fs.readFileSync(path.join(distDir, asset));
      assert.deepEqual(
        [...buf.subarray(0, 4)],
        [0x89, 0x50, 0x4e, 0x47],
        `dist/${asset} does not have valid PNG magic bytes`,
      );
    }

    const icoBuf = fs.readFileSync(path.join(distDir, 'favicon.ico'));
    assert.deepEqual(
      [...icoBuf.subarray(0, 4)],
      [0x00, 0x00, 0x01, 0x00],
      'dist/favicon.ico does not have valid ICO magic bytes',
    );

    const distTextFiles = walkFiles(distDir, ['.html', '.js', '.mjs', '.css', '.xml', '.txt']);
    for (const file of distTextFiles) {
      const rel = path.relative(root, file);
      const content = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(content, /localhost:4000/, `Leaked localhost:4000 in ${rel}`);
      assert.doesNotMatch(content, /YOUR_CLOUDFLARE_TOKEN_HERE/, `Leaked placeholder analytics token in ${rel}`);
    }
  });

  it('enforces Warm Linen design tokens, typography cap, and no dark #161616 sections', () => {
    const srcFiles = walkFiles(srcDir, ['.astro', '.ts', '.js', '.mjs', '.css']);
    for (const file of srcFiles) {
      const rel = path.relative(root, file);
      const content = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(content, /\[#[0-9a-fA-F]{3,8}\]/, `Arbitrary Tailwind hex found in ${rel}`);
      assert.doesNotMatch(content, /font-extrabold|font-black/, `Prohibited font weight found in ${rel}`);
      assert.doesNotMatch(content, /bg-\[#161616\]/, `Hardcoded dark #161616 background found in ${rel}`);
      assert.doesNotMatch(content, /<section[^>]*\bbg-ink\b/, `Dark bg-ink section found in ${rel}`);
    }
  });
});

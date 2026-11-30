import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

type SeoPage = {
  path: string;
  title: string;
  description: string;
  priority: string;
};

const PAGES: SeoPage[] = [
  {
    path: '/',
    title: 'Free Invoice Generator Online | GST Invoice Maker | QuickBill',
    description:
      'Create professional GST invoices online for free. Add items, tax, UPI QR, and download a PDF in seconds. No signup required.',
    priority: '1.0',
  },
  {
    path: '/app',
    title: 'Create Invoice Online Free | QuickBill',
    description:
      'Create a professional GST invoice online. Add items, UPI QR, and download a PDF. Free invoice generator. No signup.',
    priority: '0.9',
  },
  {
    path: '/how-it-works',
    title: 'How to Create an Invoice Online | QuickBill',
    description:
      'Step-by-step guide to create a professional invoice online with QuickBill. Add items, GST, UPI QR, and download a PDF for free.',
    priority: '0.8',
  },
  {
    path: '/gst-invoice-generator',
    title: 'GST Invoice Generator India | Free Online | QuickBill',
    description:
      'Free GST invoice generator for India. Create GST invoices online with INR totals, tax breakdown, UPI QR, and PDF download.',
    priority: '0.8',
  },
  {
    path: '/free-invoice-generator',
    title: 'Free Invoice Generator | No Signup PDF Invoice | QuickBill',
    description:
      'Free invoice generator for freelancers and small businesses. Make an invoice online, add UPI, and save a PDF. No account needed.',
    priority: '0.8',
  },
  {
    path: '/invoice-format',
    title: 'Invoice Format in India | What to Include | QuickBill',
    description:
      'Invoice format for India: business details, GST, line items, payment terms, and UPI. Use the free generator to fill a professional layout.',
    priority: '0.7',
  },
  {
    path: '/about',
    title: 'About QuickBill | Free Invoice Generator Online',
    description:
      'QuickBill is a free invoice generator online for freelancers and small businesses. Create GST invoices and download PDFs in the browser.',
    priority: '0.5',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | QuickBill',
    description: 'QuickBill privacy policy. How the free invoice generator uses cookies, local storage, and Google AdSense.',
    priority: '0.3',
  },
  {
    path: '/terms',
    title: 'Terms of Use | QuickBill',
    description: 'QuickBill terms of use for the free invoice generator online.',
    priority: '0.3',
  },
  {
    path: '/cookies',
    title: 'Cookie Policy | QuickBill',
    description: 'QuickBill cookie policy for local storage and Google AdSense.',
    priority: '0.3',
  },
];

function siteUrl() {
  return (process.env.VITE_SITE_URL || 'https://quickbill.app').replace(/\/$/, '');
}

function adsenseClient() {
  return process.env.VITE_ADSENSE_CLIENT || '';
}

function adsTxt() {
  const client = adsenseClient();
  const pub = client.replace(/^ca-/, '');
  if (!pub.startsWith('pub-')) {
    return '# Add VITE_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxxx then rebuild to generate ads.txt\n';
  }
  return `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`;
}

function sitemap() {
  const url = siteUrl();
  const today = new Date().toISOString().slice(0, 10);
  const body = PAGES.map((page) => {
    const loc = `${url}${page.path === '/' ? '/' : page.path}`;
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${page.priority}</priority></url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function robots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl()}/sitemap.xml\n`;
}

function applyPageMeta(html: string, page: SeoPage) {
  const url = `${siteUrl()}${page.path === '/' ? '/' : page.path}`;
  let next = html;
  next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`);
  next = next.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${page.description}" />`
  );
  next = next.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  next = next.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  next = next.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${page.title}" />`);
  next = next.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${page.description}" />`
  );
  next = next.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${page.title}" />`);
  next = next.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${page.description}" />`
  );
  return next;
}

function injectHeadExtras(html: string) {
  const url = `${siteUrl()}/`;
  const client = adsenseClient();
  const verification = process.env.VITE_SEARCH_CONSOLE_VERIFICATION || '';
  let extras = '';

  if (client.startsWith('ca-pub-')) {
    extras += `    <meta name="google-adsense-account" content="${client}" />\n`;
    extras += `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>\n`;
  }
  if (verification) {
    extras += `    <meta name="google-site-verification" content="${verification}" />\n`;
  }

  let next = html.replaceAll('https://quickbill.app/', url);
  next = next.replace('</head>', `${extras}  </head>`);
  return next;
}

export function seoFilesPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'quickbill-seo-files',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return injectHeadExtras(html);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'ads.txt', source: adsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() });
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const base = fs.readFileSync(indexPath, 'utf8');
      for (const page of PAGES) {
        if (page.path === '/') continue;
        const targetDir = path.join(outDir, page.path.replace(/^\//, ''));
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), applyPageMeta(base, page));
      }
    },
  };
}

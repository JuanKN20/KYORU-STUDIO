import type { Plugin } from 'vite';
import { localizedDocument, localizedPublicPaths, siteUrl } from '../src/data/pilotMetadata';

export type InternationalBuild = 'preview' | 'candidate';

const escapeMarkup = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char] ?? char);

function withLocalizedHead(html: string, page: ReturnType<typeof localizedDocument>) {
  const tags = new Map(Object.entries(page.tags));
  if (page.ogAlternate) tags.set('og:locale:alternate', page.ogAlternate);
  const links = page.canonical
    ? [
        `<link rel="canonical" href="${escapeMarkup(page.canonical)}" />`,
        ...Object.entries(page.alternates ?? {}).map(([lang, href]) =>
          `<link rel="alternate" hreflang="${lang}" href="${escapeMarkup(href)}" />`),
      ].join('\n    ')
    : '';

  return html.replace(/<html lang="[^"]+">/, `<html lang="${page.language}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeMarkup(page.title)}</title>`)
    .replace(/<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/?>/g, (tag, kind: string, key: string) => {
      const value = tags.get(key);
      return value !== undefined ? `<meta ${kind}="${key}" content="${escapeMarkup(value)}" />`
        : key === 'og:locale:alternate' ? '' : tag;
    })
    .replace('</head>', () => links ? `  ${links}\n  </head>` : '</head>');
}

function xmlSitemap(pages: ReturnType<typeof localizedDocument>[]) {
  const urls = pages.map(({ canonical, alternates }) => [
    '  <url>',
    `    <loc>${escapeMarkup(canonical!)}</loc>`,
    ...Object.entries(alternates ?? {}).map(([lang, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeMarkup(href)}" />`),
    '  </url>',
  ].join('\n')).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls ? `${urls}\n` : ''}</urlset>\n`;
}

export function localizedHtml(target: InternationalBuild | undefined): Plugin {
  let serving: boolean;
  return {
    name: 'kyoru-localized-html',
    configResolved(config) {
      serving = config.command === 'serve';
    },
    transformIndexHtml(html, ctx) {
      if (!serving) return html;
      const pathname = (ctx.originalUrl ?? ctx.path).split(/[?#]/, 1)[0];
      return withLocalizedHead(html, localizedDocument(pathname, false));
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        if (!target) return;
        const indexable = target === 'candidate';
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string') {
          throw new Error('Missing Vite HTML template for localized output.');
        }
        const template = index.source;
        const pages = localizedPublicPaths().map((pathname) => ({
          file: pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`,
          head: localizedDocument(pathname, indexable),
        }));
        if (new Set(pages.map(({ head }) => head.canonical)).size !== pages.length ||
            pages.some(({ head }) => !head.canonical || !head.alternates)) {
          throw new Error('Every bilingual public route must have unique canonical metadata and alternates.');
        }
        const write = (fileName: string, source: string) => {
          if (fileName === 'index.html') index.source = source;
          else this.emitFile({ type: 'asset', fileName, source });
        };
        for (const { file, head } of pages) write(file, withLocalizedHead(template, head));
        write('404.html', withLocalizedHead(template, localizedDocument('/404', false)));
        write('es/404.html', withLocalizedHead(template, localizedDocument('/es/404', false)));
        write('sitemap.xml', xmlSitemap(indexable ? pages.map(({ head }) => head) : []));
        // Let crawlers read preview noindex; only the candidate advertises a sitemap.
        write('robots.txt', `User-agent: *\nAllow: /\n${indexable ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`);
        write('_redirects', [
          // Don't let direct requests to the template resolve as soft 404s.
          '/404 /not-found 302',
          '/404.html /not-found 302',
          '/es/404 /es/not-found 302',
          '/es/404.html /es/not-found 302',
          // Equivalent to existing React redirects with internal routes disabled.
          '/home / 302',
          '/usuarios / 302',
          '/login / 302',
          '/noticias / 302',
          '/admin / 302',
          '/admin/* / 302',
          '',
        ].join('\n'));
      },
    },
  };
}

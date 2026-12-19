import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { buildSync } from 'esbuild';
import fs from 'fs';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';
import { pathToFileURL } from 'url';
import { defineConfig } from 'vite';
import { SERVICE_PAGES, type AgencyRoutePath } from './src/config/servicePages.ts';
import {
  PRODUCTION_SITE_ORIGIN,
  buildNotFoundHtml,
  buildRobotsTxt,
  buildSitemapXml,
  getCanonicalSitemapEntries,
  injectRouteSeoIntoHtml,
  normalizeRoutePath,
  resolveProductionOrigin,
} from './src/utils/seoHelpers.ts';

const BASE_SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
  'X-DNS-Prefetch-Control': 'off',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
};

const DEV_CSP =
  "default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; script-src 'self' 'unsafe-inline' https://apis.google.com https://accounts.google.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' ws: wss: https://forms.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://*.firebaseio.com https://*.googleapis.com; frame-src 'self' https://accounts.google.com https://*.firebaseapp.com https://www.youtube.com https://player.vimeo.com";

const PREVIEW_CSP =
  "default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; script-src 'self' https://apis.google.com https://accounts.google.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://forms.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://*.firebaseio.com https://*.googleapis.com; frame-src 'self' https://accounts.google.com https://*.firebaseapp.com https://www.youtube.com https://player.vimeo.com";

function attachSeoAndSecurityMiddleware(
  middlewares: {
    use: (
      fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void
    ) => void;
  },
  isDev: boolean
) {
  middlewares.use((req, res, next) => {
    for (const [header, value] of Object.entries(BASE_SECURITY_HEADERS)) {
      res.setHeader(header, value);
    }
    res.setHeader('Content-Security-Policy', isDev ? DEV_CSP : PREVIEW_CSP);

    const reqPath = (req.url ?? '/').split('?')[0];
    if (req.method === 'GET' || req.method === 'HEAD') {
      const origin = resolveProductionOrigin(process.env.VITE_SITE_URL);

      if (reqPath === '/robots.txt') {
        const body = buildRobotsTxt(origin);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.end(req.method === 'HEAD' ? undefined : body);
        return;
      }

      if (reqPath === '/sitemap.xml') {
        const body = buildSitemapXml(origin, getCanonicalSitemapEntries());
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.end(req.method === 'HEAD' ? undefined : body);
        return;
      }
    }

    next();
  });
}

async function prerenderAllRoutes(distDir: string, productionOrigin: string): Promise<void> {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    return;
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
  const ssrEntryPath = path.resolve(__dirname, 'src/entry-server.tsx');
  const tmpSsrBundle = path.resolve(__dirname, `.vite-ssr-${Date.now()}.mjs`);

  try {
    buildSync({
      entryPoints: [ssrEntryPath],
      outfile: tmpSsrBundle,
      bundle: true,
      platform: 'node',
      format: 'esm',
      packages: 'external',
      jsx: 'automatic',
      logLevel: 'silent',
    });

    const ssrModule = (await import(pathToFileURL(tmpSsrBundle).href)) as {
      renderAppToString: (routePath: AgencyRoutePath) => string;
    };

    const routes: AgencyRoutePath[] = [
      '/',
      ...SERVICE_PAGES.map((page) => page.path),
    ];

    for (const routePath of routes) {
      const appHtml = ssrModule.renderAppToString(routePath);
      const renderedHtml = injectRouteSeoIntoHtml(
        baseTemplate,
        routePath,
        appHtml,
        productionOrigin
      );

      if (routePath === '/') {
        fs.writeFileSync(indexHtmlPath, renderedHtml, 'utf8');
      } else {
        const slugDir = path.join(distDir, routePath.replace(/^\/|\/$/g, ''));
        fs.mkdirSync(slugDir, { recursive: true });
        fs.writeFileSync(path.join(slugDir, 'index.html'), renderedHtml, 'utf8');
      }
    }
  } finally {
    if (fs.existsSync(tmpSsrBundle)) {
      fs.rmSync(tmpSsrBundle, { force: true });
    }
  }
}

export default defineConfig(() => {
  const productionOrigin = resolveProductionOrigin(
    process.env.VITE_SITE_URL ?? PRODUCTION_SITE_ORIGIN
  );

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-and-security-middleware',
        configureServer(server) {
          attachSeoAndSecurityMiddleware(server.middlewares, true);
        },
        configurePreviewServer(server) {
          attachSeoAndSecurityMiddleware(server.middlewares, false);
        },
        transformIndexHtml(html, ctx) {
          const reqPath = ctx.originalUrl ?? ctx.path ?? '/';
          const normalized = normalizeRoutePath(reqPath);
          return injectRouteSeoIntoHtml(html, normalized, undefined, productionOrigin);
        },
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            buildRobotsTxt(productionOrigin),
            'utf8'
          );
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            buildSitemapXml(productionOrigin, getCanonicalSitemapEntries()),
            'utf8'
          );
          fs.writeFileSync(
            path.join(distDir, '404.html'),
            buildNotFoundHtml(productionOrigin),
            'utf8'
          );

          await prerenderAllRoutes(distDir, productionOrigin);
        },
      },
      // Copies only referenced src/assets images into dist/ so root-relative
      // URLs resolve in production without deploying unused duplicate images.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          const agencyConfigPath = path.resolve(__dirname, 'src/config/agencyConfig.ts');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            const configSource = fs.existsSync(agencyConfigPath)
              ? fs.readFileSync(agencyConfigPath, 'utf8')
              : '';
            fs.cpSync(srcAssets, distAssets, {
              recursive: true,
              force: true,
              filter: (srcPath: string) => {
                if (!srcPath.includes(`${path.sep}images${path.sep}`)) {
                  return true;
                }
                const stat = fs.statSync(srcPath);
                if (stat.isDirectory()) return true;
                return configSource.includes(path.basename(srcPath));
              },
            });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/motion/')) {
              return 'motion-vendor';
            }
            if (id.includes('node_modules/lucide-react/')) {
              return 'icons-vendor';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

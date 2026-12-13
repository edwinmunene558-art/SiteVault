import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel, Type} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface CatalogSiteInput {
  id: number;
  name: string;
  cat: string;
  price: number;
  tags: string;
  desc: string;
}

interface ChatTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  const proto =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() ||
    req.protocol ||
    'https';
  const host = req.get('host');
  return host ? `${proto}://${host}` : '';
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();

  app.set('trust proxy', true);
  app.use(compression({threshold: 512}));
  app.use(express.json({limit: '1mb'}));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const sitemapLine = baseUrl
      ? `Sitemap: ${baseUrl}/sitemap.xml`
      : 'Sitemap: /sitemap.xml';
    res.type('text/plain');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(`User-agent: *\nAllow: /\n\n${sitemapLine}\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const loc = baseUrl ? `${baseUrl}/` : '/';
    res.type('application/xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`);
  });

  app.post('/api/advisor', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Advisor service is missing a configured GEMINI_API_KEY. Check Settings > Secrets.',
      });
      return;
    }

    const message =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const sites: CatalogSiteInput[] = Array.isArray(req.body?.sites)
      ? req.body.sites
      : [];
    const history: ChatTurnInput[] = Array.isArray(req.body?.history)
      ? req.body.history.slice(-8)
      : [];

    if (!message) {
      res.status(400).json({error: 'Please describe your website requirements.'});
      return;
    }

    const catalogSummary = sites
      .map(
        (s) =>
          `- ID ${s.id}: "${s.name}" | Category: ${s.cat} | Price: $${Number(s.price).toLocaleString('en-US')} USD | Features: ${s.tags} | Summary: ${s.desc}`,
      )
      .join('\n');

    const transcript = history
      .map(
        (turn) =>
          `${turn.role === 'user' ? 'Customer' : 'Advisor'}: ${turn.text}`,
      )
      .join('\n');

    const prompt = `You are the SiteVault Website Advisor. SiteVault sells finished, ready-to-launch websites with same-day handover via WhatsApp (+254 108 561 563).

Live Catalog:
${catalogSummary}

Recent Conversation:
${transcript || 'None'}

Latest Customer Message:
${message}

Instructions:
1. Recommend the single best matching website from the Live Catalog above when the customer describes a business type or need. Set recommendedSiteId to that site's numeric ID, or null if you need one brief clarifying question first.
2. List concise detected customer feature needs in detectedFeatures (e.g., ["online payments", "booking system", "gallery"]).
3. Keep your reply warm, direct, practical, and under 3 sentences. Mention the recommended site name and exact USD price if matched, and invite them to click "Buy on WhatsApp" below.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: {thinkingLevel: ThinkingLevel.LOW},
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description:
                  'Concise, helpful recommendation message for the customer.',
              },
              recommendedSiteId: {
                type: Type.INTEGER,
                nullable: true,
                description:
                  'Numeric ID of the best matching site from the Live Catalog, or null if unclear.',
              },
              detectedFeatures: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description:
                  'Short labels of features the customer asked for.',
              },
            },
            required: ['reply', 'detectedFeatures'],
          },
        },
      });

      const raw = (response.text ?? '').trim();
      if (!raw) {
        res.status(502).json({error: 'Empty response from AI Advisor.'});
        return;
      }

      const parsed = JSON.parse(raw) as {
        reply?: string;
        recommendedSiteId?: number | null;
        detectedFeatures?: string[];
      };

      const matchedSite =
        typeof parsed.recommendedSiteId === 'number'
          ? sites.find((s) => s.id === parsed.recommendedSiteId) || null
          : null;

      res.json({
        reply:
          parsed.reply ||
          'Tell me about your business and I will match you with the right ready-made website.',
        recommendedSiteId: matchedSite ? matchedSite.id : null,
        detectedFeatures: Array.isArray(parsed.detectedFeatures)
          ? parsed.detectedFeatures.slice(0, 6)
          : [],
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Failed to reach the SiteVault Advisor.';
      res.status(500).json({error: msg});
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');

    // Serve pre-compressed Brotli or Gzip static assets when available.
    app.get(/\.(js|css|svg|json|xml|txt)$/i, (req, res, next) => {
      const cleanPath = req.path.replace(/^\/+/, '');
      const fullPath = path.join(distDir, cleanPath);
      const acceptEncoding = req.headers['accept-encoding'] || '';

      if (!fullPath.startsWith(distDir)) {
        next();
        return;
      }

      const contentTypeMap: Record<string, string> = {
        '.js': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.json': 'application/json; charset=utf-8',
        '.xml': 'application/xml; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
      };
      const ext = path.extname(cleanPath).toLowerCase();

      if (acceptEncoding.includes('br') && fs.existsSync(`${fullPath}.br`)) {
        res.setHeader('Content-Encoding', 'br');
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Content-Type', contentTypeMap[ext] || 'application/octet-stream');
        if (cleanPath.startsWith('assets/')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
        res.sendFile(`${fullPath}.br`);
        return;
      }

      if (acceptEncoding.includes('gzip') && fs.existsSync(`${fullPath}.gz`)) {
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Content-Type', contentTypeMap[ext] || 'application/octet-stream');
        if (cleanPath.startsWith('assets/')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
        res.sendFile(`${fullPath}.gz`);
        return;
      }

      next();
    });

    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      }),
    );

    app.use(
      express.static(distDir, {
        maxAge: '1d',
        index: false,
      }),
    );

    app.get('*', (req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      let html = fs.readFileSync(indexPath, 'utf-8');
      const baseUrl = getBaseUrl(req);
      if (baseUrl) {
        const canonical = `${baseUrl}${req.path === '/' ? '/' : req.path}`;
        html = html
          .replace(
            '<!--CANONICAL_LINK-->',
            `<link rel="canonical" href="${canonical}" />`,
          )
          .replace(
            '<meta property="og:url" content="/" />',
            `<meta property="og:url" content="${canonical}" />`,
          )
          .replaceAll(
            'content="/src/assets/images/',
            `content="${baseUrl}/src/assets/images/`,
          );
      }
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.type('html').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SiteVault server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

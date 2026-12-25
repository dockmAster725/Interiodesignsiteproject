import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_INQUIRY_EMAIL = 'devammistry7856@gmail.com';

interface InquiryPayload {
  name: string;
  city: string;
  phone: string;
  email: string;
  request: string;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function buildEmailSubject(payload: InquiryPayload): string {
  const area = payload.city ? ` (${payload.city})` : '';
  return `New Project Inquiry from ${payload.name}${area} — Suthar's Interior`;
}

function buildEmailBody(payload: InquiryPayload): string {
  const lines = [
    "New Project Inquiry — Suthar's Interior",
    '',
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Area / Locality: ${payload.city || 'Not specified'}`,
    '',
    'What they want:',
    payload.request,
  ];
  return lines.join('\n');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(payload: InquiryPayload): string {
  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1b1815;line-height:1.5;">
      <p style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#8E4B2A;margin-bottom:6px;">
        Suthar's Interior · New Inquiry
      </p>
      <h2 style="margin:0 0 18px;font-size:22px;color:#14100D;">${escapeHtml(payload.name)}</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;font-weight:600;width:140px;">Phone</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;">${escapeHtml(payload.phone)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;font-weight:600;">Email</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;">${escapeHtml(payload.email)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;font-weight:600;">Area / Locality</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5ddd0;">${escapeHtml(payload.city || 'Not specified')}</td>
        </tr>
      </table>
      <p style="font-weight:600;margin-bottom:6px;">What they want:</p>
      <p style="margin:0;padding:12px 14px;background:#FAF6EE;border:1px solid #e5ddd0;white-space:pre-wrap;">${escapeHtml(payload.request)}</p>
    </div>
  `.trim();
}

async function dispatchEmail(
  payload: InquiryPayload,
  subject: string,
  textBody: string,
  htmlBody: string,
): Promise<{delivered: boolean; provider?: string; error?: string}> {
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim() || DEFAULT_INQUIRY_EMAIL;

  // 1. SMTP (works seamlessly with Gmail App Password or any custom SMTP host)
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || '465');
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || `"Suthar's Interior Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: payload.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return {delivered: true, provider: 'smtp'};
  }

  // 2. Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "Suthar's Interior <onboarding@resend.dev>";
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (response.ok) {
      return {delivered: true, provider: 'resend'};
    }
    const errText = await response.text();
    return {
      delivered: false,
      provider: 'resend',
      error: `Resend API returned ${response.status}: ${errText.slice(0, 180)}`,
    };
  }

  // 3. Generic Email Webhook (Google Apps Script / Formspree / Make / Zapier)
  const webhookUrl = process.env.EMAIL_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        to: toEmail,
        replyTo: payload.email,
        subject,
        text: textBody,
        inquiry: payload,
        submittedAt: new Date().toISOString(),
      }),
    });
    if (response.ok) {
      return {delivered: true, provider: 'email-webhook'};
    }
    return {
      delivered: false,
      provider: 'email-webhook',
      error: `Email webhook returned ${response.status}`,
    };
  }

  return {delivered: false};
}

async function createAppServer() {
  const app = express();
  app.use(express.json({limit: '32kb'}));

  // Serve /sw.js cleanly with no-cache in both dev and production
  app.get('/sw.js', (_req: Request, res: Response, next) => {
    const swProd = path.resolve(__dirname, 'dist/sw.js');
    const swDev = path.resolve(__dirname, 'public/sw.js');
    const target = fs.existsSync(swDev) ? swDev : swProd;
    if (!fs.existsSync(target)) {
      next();
      return;
    }
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(target);
  });

  // Direct Express static serving for /assets with 30-day immutable caching (bypasses Vite dev middleware overhead)
  const publicAssetsDir = path.resolve(__dirname, 'public/assets');
  app.use(
    '/assets',
    express.static(publicAssetsDir, {
      maxAge: '30d',
      immutable: true,
      etag: true,
      lastModified: true,
      fallthrough: true,
      setHeaders: (res, filePath) => {
        res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
        if (filePath.endsWith('.pak')) {
          res.setHeader('Content-Type', 'application/octet-stream');
        }
      },
    }),
  );

  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const payload: InquiryPayload = {
      name: cleanText(body.name, 120),
      city: cleanText(body.city, 140),
      phone: cleanText(body.phone, 40),
      email: cleanText(body.email, 160),
      request: cleanText(body.request, 1200),
    };

    const phoneDigits = payload.phone.replace(/\D/g, '');
    if (!payload.name || phoneDigits.length < 7 || !payload.email || !payload.request) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please fill in your name, phone number, email address, and what you want.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    const recipientEmail = process.env.INQUIRY_TO_EMAIL?.trim() || DEFAULT_INQUIRY_EMAIL;
    const subject = buildEmailSubject(payload);
    const textBody = buildEmailBody(payload);
    const htmlBody = buildEmailHtml(payload);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textBody)}`;

    try {
      const result = await dispatchEmail(payload, subject, textBody, htmlBody);
      if (result.delivered) {
        res.json({
          ok: true,
          delivered: true,
          provider: result.provider,
          recipientEmail,
          mailtoUrl,
        });
        return;
      }

      if (result.error) {
        console.error('[api/inquiry] Email provider error:', result.error);
        res.status(502).json({
          ok: false,
          delivered: false,
          reason: 'provider_error',
          error: result.error,
          recipientEmail,
          mailtoUrl,
        });
        return;
      }

      res.json({
        ok: true,
        delivered: false,
        reason: 'email_api_not_configured',
        recipientEmail,
        mailtoUrl,
      });
    } catch (err) {
      console.error('[api/inquiry] Failed to send inquiry email:', err);
      res.status(502).json({
        ok: false,
        delivered: false,
        reason: 'network_error',
        recipientEmail,
        mailtoUrl,
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({'Content-Type': 'text/html'}).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  // Dev server inside AI Studio must run on port 3000.
  const port = isProduction ? Number(process.env.PORT || 3000) : 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Suthar's Interior server listening on http://0.0.0.0:${port}`);
  });
}

createAppServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

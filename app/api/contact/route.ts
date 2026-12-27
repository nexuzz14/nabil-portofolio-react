import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Invalid email address').max(150),
  phone: z
    .string()
    .trim()
    .max(25)
    .regex(/^[0-9+\-\s()]*$/, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  message: z.string().trim().min(5, 'Message must be at least 5 characters').max(2000),
  website: z.string().optional(),
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const clientIp =
    forwardedFor?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { message: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid JSON payload' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || 'Invalid input' },
      { status: 400 }
    );
  }

  const { name, email, phone, message, website } = parsed.data;

  // Honeypot check: silently accept bot submissions without sending notifications
  if (website && website.trim().length > 0) {
    return NextResponse.json({ success: true, message: 'Message processed successfully!' }, { status: 200 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || '-');
  const safeMessage = escapeHtml(message);

  const fonnteToken = process.env.FONNTE_TOKEN;
  const ownerPhone = process.env.OWNER_PHONE; // The admin's WhatsApp number

  // 1. Send WhatsApp Notification via Fonnte
  if (fonnteToken && ownerPhone) {
    try {
      // Notify Admin
      const adminMessage = `*Pesan Baru dari Portofolio!*\n\n*Nama:* ${name}\n*Email:* ${email}\n*WA:* ${phone || '-'}\n*Pesan:*\n${message}`;
      await fetch('https://api.fonnte.com/send', {
        method: 'POST',
        headers: { 'Authorization': fonnteToken },
        body: new URLSearchParams({ target: ownerPhone, message: adminMessage }),
      });

      // Auto-reply to Sender (if phone is provided)
      if (phone && phone.length >= 10) {
        const cleanSenderPhone = phone.replace(/[^0-9]/g, '');
        const autoReply = `Halo ${name},\n\nTerima kasih telah menghubungi saya melalui website portofolio.\n\nPesan Anda telah saya terima dan akan segera saya balas secepatnya.\n\nSalam,\n*Muhammad Nabil Cahya Firdaus*`;
        await fetch('https://api.fonnte.com/send', {
          method: 'POST',
          headers: { 'Authorization': fonnteToken },
          body: new URLSearchParams({ target: cleanSenderPhone, message: autoReply }),
        });
      }
    } catch (err) {
      console.error("Fonnte error:", err);
    }
  }

  // 2. Send Email Notification (Existing)
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Message from Contact Form`,
      html: `
        <h2>Pesan Baru dari Formulir Kontak Website</h2>
        <p><strong>Nama:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>WhatsApp:</strong> ${safePhone}</p>
        <p><strong>Pesan:</strong></p>
        <p>${safeMessage}</p>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Email error:", error);
    }
  }

  return NextResponse.json({ success: true, message: 'Message processed successfully!' }, { status: 200 });
}

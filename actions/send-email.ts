'use server';

import * as z from 'zod';
import config from '@/lib/config';
import { Resend } from 'resend';
import { emailSchema } from '@/lib/schemas';

const resend = new Resend(config.env.resendApiKey);

const containerStyles = `
  font-family: 'Helvetica Neue', Arial, sans-serif;
  max-width: 600px;
  margin: 0 auto;
  padding: 40px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  color: #333333;
`;

const titleStyles = `
  font-size: 24px;
  font-weight: 600;
  color: #222222;
  margin-bottom: 24px;
`;

const paragraphStyles = `
  font-size: 16px;
  line-height: 1.6;
  color: #555555;
  margin-bottom: 24px;
`;

const senderInfoStyles = `
  font-size: 14px;
  color: #444444;
  margin-top: 20px;
  font-weight: bold;
`;

const footerStyles = `
  font-size: 14px;
  color: #888888;
  margin-top: 40px;
  border-top: 1px solid #eeeeee;
  padding-top: 20px;
`;

export const sendEmail = async (values: z.infer<typeof emailSchema>) => {
  const validatedFields = emailSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Validasi gagal.' };
  }

  const { name, message, senderEmail, subject } = validatedFields.data;

  try {
    const data = await resend.emails.send({
      from: 'Calling to Work <onboarding@resend.dev>',
      to: 'chndrwali@gmail.com',
      subject,
      replyTo: senderEmail,
      html: `
      <div style="${containerStyles}">
        <h2 style="${titleStyles}">Pesan Baru dari Kontak</h2>
        <p style="${paragraphStyles}">${message.replace(/\n/g, '<br>')}</p>
        <p style="${senderInfoStyles}">Dari: ${name} (<a href="mailto:${senderEmail}">${senderEmail}</a>)</p>
        <div style="${footerStyles}">
          Candra Wali Sanjaya © ${new Date().getFullYear()}<br>
          Semua hak dilindungi undang-undang.
        </div>
      </div>`,
    });

    return { success: true, data };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : 'Failed to send email.',
    };
  }
};

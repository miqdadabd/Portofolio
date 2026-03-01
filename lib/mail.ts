import { Resend } from 'resend';
import config from '@/lib/config';

const resend = new Resend(config.env.resendApiKey);
const domain = config.env.nextPublicUrl;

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

const buttonStyles = `
  display: inline-block;
  padding: 12px 24px;
  font-size: 16px;
  color: #ffffff;
  background-color: #007BFF;
  text-decoration: none;
  border-radius: 6px;
  margin-top: 20px;
  font-weight: 600;
  text-align: center;
`;

const footerStyles = `
  font-size: 14px;
  color: #888888;
  margin-top: 40px;
  border-top: 1px solid #eeeeee;
  padding-top: 20px;
`;

export const sendResetPasswordEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/reset-password?token=${token}`;

  await resend.emails.send({
    from: 'chndrwali@resend.dev',
    to: email,
    subject: 'Atur Ulang Kata Sandi Anda',
    html: `   <div style="${containerStyles}">
        <h2 style="${titleStyles}">Permintaan Atur Ulang Kata Sandi</h2>
        <p style="${paragraphStyles}">Hai ${email}, kami menerima permintaan untuk mengatur ulang kata sandi Anda. Jika Anda ingin melanjutkan, silakan klik tombol di bawah ini:</p>
        <a href="${resetLink}" style="${buttonStyles}">Atur Ulang Kata Sandi</a>
        <p style="${paragraphStyles}">Jika Anda tidak meminta pengaturan ulang kata sandi, abaikan saja email ini. Kata sandi Anda tetap aman.</p>
        <div style="${footerStyles}">
          Candra Wali Sanjaya © ${new Date().getFullYear()}<br>
          Semua hak dilindungi undang-undang.
        </div>
      </div>`,
  });
};

export const sendVerificationEmail = async (email: string, token: string) => {
  const confirmLink = `${domain}/new-verification?token=${token}`;

  await resend.emails.send({
    from: 'chndrwali@resend.dev',
    to: email,
    subject: 'Konfirmasi Alamat Email Anda',
    html: ` <div style="${containerStyles}">
        <h2 style="${titleStyles}">Konfirmasi Email Anda</h2>
        <p style="${paragraphStyles}">Terima kasih telah mendaftar! Klik tombol di bawah ini untuk mengonfirmasi alamat email Anda dan mulai menggunakan layanan kami.</p>
        <a href="${confirmLink}" style="${buttonStyles}">Konfirmasi Email</a>
        <p style="${paragraphStyles}">Jika Anda tidak melakukan pendaftaran, abaikan saja email ini. Tidak ada tindakan lebih lanjut yang diperlukan.</p>
        <div style="${footerStyles}">
          Candra Wali Sanjaya © ${new Date().getFullYear()}<br>
          Semua hak dilindungi undang-undang.
        </div>
      </div>`,
  });
};

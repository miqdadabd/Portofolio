import * as z from 'zod';

function extractTextFromHTML(html: string) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  return doc.body.textContent?.trim() || '';
}

export const emailSchema = z.object({
  name: z.string().min(1, {
    message: 'Name is required',
  }),
  subject: z.string().min(1, {
    message: 'Subject is required',
  }),
  senderEmail: z.string().email().min(1, {
    message: 'Email is required',
  }),
  message: z.string().min(1, {
    message: 'Message is required',
  }),
});

export const loginSchema = z.object({
  email: z.string().email({
    message: 'Email harus diisi dengan format yang valid.',
  }),
  password: z.string().min(1, {
    message: 'Password wajib diisi.',
  }),
});

export const ResetSchema = z.object({
  email: z.string().email({
    message: 'Harap isi email!',
  }),
});

export const NewPasswordSchema = z.object({
  password: z.string().min(6, {
    message: 'Harap isi password baru anda!',
  }),
});

export const registerSchema = z.object({
  email: z.string().email({
    message: 'Email harus diisi dengan format yang valid.',
  }),
  password: z.string().min(6, {
    message: 'Password wajib diisi 6 karakter.',
  }),
  name: z.string().min(1, {
    message: 'Nama harus diisi',
  }),
  username: z.string().min(1, {
    message: 'Username harus diisi',
  }),
});

export const blogSchema = z.object({
  title: z.string().min(1, 'Judul harus diisi'),
  description: z.string().refine(
    (value) => {
      return extractTextFromHTML(value).trim().length >= 5;
    },
    {
      message: 'The text must be at least 5 characters long after trimming',
    }
  ),
  createdBy: z.string().min(1, 'Pembuat harus diisi'),
});

export const careerSchema = z.object({
  title: z.string().min(1, {
    message: 'Judul harus diisi',
  }),
  company: z.string().min(1, {
    message: 'Perusahaan harus diisi',
  }),
  type: z.string().min(1, {
    message: 'Tipe harus diisi',
  }),
  period: z.string().min(1, {
    message: 'Periode harus diisi',
  }),
  careerType: z.enum(['STUDY', 'WORK', 'GRADUATE'], {
    message: 'Kategori harus dipilih',
  }),
});

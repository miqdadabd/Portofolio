# 🚀 Portfolio & Admin Dashboard

Personal portfolio website with a full-featured admin dashboard built with **Next.js 15**, **React 19**, **tRPC**, **Drizzle ORM**, and **NextAuth v5**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-0.40-C5F74F?logo=drizzle)
![tRPC](https://img.shields.io/badge/tRPC-11_RC-2596BE?logo=trpc)

---

## ✨ Fitur Utama

### 🌐 Portfolio (Public)

- **Homepage** — Hero section, daftar project, tech stack, dan career timeline
- **Projects** — Showcase project dengan thumbnail, kategori, link repo & web demo
- **Blog** — Artikel menggunakan MDX dengan syntax highlighting
- **Contact** — Form kontak terintegrasi email (Resend)
- **Testimonials** — Review / testimoni dari pengunjung
- **SEO** — Sitemap, robots.txt, dan Open Graph image

### 🔐 Admin Dashboard

- **Project Management** — CRUD project dengan upload gambar (UploadThing)
- **Career Management** — Kelola riwayat pendidikan & pengalaman kerja
- **Review Management** — Moderasi review dari pengunjung
- **User Management** — Kelola user & role (admin/user)
- **Blog Management** — Tulis dan publish artikel blog

### 🛡️ Authentication

- **Credentials** — Register & login dengan email/password
- **Email Verification** — Verifikasi email saat registrasi
- **Password Reset** — Lupa password via email
- **Role-based Access** — Admin & User role

---

## 🛠️ Tech Stack

| Layer         | Teknologi                                                                 |
| ------------- | ------------------------------------------------------------------------- |
| Framework     | [Next.js 15](https://nextjs.org) (App Router)                             |
| Language      | [TypeScript 5](https://www.typescriptlang.org)                            |
| Styling       | [Tailwind CSS 4](https://tailwindcss.com)                                 |
| UI Components | [shadcn/ui](https://ui.shadcn.com) (Radix UI primitives)                  |
| Animation     | [Framer Motion](https://www.framer.com/motion/)                           |
| API Layer     | [tRPC 11](https://trpc.io) + [TanStack Query](https://tanstack.com/query) |
| Database      | [Neon PostgreSQL](https://neon.tech) (serverless)                         |
| ORM           | [Drizzle ORM](https://orm.drizzle.team)                                   |
| Auth          | [NextAuth v5](https://authjs.dev) (Auth.js)                               |
| File Upload   | [UploadThing](https://uploadthing.com)                                    |
| Email         | [Resend](https://resend.com)                                              |
| Blog          | [MDX](https://mdxjs.com) + remark plugins                                 |
| Validation    | [Zod](https://zod.dev) + drizzle-zod                                      |
| Package Mgr   | [Bun](https://bun.sh)                                                     |

---

## 📁 Struktur Project

```
portfolio-final/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Halaman auth (sign-in, sign-up)
│   ├── (root)/             # Halaman publik (home, blog, projects, contact, testimonials)
│   ├── (verification)/     # Halaman verifikasi email
│   ├── api/                # API routes (auth, tRPC, uploadthing)
│   ├── dashboard/          # Admin dashboard (project, career, review, users)
│   └── review/             # Halaman submit review
├── actions/                # Server actions (login, register, email, dll)
├── blog/                   # MDX blog content & images
│   ├── content/            # File .mdx artikel
│   └── img/                # Gambar untuk artikel
├── components/             # Shared UI components (shadcn/ui)
├── data/                   # Data access layer (user, token queries)
├── db/                     # Database schema & connection (Drizzle)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (auth, mail, config, routes, dll)
├── modules/                # Feature modules
│   ├── auth/               # Auth components & logic
│   ├── blog/               # Blog views
│   ├── contact/            # Contact form
│   ├── dashboard/          # Dashboard UI, server actions, components
│   ├── projects/           # Project showcase
│   ├── review/             # Review/testimoni
│   └── root/               # Homepage sections
├── public/                 # Static assets (images, SVGs)
└── trpc/                   # tRPC client, server, & routers
```

---

## ⚡ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) >= 18
- [Bun](https://bun.sh) (package manager)
- [Neon](https://neon.tech) PostgreSQL database (atau PostgreSQL lainnya)
- Akun [UploadThing](https://uploadthing.com) untuk file upload
- Akun [Resend](https://resend.com) untuk pengiriman email

### 1. Clone Repository

```bash
git clone https://github.com/chndrwali/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Setup Environment Variables

Buat file `.env.local` di root project:

```env
# Database
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# App
NEXT_PUBLIC_URL=http://localhost:3000

# Auth
AUTH_SECRET=your-auth-secret-key        # generate: openssl rand -base64 32

# UploadThing
UPLOADTHING_TOKEN=your-uploadthing-token

# Resend (Email)
RESEND_API_KEY=your-resend-api-key
```

### 4. Setup Database

Push schema ke database:

```bash
bunx drizzle-kit push
```

(Opsional) Seed data kategori:

```bash
bun run seed:categories
```

### 5. Jalankan Development Server

```bash
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 📜 Available Scripts

| Script                    | Deskripsi                      |
| ------------------------- | ------------------------------ |
| `bun run dev`             | Jalankan development server    |
| `bun run build`           | Build production               |
| `bun run start`           | Jalankan production server     |
| `bun run lint`            | Jalankan ESLint                |
| `bun run seed:categories` | Seed data kategori ke database |
| `bunx drizzle-kit push`   | Push schema ke database        |
| `bunx drizzle-kit studio` | Buka Drizzle Studio (DB GUI)   |

---

## � Menulis Blog (MDX)

Blog di project ini menggunakan file **MDX** yang ditulis secara manual. Untuk menambahkan artikel baru:

### 1. Buat file `.mdx` di folder `blog/content/`

```
blog/
├── content/
│   ├── my-setup.mdx
│   ├── why-nextjs.mdx
│   └── judul-artikel-baru.mdx   ← tambahkan di sini
└── img/                          ← simpan gambar artikel di sini
```

### 2. Tambahkan frontmatter di bagian atas file

Setiap file `.mdx` **wajib** memiliki frontmatter berikut:

```mdx
---
title: Judul Artikel
publishedAt: 2026-03-01
summary: Deskripsi singkat tentang artikel ini.
repository: https://github.com/username/repo
website: https://example.com
---

## Konten artikel dimulai di sini

Tulis konten menggunakan Markdown biasa. Kamu juga bisa menggunakan komponen React di dalam MDX.

### Syntax Highlighting

Code block otomatis mendapatkan syntax highlighting:

\`\`\`typescript
const hello = "world";
\`\`\`
```

### Frontmatter Fields

| Field         | Wajib | Deskripsi                           |
| ------------- | ----- | ----------------------------------- |
| `title`       | ✅    | Judul artikel                       |
| `publishedAt` | ✅    | Tanggal publish (format YYYY-MM-DD) |
| `summary`     | ✅    | Ringkasan singkat artikel           |
| `repository`  | ❌    | Link repository terkait             |
| `website`     | ❌    | Link website terkait                |

---

## �🗄️ Database Schema

```mermaid
erDiagram
    users ||--o{ projects : creates
    users ||--o{ blog : writes
    users ||--o{ accounts : has
    users ||--o{ sessions : has
    projects ||--o{ image_projects : has

    users {
        text id PK
        text name
        text email UK
        text username UK
        text password
        timestamp emailVerified
        text image
        enum role
    }

    projects {
        uuid id PK
        text title
        text description
        text web_url
        text category
        text repository_url
        text thumbnail_url
        enum visibility
        text user_id FK
    }

    blog {
        uuid id PK
        varchar title
        varchar slug UK
        text excerpt
        text content
        text cover_image
        boolean published
        text author_id FK
    }

    review {
        uuid id PK
        text first_name
        text last_name
        integer rating
        text comment
        text image_url
    }

    careers {
        uuid id PK
        text title
        text company
        enum career_type
        enum work_type
        text period
    }

    tech_stacks {
        uuid id PK
        text title
        text image_url
    }
```

---

## 🚀 Deployment

### Deploy ke Vercel (Recommended)

1. Push repository ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan semua environment variables di Vercel dashboard
4. Deploy! 🎉

### Environment Variables di Vercel

Pastikan semua variabel berikut sudah diatur di **Vercel → Settings → Environment Variables**:

- `DATABASE_URL`
- `NEXT_PUBLIC_URL` (set ke domain production, contoh: `https://yourdomain.com`)
- `AUTH_SECRET`
- `UPLOADTHING_TOKEN`
- `RESEND_API_KEY`

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/chndrwali">chndrwali</a>
</p>

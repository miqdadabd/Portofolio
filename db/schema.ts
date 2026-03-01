import { relations } from 'drizzle-orm';
import { boolean, integer, pgEnum, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core';
import { createInsertSchema, createUpdateSchema } from 'drizzle-zod';
import type { AdapterAccountType } from 'next-auth/adapters';

// Enum
export const userRole = pgEnum('user_role', ['user', 'admin']);
export const projectVisibility = pgEnum('project_visibility', ['private', 'public']);
export const careerType = pgEnum('career_type', ['study', 'work', 'graduate']);
export const workType = pgEnum('work_type', ['onsite', 'freelance', 'remote', 'fulltime', 'part time', '3.44/4.00 GPA']);

// Table
export const users = pgTable('user', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text('name'),
  email: text('email').notNull().unique(),
  username: text('username').notNull().unique(),
  password: text('password'),
  emailVerified: timestamp('emailVerified', { mode: 'date' }),
  image: text('image'),
  imageKey: text('image_key'),
  role: userRole('role').default('user').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const accounts = pgTable(
  'account',
  {
    userId: text('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: text('type').$type<AdapterAccountType>().notNull(),
    provider: text('provider').notNull(),
    providerAccountId: text('providerAccountId').notNull(),
    refresh_token: text('refresh_token'),
    access_token: text('access_token'),
    expires_at: integer('expires_at'),
    token_type: text('token_type'),
    scope: text('scope'),
    id_token: text('id_token'),
    session_state: text('session_state'),
  },
  (account) => [
    {
      compoundKey: primaryKey({
        columns: [account.provider, account.providerAccountId],
      }),
    },
  ]
);

export const sessions = pgTable('session', {
  sessionToken: text('sessionToken').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expires: timestamp('expires', { mode: 'date' }).notNull(),
});

export const authenticators = pgTable(
  'authenticator',
  {
    credentialID: text('credentialID').notNull().unique(),
    userId: text('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    providerAccountId: text('providerAccountId').notNull(),
    credentialPublicKey: text('credentialPublicKey').notNull(),
    counter: integer('counter').notNull(),
    credentialDeviceType: text('credentialDeviceType').notNull(),
    credentialBackedUp: boolean('credentialBackedUp').notNull(),
    transports: text('transports'),
  },
  (authenticator) => [
    {
      compositePK: primaryKey({
        columns: [authenticator.userId, authenticator.credentialID],
      }),
    },
  ]
);

export const verificationEmailTokens = pgTable(
  'verification_email_token',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    token: text('token').notNull().unique(),
    expires: timestamp('expires', { mode: 'date' }).notNull(),
  },
  (t) => [uniqueIndex('verification_email_token_idx').on(t.token, t.email)]
);

// ResetPasswordToken table
export const resetPasswordTokens = pgTable(
  'reset_password_token',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    token: text('token').notNull().unique(),
    expires: timestamp('expires', { mode: 'date' }).notNull(),
  },
  (t) => [uniqueIndex('reset_password_token_idx').on(t.token, t.email)]
);

export const projects = pgTable('projects', {
  id: uuid().primaryKey().defaultRandom(),
  title: text('title').notNull(),
  description: text('description'),
  webUrl: text('web_url'),
  category: text('category'),
  repositoryUrl: text('repository_url'),
  thumbnailUrl: text('thumbnail_url'),
  thumbnailKey: text('thumbnail_key'),
  visibility: projectVisibility('visibility').default('private').notNull(),
  userId: text('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const imageProjects = pgTable('image_projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  imageUrl: text('image_url'),
  imageKey: text('image_key'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  projectId: uuid('project_id')
    .references(() => projects.id, { onDelete: 'cascade' })
    .notNull(),
});

export const review = pgTable('review', {
  id: uuid('id').primaryKey().defaultRandom(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email'),
  rating: integer('rating').notNull(),
  imageUrl: text('image_url'),
  imageKey: text('image_key'),
  comment: text('comment'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const careers = pgTable('careers', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title'),
  company: text('company'),
  careerType: careerType('career_type').default('study').notNull(),
  workType: workType('work_type').default('freelance').notNull(),
  period: text('period'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const techStacks = pgTable('tech_stacks', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title'),
  imageUrl: text('image_url'),
  imageKey: text('image_key'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const blog = pgTable('blog', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  excerpt: text('excerpt'),
  content: text('content'),
  coverImage: text('cover_image'),
  coverImageKey: text('cover_image_key'),
  published: boolean('published').default(false).notNull(),
  authorId: text('author_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

//relations

export const userRelations = relations(users, ({ many }) => ({
  project: many(projects),
  blogs: many(blog),
}));

export const blogRelations = relations(blog, ({ one }) => ({
  author: one(users, {
    fields: [blog.authorId],
    references: [users.id],
  }),
}));

export const projectRelations = relations(projects, ({ one, many }) => ({
  user: one(users, {
    fields: [projects.userId],
    references: [users.id],
  }),
  imageProjects: many(imageProjects),
}));

//schema zod
export const projectUpdateSchema = createUpdateSchema(projects);
export const reviewInsertSchema = createInsertSchema(review);
export const careersInsertSchema = createInsertSchema(careers);
export const careersUpdateSchema = createUpdateSchema(careers);
export const techStacksInsertSchema = createInsertSchema(techStacks);
export const techStacksUpdateSchema = createUpdateSchema(techStacks);
export const blogsUpdateSchema = createUpdateSchema(blog);

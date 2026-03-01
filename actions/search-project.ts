'use server';

import { db } from '@/db';
import { projects } from '@/db/schema';
import { ilike } from 'drizzle-orm';

export const searchProject = async (query: string): Promise<{ id: string; name: string; category: string; image: string }[]> => {
  const lowerCaseQuery = `%${query.toLowerCase()}%`;

  const project = await db
    .select({
      id: projects.id,
      name: projects.title,
      category: projects.category,
      image: projects.thumbnailUrl,
    })
    .from(projects)
    .where(ilike(projects.title, lowerCaseQuery))
    .orderBy(projects.category, projects.updatedAt)
    .limit(10);

  return project.map((prj) => ({
    id: prj.id,
    name: prj.name,
    category: prj.category ?? '',
    image: prj.image ?? '',
  }));
};

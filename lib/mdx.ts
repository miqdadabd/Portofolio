import { opendirSync, existsSync } from 'fs';
import path from 'path';
import { MDXContent } from 'mdx/types';

// Use absolute path with process.cwd() instead of relative path
const directoryPath = path.join(process.cwd(), 'blog', 'content');
const exludedFiles = ['.DS_Store'];

export interface Metadata {
  title: string;
  publishedAt: string;
  summary: string;
  repository: string;
  website: string;
}

export interface Blog {
  slug: string;
  metadata: Metadata;
  content?: MDXContent;
}

async function allFiles() {
  try {
    // Check if directory exists first
    if (!existsSync(directoryPath)) {
      console.warn(`Content directory not found: ${directoryPath}`);
      return []; // Return empty array instead of throwing error
    }

    const result: string[] = [];
    const dir = opendirSync(directoryPath);
    for await (const entry of dir) {
      if (!exludedFiles.includes(entry.name)) {
        result.push(entry.name);
      }
    }

    return result;
  } catch (error) {
    console.error(`Error reading directory ${directoryPath}:`, error);
    return []; // Return empty array on error
  }
}

export async function allSlugs() {
  const files = await allFiles();
  return files.map((file) => file.toLowerCase().replace('.mdx', ''));
}

export async function getBlogs() {
  try {
    const slugs = await allSlugs();
    const result: Blog[] = [];

    for await (const slug of slugs) {
      try {
        const project = await getBlog(slug);
        result.push(project);
      } catch (error) {
        console.error(`Error loading blog ${slug}:`, error);
        // Continue with next blog instead of failing completely
      }
    }

    return result;
  } catch (error) {
    console.error('Error getting blogs:', error);
    return []; // Return empty array on error
  }
}

export async function getBlog(slug: string): Promise<Blog> {
  try {
    // Use dynamic import with absolute path
    const { default: Project, frontmatter } = await import(`@/blog/content/${slug}.mdx`);

    return {
      slug,
      metadata: frontmatter,
      content: Project,
    };
  } catch (error) {
    console.error(`Error loading blog ${slug}:`, error);
    throw error; // Re-throw to be handled by caller
  }
}

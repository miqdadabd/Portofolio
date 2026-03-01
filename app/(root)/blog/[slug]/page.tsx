import { Metadata } from 'next';
import { allSlugs, getBlog } from '@/lib/mdx';
import Link from 'next/link';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FaGithub } from 'react-icons/fa';
import { Badge } from '@/components/ui/badge';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const blogData = await getBlog(slug);

  if (!blogData) {
    return { title: 'Not Found', description: 'Blog not found' };
  }

  return {
    title: blogData.metadata.title,
    description: blogData.metadata.summary,
  };
}

export async function generateStaticParams() {
  const slugs = await allSlugs();

  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

const Page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const Blog = await getBlog(slug);

  if (!Blog) {
    notFound();
  }

  const formattedDate = new Date(Blog.metadata.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen">
      {/* Header with gradient overlay */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50" />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <Link href="/blog" className="inline-flex items-center text-sm text-white/70 hover:text-white transition-colors mb-8 group">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to all blog
          </Link>

          <div className="space-y-4  flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 text-white/70">
              <Calendar className="h-4 w-4" />
              <span>{formattedDate}</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">{Blog.metadata.title}</h1>

            <p className="text-xl text-white/80 leading-relaxed">{Blog.metadata.summary}</p>

            <div className="flex flex-wrap gap-4 pt-4">
              {Blog.metadata.repository && (
                <Link href={Blog.metadata.repository} target="_blank" rel="noopener noreferrer" className={cn('inline-flex items-center gap-2 text-sm', 'text-white/70 hover:text-white transition-colors')}>
                  <Badge variant="outline" className="gap-1 px-3 py-1 border-white/20 hover:border-white/40 transition-colors">
                    <FaGithub className="h-4 w-4 text-white" />
                    <span className="text-white">View Repository</span>
                  </Badge>
                </Link>
              )}

              {Blog.metadata.website && (
                <Link href={Blog.metadata.website} target="_blank" rel="noopener noreferrer" className={cn('inline-flex items-center gap-2 text-sm', 'text-white/70 hover:text-white transition-colors')}>
                  <Badge variant="outline" className="gap-1 px-3 py-1 border-white/20 hover:border-white/40 transition-colors">
                    <ExternalLink className="h-4 w-4 text-white" />
                    <span className="text-white">Visit Website</span>
                  </Badge>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none">{Blog.content && <Blog.content />}</div>
        </div>
      </div>
    </div>
  );
};

export default Page;

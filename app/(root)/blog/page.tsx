import { TypewriterEffectSmooth } from '@/components/type-writter-effect';
import { getBlogs } from '@/lib/mdx';
import { BlogCard } from '@/modules/blog/ui/components/card-blog';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
};

const Page = async () => {
  const blog = await getBlogs();

  const words = [{ text: 'B' }, { text: 'l' }, { text: 'o' }, { text: 'g' }];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div>
        <TypewriterEffectSmooth words={words} />
        <div className="text-xs sm:text-base md:text-xl text-muted-foreground mb-8">Explore our latest articles and insights</div>
      </div>
      <section className="space-y-6">
        {blog.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blog.map((blg, index) => {
              const { metadata, slug } = blg;
              return <BlogCard key={blg.slug} metadata={metadata} slug={slug} index={index} />;
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No posts found</h3>
            <p className="text-muted-foreground">Check back later for new content.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Page;

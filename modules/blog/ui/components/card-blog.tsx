'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink } from 'lucide-react';
import { Metadata } from '@/lib/mdx';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { FaGithub } from 'react-icons/fa';
import { Badge } from '@/components/ui/badge';

interface BlogCardProps {
  slug: string;
  metadata: Metadata;
  index: number;
}

export const BlogCard = ({ metadata, slug, index }: BlogCardProps) => {
  const formattedDate = new Date(metadata.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1, // Stagger effect based on index
      }}
      className="h-full"
    >
      <Link href={`/blog/${slug}`} className="block h-full">
        <Card className="bg-black text-white/80 flex flex-col gap-6 rounded-xl border py-6 shadow-sm  h-full overflow-hidden border-white/40 hover:border-white/50 transition-all duration-300">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }} className="h-full flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{formattedDate}</span>
              </div>
              <CardTitle className="text-xl md:text-2xl line-clamp-2">{metadata.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex-grow">
              <div className="min-h-[80px] overflow-hidden">
                <p className="text-muted-foreground line-clamp-3 overflow-ellipsis">{metadata.summary}</p>
              </div>
            </CardContent>
            <CardFooter className=" pt-0 flex flex-wrap gap-2 justify-between">
              <div className="flex gap-2">
                {metadata.repository && (
                  <motion.div whileHover={{ y: -3 }} whileTap={{ y: 0 }}>
                    <div className={cn('inline-flex items-center gap-1 text-sm', 'text-muted-foreground hover:text-white/80 transition-colors')}>
                      <FaGithub className="h-4 w-4" />
                      <span>Repo</span>
                    </div>
                  </motion.div>
                )}
                {metadata.website && (
                  <motion.div whileHover={{ y: -3 }} whileTap={{ y: 0 }}>
                    <div className={cn('inline-flex items-center gap-1 text-sm ml-4', 'text-muted-foreground hover:text-white/80 transition-colors')}>
                      <ExternalLink className="h-4 w-4" />
                      <span>Demo</span>
                    </div>
                  </motion.div>
                )}
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Badge variant="outline" className="hover:bg-white/10 text-white/80">
                  Read more
                </Badge>
              </motion.div>
            </CardFooter>
          </motion.div>
        </Card>
      </Link>
    </motion.div>
  );
};

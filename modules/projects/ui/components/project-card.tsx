'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlobeIcon } from 'lucide-react';
import { cn, IMAGE_FALLBACK } from '@/lib/utils';
import { FaGithub } from 'react-icons/fa';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  category: string | null;
  webUrl: string | null;
  repositoryUrl: string | null;
}

export const ProjectCard = ({ id, title, description, thumbnailUrl, category, webUrl, repositoryUrl }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative h-[400px] w-full overflow-hidden rounded-xl bg-gray-900/50 border border-gray-800"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      onClick={() => setIsHovered((prev) => !prev)}
    >
      {/* Thumbnail with overlay */}
      <div className="absolute inset-0 h-full w-full">
        <Image src={thumbnailUrl || IMAGE_FALLBACK} alt={title} fill className={cn('object-cover transition-all duration-500', isHovered ? 'scale-110 blur-[2px] brightness-50' : 'scale-100')} />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        {/* Category badge */}
        {category && (
          <motion.span className="mb-3 w-fit rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            {category}
          </motion.span>
        )}

        {/* Title */}
        <motion.h3 className="text-xl font-bold text-white" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {title}
        </motion.h3>

        {/* Description - only visible on hover */}
        <motion.p className={cn('mt-2 line-clamp-2 text-sm text-gray-300 transition-all duration-300', isHovered ? 'opacity-100' : 'opacity-0')}>{description}</motion.p>

        {/* Links */}
        <div className={cn('mt-4 flex gap-3 transition-all duration-300', isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <Link href={`/projects/${id}`} className="group/button relative overflow-hidden rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20">
            <span className="relative z-10">View Project</span>
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/40 to-primary/20 opacity-0 transition-opacity group-hover/button:opacity-100" />
          </Link>

          {webUrl && (
            <Link href={webUrl} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20">
              <GlobeIcon className="h-4 w-4" />
            </Link>
          )}

          {repositoryUrl && (
            <Link href={repositoryUrl} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20">
              <FaGithub className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

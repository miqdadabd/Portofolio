'use client';

import { TypewriterEffectSmooth } from '@/components/type-writter-effect';
import { motion } from 'framer-motion';
import { ProjectsSection } from '../sections/projects-section';

export const ProjectsView = () => {
  const words = [{ text: 'P' }, { text: 'r' }, { text: 'o' }, { text: 'j' }, { text: 'e' }, { text: 'c' }, { text: 't' }, { text: 's' }];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div>
        <TypewriterEffectSmooth words={words} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xs sm:text-base md:text-xl text-muted-foreground mb-8">
          Explore my portfolio of projects spanning web development, design, and more.
        </motion.div>
      </div>
      <ProjectsSection />
    </div>
  );
};

'use client';

import { TypewriterEffectSmooth } from '@/components/type-writter-effect';
import { motion } from 'framer-motion';
import { TestimonialSection } from '../sections/testimonial-section';

export const TestimonialView = () => {
  const words = [{ text: 'T' }, { text: 'e' }, { text: 's' }, { text: 't' }, { text: 'i' }, { text: 'm' }, { text: 'o' }, { text: 'n' }, { text: 'i' }, { text: 'a' }, { text: 'l' }, { text: 's' }];
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div>
        <TypewriterEffectSmooth words={words} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xs sm:text-base md:text-xl text-muted-foreground mb-8">
          What clients and collaborators say <span className="text-blue-500">about my work.</span>
        </motion.div>
      </div>
      <TestimonialSection />
    </div>
  );
};

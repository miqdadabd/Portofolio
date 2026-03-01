'use client';

import { motion } from 'framer-motion';
import { TypewriterEffectSmooth } from '@/components/type-writter-effect';
import { ContactSection } from '../sections/contact-section';

export const ContactView = () => {
  const words = [{ text: 'Get' }, { text: 'in' }, { text: 'Touch', className: 'text-blue-500' }];
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div>
        <TypewriterEffectSmooth words={words} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xs sm:text-base md:text-xl text-muted-foreground mb-8">
          Have a question or want to work together? Feel free to reach out.
        </motion.div>
      </div>
      <ContactSection />
    </div>
  );
};

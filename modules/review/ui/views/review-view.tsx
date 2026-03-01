'use client';

import { FormSection } from '../sections/form-section';
import { motion } from 'framer-motion';

export const ReviewView = () => {
  return (
    <div className="w-full h-full bg-[#000319] p-6">
      <div className="w-full mx-auto max-w-xl flex flex-col items-center justify-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="text-center py-4">
          <motion.h1 initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }} className="text-2xl text-muted font-bold">
            Leave a{' '}
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }} className="text-[#CBACF9]">
              Review
            </motion.span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }} className="text-sm text-muted">
            Share your experience with us
          </motion.p>
        </motion.div>
        <FormSection />
      </div>
    </div>
  );
};

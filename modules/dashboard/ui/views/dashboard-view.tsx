'use client';

import { motion, useAnimationControls } from 'framer-motion';
import { useEffect, useState } from 'react';
import { DashboardSection } from '../sections/dashboard-section';

export const DashboardView = () => {
  const [mounted, setMounted] = useState(false);
  const waveControls = useAnimationControls();

  useEffect(() => {
    setMounted(true);

    // Initial wave animation
    waveControls.start('waving');

    // Set up interval for periodic waving
    const waveInterval = setInterval(() => {
      waveControls.start('waving');
    }, 8000); // Wave every 8 seconds

    return () => clearInterval(waveInterval);
  }, [waveControls]);

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  // Animation variants for each letter
  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: 90,
      transformPerspective: 1000,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  // Animation for the wave emoji
  const waveVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      rotate: -45,
      transformPerspective: 1000,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        delay: 1,
        type: 'spring',
        damping: 8,
        stiffness: 100,
      },
    },
    waving: {
      rotate: [0, 15, 0, 15, 0, 15, 0],
      transition: {
        delay: 1.5,
        duration: 1.5,
        ease: 'easeInOut',
      },
    },
  };

  // Split the text into individual letters for animation
  const titleText = 'Hi, Welcome back';
  const titleLetters = titleText.split('');

  if (!mounted) return null;

  return (
    <div className="flex flex-col gap-y-6 pt-2.5 px-4">
      <div className="overflow-hidden">
        <motion.h1 className="text-2xl font-bold tracking-tight flex items-center" initial="hidden" animate="visible" variants={containerVariants} style={{ perspective: 1000 }}>
          {titleLetters.map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className={`inline-block ${letter === 'W' ? 'text-primary' : ''}`}
              whileHover={{
                scale: 1.2,
                color: '#7C3AED',
                y: -5,
                transition: { duration: 0.2 },
              }}
              style={{
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
          <motion.span
            className="ml-2 inline-block"
            variants={waveVariants}
            initial="hidden"
            animate="visible"
            whileHover={{
              scale: 1.5,
              transition: { duration: 0.2 },
            }}
          >
            👋
          </motion.span>
        </motion.h1>
      </div>
      <DashboardSection />
    </div>
  );
};

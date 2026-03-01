'use client';

import { motion, type Variants } from 'framer-motion';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs } from 'react-icons/fa';
import { type JSX, useRef } from 'react';
import { SiNextdotjs, SiTrpc, SiBun, SiDrizzle, SiPrisma, SiTypescript } from 'react-icons/si';
import { BiLogoPostgresql } from 'react-icons/bi';

const techStack = [
  { name: 'React.js', icon: <FaReact className="text-blue-400" />, description: 'Frontend library for building UI' },
  { name: 'Next.js', icon: <SiNextdotjs className="text-white" />, description: 'React framework with SSR & SSG' },
  { name: 'tRPC', icon: <SiTrpc className="text-blue-500" />, description: 'End-to-end typesafe API calls' },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-500" />, description: 'Backend runtime for JavaScript' },
  { name: 'Bun', icon: <SiBun className="text-amber-200" />, description: 'Super-fast JS runtime' },
  { name: 'Drizzle', icon: <SiDrizzle className="text-green-400" />, description: 'Type-safe SQL ORM' },
  { name: 'Prisma', icon: <SiPrisma className="text-blue-600" />, description: 'Modern database ORM' },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-400" />, description: 'Typed superset of JavaScript' },
  { name: 'PostgreSQL', icon: <BiLogoPostgresql className="text-blue-500" />, description: 'Powerful relational database' },
  { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" />, description: 'Markup language for the web' },
  { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" />, description: 'Styling language for web design' },
  { name: 'JavaScript', icon: <FaJs className="text-yellow-400" />, description: 'Main language for web dev' },
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    y: 40,
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'tween',
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const iconVariants: Variants = {
  hidden: {
    scale: 0.8,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
      delay: 0.1,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.2,
      duration: 0.5,
    },
  },
};

interface TechCardProps {
  name: string;
  icon: JSX.Element;
  description: string;
  index: number;
}

const TechCard = ({ name, icon, description, index }: TechCardProps) => {
  const columnDelay = (index % 4) * 0.05;
  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      whileHover={{
        scale: 1.05,
        backgroundColor: 'rgba(39, 39, 42, 0.9)',
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
      className="bg-zinc-800 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-lg transition-colors duration-300 backdrop-blur-sm relative overflow-hidden will-change-transform"
    >
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 opacity-20 z-0"
        style={{
          background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0) 70%)`,
          backgroundSize: '200% 200%',
        }}
      />

      {/* Icon with floating animation */}
      <motion.div variants={iconVariants} className="text-5xl mb-4 relative z-10">
        {icon}
      </motion.div>

      {/* Text content with fade-in animation */}
      <motion.div variants={textVariants} className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-2">{name}</h3>
        <p className="text-sm text-zinc-400">{description}</p>
      </motion.div>
    </motion.div>
  );
};

export const TechStackSection = () => {
  const ref = useRef(null);

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/5"
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              left: `${20 + i * 30}%`,
              top: `${20 + i * 20}%`,
              opacity: 0.1 + i * 0.05,
            }}
          />
        ))}
      </div>

      <div className="text-center mb-12 relative z-10">
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="text-4xl font-bold text-white">
          Tech Stack
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-zinc-400 mt-2">
          The technologies I use to build awesome applications
        </motion.p>
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1, margin: '-100px 0px' }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 max-w-5xl mx-auto relative z-10"
      >
        {techStack.map((tech, index) => (
          <TechCard key={index} name={tech.name} icon={tech.icon} description={tech.description} index={index} />
        ))}
      </motion.div>
    </section>
  );
};

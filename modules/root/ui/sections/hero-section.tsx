'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { BsTwitterX } from 'react-icons/bs';
import { TypewriterEffectSmooth } from '@/components/type-writter-effect';
import { ContainerTextFlip } from '@/components/text-flip';

export const HeroSection = () => {
  const words = [{ text: 'Hello,', className: 'text-blue-500' }, { text: `I'm` }, { text: 'Candra' }];
  const words2 = ['Frontend Developer', 'Backend Developer'];
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Avatar with animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-8 rounded-full border-4 border-blue-500 p-1 overflow-hidden"
            style={{ width: 200, height: 200 }} // Fixed dimensions for perfect circle
          >
            <div className="w-full h-full rounded-full overflow-hidden">
              <Image
                src="/profile.webp"
                width={200}
                height={200}
                alt="Profile Avatar"
                className="w-full h-full object-cover" // This ensures the image covers the area without distortion
                priority
              />
            </div>
          </motion.div>

          {/* Text content with staggered animation */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.5 }} className="max-w-3xl mb-8 flex flex-col items-center">
            <TypewriterEffectSmooth words={words} />
            <ContainerTextFlip words={words2} className="text-xl md:text-2xl" />
            <p className="text-gray-400 max-w-2xl mx-auto">I create beautiful, responsive, and user-friendly web applications with modern technologies. Let's build something amazing together.</p>
          </motion.div>

          {/* Action buttons with hover animation */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }} className="flex flex-wrap justify-center gap-4 mb-12">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-lg text-lg font-medium" asChild>
                <Link href="/contact">
                  Contact Me <Mail className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="black" className="border-blue-500 text-blue-500 hover:bg-blue-950/50 px-8 py-6 rounded-lg text-lg font-medium" asChild>
                <Link href="/projects">
                  View Projects <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social media buttons with staggered and hover animations */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }} className="flex justify-center gap-6">
            {[
              { icon: FaGithub, href: 'https://github.com/chndrwali', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com/in/chndrwali', label: 'LinkedIn' },
              { icon: BsTwitterX, href: 'https://x.com/chndrwali', label: 'Twitter' },
              { icon: FaInstagram, href: 'https://instagram.com/chndrwali', label: 'Instagram' },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/50 border border-blue-500/30 p-3 rounded-full text-blue-400 hover:text-blue-300 hover:border-blue-400 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.7 + index * 0.1 },
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 5,
                  backgroundColor: 'rgba(59, 130, 246, 0.2)',
                }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="sr-only">{social.label}</span>
                <social.icon className="h-6 w-6" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

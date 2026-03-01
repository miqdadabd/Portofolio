'use client';

import { CodeBlock } from '@/components/code-block';
import { ContainerTextFlip } from '@/components/text-flip';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export const TextSection = () => {
  const words = ['better', 'modern', 'beautiful', 'awesome'];

  const code = `
type Profile = Readonly<{
  name: string;
  birthDate: string;
  maritalStatus: "Single" | "Married";
  gender: "Male" | "Female";
  nationality: string;
}>;

const candraProfile: Profile = {
  name: "Candra Wali Sanjaya",
  birthDate: "Bandung, May 15, 2001",
  maritalStatus: "Single",
  gender: "Male",
  nationality: "Indonesian",
};

console.log(candraProfile);
`;

  return (
    <div className="flex flex-col-reverse md:flex-row items-center gap-8">
      <div className="w-full max-w-xl">
        <CodeBlock filename="Profile.ts" language="typescript" code={code} highlightLines={[11, 13]} />
      </div>
      <div>
        <motion.h1
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          className={cn('relative mb-6 max-w-2xl text-left text-4xl leading-normal font-bold tracking-tight  md:text-6xl text-zinc-100')}
          layout
        >
          <div className="inline-block">
            Make your websites look 10x <ContainerTextFlip words={words} />
          </div>
        </motion.h1>
        <p className="mt-4 text-lg text-zinc-400">Improve your UI with modern, structured, and well-typed code.</p>
      </div>
    </div>
  );
};

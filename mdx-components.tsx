import React from 'react';
import Image from 'next/image';
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import { cn, IMAGE_FALLBACK } from '@/lib/utils';
import clsx from 'clsx';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/cjs/styles/prism';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    h1: ({ className, ...props }) => <h1 className={cn('mt-8 scroll-m-20 text-4xl font-bold tracking-tight text-white', 'border-b border-white/10 pb-4 mb-4', className)} {...props} />,
    h2: ({ className, ...props }) => <h2 className={cn('mt-12 scroll-m-20 text-3xl font-semibold tracking-tight text-white', 'border-b border-white/10 pb-2', className)} {...props} />,
    h3: ({ className, ...props }) => <h3 className={cn('mt-8 scroll-m-20 text-2xl font-semibold tracking-tight text-white', className)} {...props} />,
    h4: ({ className, ...props }) => <h4 className={cn('mt-8 scroll-m-20 text-xl font-semibold tracking-tight text-white', className)} {...props} />,
    h5: ({ className, ...props }) => <h5 className={cn('mt-8 scroll-m-20 text-lg font-semibold tracking-tight text-white', className)} {...props} />,
    h6: ({ className, ...props }) => <h6 className={cn('mt-8 scroll-m-20 text-base font-semibold tracking-tight text-white', className)} {...props} />,
    a: ({ className, ...props }) => <Link target="_blank" className={cn('font-medium text-white hover:text-white/80 underline underline-offset-4 transition-colors', className)} {...props} />,
    p: ({ className, ...props }) => <p className={cn('leading-7 text-white/70 my-6', className)} {...props} />,
    ul: ({ className, ...props }) => <ul className={cn('my-6 ml-6 list-disc text-white space-y-2', className)} {...props} />,
    ol: ({ className, ...props }) => <ol className={cn('my-6 ml-6 list-decimal text-white space-y-2', className)} {...props} />,
    li: ({ className, ...props }) => <li className={cn('mt-2 text-white', className)} {...props} />,
    blockquote: ({ className, ...props }) => <blockquote className={cn('mt-6 border-l-4 border-primary pl-6 italic text-white', 'bg-white/5 py-4 pr-4 rounded-r-md', className)} {...props} />,
    img: async ({ className, src, alt, ...props }) => {
      const img = await import(`@/blog/img/${src}`);
      return <Image className={clsx('rounded-md border border-zinc-200', className)} src={JSON.parse(JSON.stringify(img)) || IMAGE_FALLBACK} width={750} height={750} alt={alt} {...props} />;
    },
    hr: ({ ...props }) => <hr className="my-8 border-white/10" {...props} />,
    table: ({ className, ...props }) => (
      <div className="w-full my-8 overflow-auto rounded-lg border border-white/10">
        <table className={cn('w-full text-white', className)} {...props} />
      </div>
    ),
    tr: ({ className, ...props }) => <tr className={cn('m-0 border-t border-white/10 p-0 even:bg-white/5 text-white', className)} {...props} />,
    th: ({ className, ...props }) => <th className={cn('border border-white/10 px-4 py-2 text-left font-bold bg-white/10 text-white', '[&[align=center]]:text-center [&[align=right]]:text-right', className)} {...props} />,
    td: ({ className, ...props }) => <td className={cn('border border-white/10 px-4 py-2 text-left text-white', '[&[align=center]]:text-center [&[align=right]]:text-right', className)} {...props} />,
    pre: ({ className, ...props }) => {
      // We directly return the pre element with its children
      // The code component below will handle the syntax highlighting
      return <pre className={clsx('mt-6 mb-4 overflow-x-auto rounded-lg bg-zinc-900 py-4', className)} {...props} />;
    },
    code: ({ className, children, ...props }) => {
      // Check if this is a code block (has a language class) or inline code
      const match = /language-(\w+)/.exec(className || '');

      if (match) {
        // This is a code block with a language
        const language = match[1];
        return (
          <SyntaxHighlighter language={language} style={atomDark} showLineNumbers wrapLines className="rounded-md" {...props}>
            {String(children).trim()}
          </SyntaxHighlighter>
        );
      }

      // This is inline code
      return (
        <code className={clsx('relative rounded-sm border bg-zinc-800 py-[0.2rem] px-[0.3rem] font-mono text-sm text-white', className)} {...props}>
          {children}
        </code>
      );
    },
  };
}

import * as React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';

function TextareaGradient({ className, ...props }: React.ComponentProps<'textarea'>) {
  const radius = 200; // change this to increase the rdaius of the hover effect
  const [visible, setVisible] = React.useState(false);

  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: any) {
    let { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  return (
    <motion.div
      style={{
        background: useMotionTemplate`
            radial-gradient(
              ${visible ? radius + 'px' : '0px'} circle at ${mouseX}px ${mouseY}px,
hsl(219, 97.60%, 49.00%),
              transparent 80%
            )
          `,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="group/input rounded-lg p-[2px] transition duration-300"
    >
      <textarea
        data-slot="textarea"
        className={cn(
          'shadow-input placeholder:text-neutral-600 flex min-h-[150px] w-full rounded-md border border-neutral-600 resize-none bg-black px-3 py-2 text-sm text-white transition duration-400   focus-visible:ring-[2px] focus-visible:ring-neutral-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50  shadow-[0px_0px_1px_1px_#404040]',
          className
        )}
        {...props}
      />
    </motion.div>
  );
}
export { TextareaGradient };

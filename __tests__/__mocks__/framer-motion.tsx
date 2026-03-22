import React from 'react';

const motion = new Proxy(
  {},
  {
    get: (_target, prop: string) => {
      return React.forwardRef(
        ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }, ref: React.Ref<HTMLElement>) => {
          // Filter out framer-motion specific props
          const filteredProps: Record<string, unknown> = {};
          for (const [key, value] of Object.entries(props)) {
            if (
              !['initial', 'animate', 'exit', 'transition', 'variants', 'whileHover', 'whileInView', 'viewport'].includes(key)
            ) {
              filteredProps[key] = value;
            }
          }
          return React.createElement(prop, { ...filteredProps, ref }, children);
        }
      );
    },
  }
);

const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const useReducedMotion = () => false;

export { motion, AnimatePresence, useReducedMotion };

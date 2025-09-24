'use client';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

export function AnimatedBeam() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute h-[2px] w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { left: '-50%', top: '10%' },
          visible: {
            left: '150%',
            top: '10%',
            transition: { duration: 2, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
          },
        }}
      />
      <motion.div
        className="absolute h-1/2 w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent"
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { top: '-50%', left: '20%' },
          visible: {
            top: '150%',
            left: '20%',
            transition: { duration: 2.5, repeat: Infinity, repeatDelay: 4, ease: 'linear' },
          },
        }}
      />
       <motion.div
        className="absolute h-[2px] w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { right: '-50%', top: '90%' },
          visible: {
            right: '150%',
            top: '90%',
            transition: { duration: 2, delay: 1, repeat: Infinity, repeatDelay: 3.5, ease: 'linear' },
          },
        }}
      />
       <motion.div
        className="absolute h-1/2 w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent"
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { bottom: '-50%', right: '20%' },
          visible: {
            bottom: '150%',
            right: '20%',
            transition: { duration: 2.5, delay: 0.5, repeat: Infinity, repeatDelay: 4.5, ease: 'linear' },
          },
        }}
      />
    </div>
  );
}

export function AnimatedGradientBackground({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative isolate min-h-screen w-full bg-background">
            <div
                className="fixed inset-0 -z-10 h-full w-full"
                style={{
                    backgroundImage:
                    'radial-gradient(circle at 10% 20%, hsl(var(--primary) / 0.1), transparent 30%),' +
                    'radial-gradient(circle at 80% 30%, hsl(var(--accent) / 0.1), transparent 30%),' +
                    'radial-gradient(circle at 20% 80%, hsl(280 100% 60% / 0.1), transparent 30%)',
                }}
            />
            <div className="fixed inset-0 -z-20 h-full w-full bg-background bg-[size:30px_30px] bg-repeat"
                 style={{
                    backgroundImage: 'linear-gradient(0deg, transparent 29px, hsl(var(--border)) 30px), linear-gradient(90deg, transparent 29px, hsl(var(--border)) 30px)'
                 }} />

            <AnimatedBeam />
            {children}
      </div>
    );
}

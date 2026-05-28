export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.3 },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
};

export const glassEntrance = {
  initial: { opacity: 0, backdropFilter: 'blur(0px)' },
  animate: { opacity: 1, backdropFilter: 'blur(12px)' },
  transition: { duration: 0.5 },
};

export const slideFromRight = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: '100%', opacity: 0 },
  transition: { duration: 0.3 },
};

export const slideFromLeft = {
  initial: { x: '-100%', opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: '-100%', opacity: 0 },
  transition: { duration: 0.3 },
};

export const slideFromBottom = {
  initial: { y: '100%', opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: '100%', opacity: 0 },
  transition: { duration: 0.3 },
};

export const slideFromTop = {
  initial: { y: '-100%', opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: '-100%', opacity: 0 },
  transition: { duration: 0.3 },
};

export const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
  },
};

export const bounceAnimation = {
  animate: {
    y: [0, -10, 0],
  },
  transition: {
    duration: 1.5,
    repeat: Infinity,
  },
};

export const rotateAnimation = {
  animate: {
    rotate: 360,
  },
  transition: {
    duration: 3,
    repeat: Infinity,
  },
};

export const numberCountUp = (target: number, duration: number = 1) => ({
  from: 0,
  to: target,
  duration,
  ease: 'easeOut' as const,
});

export const borderPulse = {
  animate: {
    boxShadow: [
      '0 0 0 0px rgba(16, 185, 129, 0.7)',
      '0 0 0 10px rgba(16, 185, 129, 0)',
    ],
  },
  transition: {
    duration: 1.5,
    repeat: Infinity,
  },
};

export const glowAnimation = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(16, 185, 129, 0)',
      '0 0 40px rgba(16, 185, 129, 0.6)',
      '0 0 20px rgba(16, 185, 129, 0)',
    ],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

export const shimmer = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 0%'],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
  },
};

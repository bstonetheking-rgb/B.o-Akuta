import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function FloatingPanel({
  children,
  className = '',
  id,
  variant = 'white',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.98', 'start 0.35'],
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [0.975, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useSpring(rawScale, { stiffness: 180, damping: 26, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 180, damping: 26, mass: 0.7 });

  const baseClass =
    variant === 'navy' ? 'floating-panel-navy' : 'floating-panel';

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ scale, y }}
      initial={{ opacity: 0.92 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 will-change-transform ${className}`}
    >
      <div className={baseClass}>{children}</div>
    </motion.section>
  );
}

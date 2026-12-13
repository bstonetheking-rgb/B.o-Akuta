import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { IMAGES } from '../data/firmData';

export default function SkyBackdrop() {
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 3200], [0, -160]);
  const yShift = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.8 });

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#9FD0F2] via-[#BBE0F8] to-[#A9D6F5] pointer-events-none"
    >
      <motion.div
        style={{ y: yShift }}
        animate={{
          x: [0, -24, 0],
          scale: [1.12, 1.15, 1.12],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-14 -left-8 -right-8 h-[130vh] will-change-transform"
      >
        <img
          src={IMAGES.skyBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#A9D6F5]/15 via-transparent to-[#A9D6F5]/30" />
      </motion.div>
    </div>
  );
}

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function MagneticArrowButton({
  to,
  label,
  variant = 'light',
  className = '',
}) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    mx.set(relX);
    my.set(relY);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const isDark = variant === 'dark';

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      <Link
        to={to}
        className={`group inline-flex items-center gap-2.5 rounded-full pl-5 pr-2 py-2 text-xs font-semibold tracking-wide transition-shadow duration-200 whitespace-nowrap shrink-0 ${
          isDark
            ? 'bg-[#101D25] text-white shadow-sm hover:shadow-md'
            : 'bg-white text-[#101D25] shadow-sm hover:shadow-md'
        }`}
      >
        <span>{label}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12 ${
            isDark ? 'bg-white/15 text-white' : 'bg-[#EDF5FA] text-[#101D25]'
          }`}
        >
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
        </span>
      </Link>
    </motion.div>
  );
}

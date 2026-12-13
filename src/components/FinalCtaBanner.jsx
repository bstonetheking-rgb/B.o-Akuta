import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import MagneticArrowButton from './MagneticArrowButton';
import { IMAGES } from '../data/firmData';

export default function FinalCtaBanner({
  headline = 'Need Legal Guidance?',
  supportingText = 'Clear answers. Trusted support. Professional legal representation.',
  buttonLabel = 'REQUEST A CONSULTATION',
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawImgY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const imgY = useSpring(rawImgY, { stiffness: 120, damping: 24 });

  return (
    <section
      ref={containerRef}
      className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[28px] lg:rounded-[32px] bg-[#101D25] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-[0_24px_54px_-16px_rgba(16,29,37,0.25)]">
        <motion.img
          style={{ y: imgY, scale: 1.12 }}
          src={IMAGES.ctaDocuments}
          alt="Legal contract documentation and fountain pen on dark desk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101D25]/80 via-[#101D25]/75 to-[#101D25]/90" />

        <div className="relative z-10 mx-auto max-w-2xl space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-white">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            {supportingText}
          </p>
          <div className="pt-2">
            <MagneticArrowButton to="/contact" label={buttonLabel} variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

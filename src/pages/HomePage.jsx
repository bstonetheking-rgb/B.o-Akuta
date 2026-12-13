import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  UserRound,
} from 'lucide-react';
import BrandMark from '../components/BrandMark';
import Navbar, { MobileHeroHeader } from '../components/Navbar';
import IconMap from '../components/IconMap';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import ScrollRevealText from '../components/ScrollRevealText';
import PageTransition from '../components/PageTransition';
import {
  ADVANTAGES,
  CLIENT_STORIES_PLACEHOLDERS,
  FAQ_ITEMS,
  FIRM_INFO,
  IMAGES,
  PLACEHOLDER_STATS,
} from '../data/firmData';
import { PRACTICE_AREAS } from '../data/practiceAreas';

const PRACTICE_PHOTOS = [
  IMAGES.practiceAdvisory,
  IMAGES.aboutCounsel,
  IMAGES.insightsArchitecture,
  IMAGES.heroTeam,
  IMAGES.aboutCounsel,
  IMAGES.practiceAdvisory,
  IMAGES.ctaDocuments,
  IMAGES.insightsArchitecture,
];

function AnimatedStatNumber({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const isNumericOnly = /^\d+$/.test(value);
  const target = isNumericOnly ? parseInt(value, 10) : 0;
  const [displayCount, setDisplayCount] = useState(isNumericOnly ? '00' : value);

  useEffect(() => {
    if (!inView || !isNumericOnly) return;
    let frameId;
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(eased * target);
      setDisplayCount(String(current).padStart(2, '0'));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, isNumericOnly, target]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="font-display text-4xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#101D25] tabular-nums"
    >
      {displayCount}
    </motion.span>
  );
}

export default function HomePage() {
  const [activePracticeIdx, setActivePracticeIdx] = useState(0);
  const [activeAdvantage, setActiveAdvantage] = useState('commitment');
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const [storyIndex, setStoryIndex] = useState(0);
  const [expandedStory, setExpandedStory] = useState(false);

  // Hero photo subtle scroll parallax
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useSpring(useTransform(heroScroll, [0, 1], [0, 44]), {
    stiffness: 120,
    damping: 26,
  });

  // Tilted floating photo interactive 3D pointer tilt inside Practice Areas
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const springTiltY = useSpring(tiltY, { stiffness: 200, damping: 22 });

  const handlePracticeAreaPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(nx * 8);
    tiltX.set(-ny * 6);
  };

  const handlePracticeAreaPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const activeStory = CLIENT_STORIES_PLACEHOLDERS[storyIndex];

  const handlePrevStory = () => {
    setExpandedStory(false);
    setStoryIndex((prev) =>
      prev === 0 ? CLIENT_STORIES_PLACEHOLDERS.length - 1 : prev - 1
    );
  };

  const handleNextStory = () => {
    setExpandedStory(false);
    setStoryIndex((prev) =>
      prev === CLIENT_STORIES_PLACEHOLDERS.length - 1 ? 0 : prev + 1
    );
  };

  const handleStoryDragEnd = (_event, info) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNextStory();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrevStory();
    }
  };

  // Vertical glide offset for the floating tilted photo alongside the 8 rows
  const floatingPhotoOffset = Math.min(activePracticeIdx * 52, 310);
  const floatingPhotoRotate = activePracticeIdx % 2 === 0 ? 3.5 : -3.5;

  return (
    <PageTransition>
      <div className="space-y-5 sm:space-y-8 pt-0 sm:pt-6 pb-6">
        {/* 1. HERO FLOATING WHITE PANEL WITH CHOREOGRAPHED SPRING ENTRANCE */}
        <section ref={heroRef} className="mx-auto w-full max-w-[1320px] px-0 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }}
            className="floating-panel !rounded-t-none !border-x-0 !border-t-0 sm:!rounded-[28px] lg:!rounded-[32px] sm:!border p-4 sm:p-5 lg:p-6"
          >
            {/* Clean single-row Mobile Header above photo (never overlaps faces or clips right edge) */}
            <MobileHeroHeader />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
              {/* Left Editorial Column (desktop sidebar / mobile lower quick-info block) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="order-3 lg:order-1 lg:col-span-4 flex flex-col justify-between px-2 py-2 sm:px-4 sm:py-4 lg:py-6 lg:px-5"
              >
                <div className="hidden lg:block">
                  <Link to="/" className="inline-block">
                    <BrandMark />
                  </Link>
                </div>

                <div className="my-2 lg:my-8 space-y-3 border-t border-slate-100 pt-5 lg:border-t-0 lg:pt-0">
                  <p className="text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                    <span className="font-medium text-[#17232B]">{FIRM_INFO.name}</span> is a
                    principled legal practice in {FIRM_INFO.location}, delivering dependable
                    advisory, documentation, and courtroom representation for individuals and
                    enterprises.
                  </p>
                  <p className="text-xs text-[#77828B]">
                    {FIRM_INFO.location} · {FIRM_INFO.phoneDisplay}
                  </p>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-5">
                  <ul className="space-y-2.5">
                    {PRACTICE_AREAS.slice(0, 3).map((area, idx) => (
                      <motion.li
                        key={area.slug}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.22 + idx * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <Link
                          to={`/practice-areas/${area.slug}`}
                          className="group flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#17232B] transition-colors hover:text-[#356384]"
                        >
                          <span>{area.shortTitle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#77828B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-2">
                    <Link
                      to="/practice-areas"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-75 transition-opacity"
                    >
                      <span>View All Services</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <span className="text-xs font-semibold text-[#77828B] tabular-nums">
                      +5 more
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Right Rounded Hero Photograph Frame */}
              <div className="order-1 lg:order-2 lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 165, damping: 24, delay: 0.06 }}
                  className="group relative flex aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[600px] flex-col justify-between overflow-hidden rounded-[18px] sm:rounded-[22px] lg:rounded-[24px] bg-[#101D25] p-5 sm:p-7 lg:p-9"
                >
                  <motion.img
                    style={{ y: heroImgY }}
                    src={IMAGES.heroTeam}
                    alt="Nigerian lawyers in formal business attire at B.O Akuta & Co"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-[108%] w-full object-cover object-top lg:object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform"
                  />
                  {/* Scrims only needed prominently on desktop where text overlays photo */}
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-b from-[#101D25]/70 via-transparent to-[#101D25]/92" />
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-tr from-[#101D25]/80 via-transparent to-transparent" />

                  <div className="relative z-20 hidden lg:block">
                    <Navbar variant="hero-embedded" />
                  </div>

                  {/* Desktop Hero Headline & Actions inside photo */}
                  <div className="relative z-10 mt-auto hidden lg:flex items-end justify-between gap-6 pt-24">
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="max-w-xl space-y-4"
                    >
                      <h1 className="font-display text-5xl lg:text-[54px] font-semibold leading-[1.06] tracking-tight text-white">
                        Your Trusted Partner in Law.
                      </h1>
                      <p className="text-base text-white/85 leading-relaxed max-w-lg">
                        Providing thoughtful legal guidance, strategic representation and trusted
                        counsel to individuals and businesses.
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                          <Link
                            to="/practice-areas"
                            className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#101D25] shadow-sm whitespace-nowrap shrink-0"
                          >
                            <span>Explore Our Services</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#101D25]/55 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/15 whitespace-nowrap shrink-0"
                          >
                            <span>Contact Our Firm</span>
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>

                    <motion.a
                      href="#about-overview"
                      aria-label="Scroll to firm overview"
                      whileHover={{ y: 3, scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#101D25]"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </motion.a>
                  </div>
                </motion.div>
              </div>

              {/* Clean Mobile/Tablet Hero Headline & CTAs directly below photo (zero overlap) */}
              <div className="order-2 lg:hidden px-2 pt-2 space-y-4">
                <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-tight text-[#101D25]">
                  Your Trusted Partner in Law.
                </h1>
                <p className="text-sm sm:text-base text-[#77828B] leading-relaxed">
                  Providing thoughtful legal guidance, strategic representation and trusted counsel
                  to individuals and businesses.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/practice-areas"
                    className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-5 py-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Services</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-3 text-xs sm:text-sm font-semibold text-[#101D25] whitespace-nowrap shrink-0"
                  >
                    <span>Contact Our Firm</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 2. ABOUT SPLIT + SCROLL-REVEAL EDITORIAL TEXT + SPRING CONCENTRIC CIRCLES */}
        <FloatingPanel id="about-overview" variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm font-medium text-[#77828B]">Our Mission</span>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-70 transition-opacity"
              >
                <span>Read More</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Split Editorial Layout */}
            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className="group h-full min-h-[280px] overflow-hidden rounded-[22px] bg-[#101D25]"
                >
                  <img
                    src={IMAGES.aboutCounsel}
                    alt="Legal professionals reviewing documentation at a conference table"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </motion.div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between rounded-[22px] bg-[#EDF5FA]/65 p-6 sm:p-8 lg:p-10 border border-[#101D25]/5">
                <div className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-semibold leading-[1.16] tracking-tight text-[#101D25]">
                    A Law Firm Built on Trust and Excellence.
                  </h2>
                  <ScrollRevealText
                    text="At B.O Akuta & Co, we approach every legal instruction with discipline, discretion, and practical clarity. Whether advising businesses on commercial agreements or representing individuals in property and civil disputes, our focus remains protecting your rights and long-term interests."
                    className="text-[15px] sm:text-base text-[#17232B] leading-relaxed"
                  />
                  <p className="text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                    From our practice in Asaba, Delta State, we deliver responsive communication,
                    rigorous legal analysis, and structured representation tailored to each
                    client&apos;s circumstances.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#101D25]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#77828B]">
                    Confidentiality · Diligence · Client Focus
                  </span>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D25] hover:underline underline-offset-4"
                  >
                    <span>Explore Our Philosophy</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Concentric Spring Circular Statistics (matching frames 00:05-00:07) */}
            <div className="mt-12 border-t border-slate-100 pt-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-0 items-center justify-items-center">
                {PLACEHOLDER_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    whileHover={{ scale: 1.04 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 22,
                      delay: idx * 0.08,
                    }}
                    className="flex h-56 w-56 sm:h-52 sm:w-52 lg:h-[276px] lg:w-[276px] flex-col items-center justify-center rounded-full border border-slate-200/90 bg-white/80 p-6 text-center transition-colors duration-300 hover:border-[#A9D6F5] hover:bg-[#EDF5FA]/45"
                  >
                    <AnimatedStatNumber value={stat.value} />
                    <span className="mt-2.5 text-xs sm:text-sm font-medium text-[#17232B]">
                      {stat.label}
                    </span>
                    <span className="mt-1 text-[11px] text-[#77828B]">{stat.note}</span>
                  </motion.div>
                ))}
              </div>
              <p className="mt-6 text-center text-xs text-[#77828B]">
                Figures marked as editable placeholders are layout samples only and should be
                updated with verified firm records.
              </p>
            </div>
          </div>
        </FloatingPanel>

        {/* 3. OUR AREAS OF PRACTICE (DARK NAVY INTERACTIVE ROWS + FLOATING TILTED PHOTO CARD) */}
        <FloatingPanel variant="navy">
          <div
            onPointerMove={handlePracticeAreaPointerMove}
            onPointerLeave={handlePracticeAreaPointerLeave}
            className="px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
              <div className="space-y-2">
                <span className="text-xs sm:text-sm font-medium text-[#A9D6F5]">
                  Legal Capabilities
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white">
                  Our Areas of Practice.
                </h2>
              </div>

              <Link
                to="/practice-areas"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#A9D6F5] transition-colors shrink-0"
              >
                <span>View All Services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Interactive Reference Accordion List + Floating Tilted Photograph */}
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 8 Interactive Practice Area Rows */}
              <div className="lg:col-span-8 divide-y divide-white/10">
                {PRACTICE_AREAS.map((area, idx) => {
                  const isActive = activePracticeIdx === idx;
                  return (
                    <div
                      key={area.slug}
                      onMouseEnter={() => setActivePracticeIdx(idx)}
                      className="py-5 sm:py-6"
                    >
                      <button
                        type="button"
                        onClick={() => setActivePracticeIdx(idx)}
                        aria-expanded={isActive}
                        className="flex w-full items-center justify-between gap-4 text-left group"
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                              isActive
                                ? 'bg-[#A9D6F5] text-[#101D25]'
                                : 'bg-white/10 text-[#A9D6F5] group-hover:bg-white/20'
                            }`}
                          >
                            <IconMap name={area.iconName} className="h-5 w-5" />
                          </span>
                          <h3
                            className={`font-display text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight transition-colors duration-200 ${
                              isActive
                                ? 'text-white'
                                : 'text-white/75 group-hover:text-white'
                            }`}
                          >
                            {area.title}
                          </h3>
                        </div>

                        <span
                          className={`text-xs font-semibold tabular-nums transition-colors ${
                            isActive ? 'text-[#A9D6F5]' : 'text-white/40'
                          }`}
                        >
                          {area.number}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 280,
                              damping: 28,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pl-14 pt-3.5 pr-4 space-y-3">
                              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-xl">
                                {area.shortDescription}
                              </p>
                              <Link
                                to={`/practice-areas/${area.slug}`}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A9D6F5] hover:text-white transition-colors"
                              >
                                <span>Learn More</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Right Spring-Gliding Tilted Floating Photo Card (matches frames 00:08-00:10) */}
              <div className="hidden lg:block lg:col-span-4 relative min-h-[540px]">
                <motion.div
                  animate={{
                    y: floatingPhotoOffset,
                    rotate: floatingPhotoRotate,
                  }}
                  style={{
                    rotateX: springTiltX,
                    rotateY: springTiltY,
                    transformPerspective: 900,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 210,
                    damping: 24,
                    mass: 0.85,
                  }}
                  className="sticky top-28 overflow-hidden rounded-[24px] border border-white/15 bg-[#182833] shadow-2xl will-change-transform"
                >
                  <div className="relative h-[260px] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePracticeIdx}
                        src={PRACTICE_PHOTOS[activePracticeIdx]}
                        alt={PRACTICE_AREAS[activePracticeIdx].title}
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D25]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A9D6F5]">
                          {PRACTICE_AREAS[activePracticeIdx].number} · Practice Focus
                        </p>
                        <p className="font-display text-sm font-semibold text-white">
                          {PRACTICE_AREAS[activePracticeIdx].title}
                        </p>
                      </div>
                      <Link
                        to={`/practice-areas/${PRACTICE_AREAS[activePracticeIdx].slug}`}
                        aria-label={`Open ${PRACTICE_AREAS[activePracticeIdx].title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#101D25] transition-transform hover:scale-105"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* 4. OUR ADVANTAGES (SPRING MORPHING 3-COLUMN CARDS) */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs sm:text-sm font-medium text-[#77828B]">Why Choose Us</span>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#101D25]">
                  Our Advantages.
                </h2>
              </div>
              <p className="text-sm text-[#77828B] max-w-md">
                Three pillars guiding every brief, consultation, and representation we undertake.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {ADVANTAGES.map((item) => {
                const isActive = activeAdvantage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    onMouseEnter={() => setActiveAdvantage(item.id)}
                    onClick={() => setActiveAdvantage(item.id)}
                    className={`relative flex min-h-[270px] sm:min-h-[300px] flex-col justify-between overflow-hidden rounded-[22px] p-6 sm:p-7 text-left bg-[#EDF5FA] transition-colors ${
                      isActive ? 'text-white' : 'text-[#101D25]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-advantage-bg"
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        className="absolute inset-0 bg-[#101D25] rounded-[22px] shadow-lg"
                      />
                    )}

                    <div className="relative z-10 flex w-full justify-end">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200 ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-[#101D25] text-white'
                        }`}
                      >
                        <IconMap name={item.iconName} className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="relative z-10 space-y-3 pt-10">
                      <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight">
                        {item.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed transition-colors ${
                          isActive ? 'text-white/80' : 'text-[#77828B]'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </FloatingPanel>

        {/* 5. NEED LEGAL GUIDANCE? DARK NAVY PARALLAX PHOTOGRAPHIC BANNER */}
        <FinalCtaBanner />

        {/* 6. CLIENT STORIES (DRAGGABLE SPRING CAROUSEL — CLEARLY MARKED PLACEHOLDERS) */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#101D25]">
                  Client Stories
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#77828B]">
                  Sample placeholder entries for layout preview — drag or use arrows to browse.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handlePrevStory}
                  aria-label="Previous sample story"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#101D25] transition-colors hover:bg-[#EDF5FA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleNextStory}
                  aria-label="Next sample story"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#101D25] transition-colors hover:bg-[#EDF5FA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="mt-8 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={storyIndex}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleStoryDragEnd}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 26 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch cursor-grab active:cursor-grabbing"
                >
                  {/* Portrait Placeholder Card */}
                  <div className="lg:col-span-4 flex flex-col justify-between rounded-[22px] bg-[#101D25] p-6 sm:p-7 text-white min-h-[260px]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#A9D6F5]">
                        {activeStory.label}
                      </span>
                      <span className="text-xs text-white/50 tabular-nums">
                        0{storyIndex + 1} / 0{CLIENT_STORIES_PLACEHOLDERS.length}
                      </span>
                    </div>

                    <div className="my-6 flex flex-col items-center justify-center py-4 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#A9D6F5]">
                        <UserRound className="h-9 w-9" />
                      </div>
                      <p className="mt-4 font-display text-base font-semibold text-white">
                        {activeStory.author}
                      </p>
                      <p className="mt-1 text-xs text-white/65">{activeStory.role}</p>
                    </div>

                    <p className="text-[11px] text-white/50 border-t border-white/10 pt-3">
                      Client photo &amp; review placeholder — update prior to publication.
                    </p>
                  </div>

                  {/* Active Sample Story Card */}
                  <div className="lg:col-span-8 flex flex-col justify-between rounded-[22px] bg-[#EDF5FA]/65 p-6 sm:p-8 lg:p-10 border border-[#101D25]/5">
                    <div className="space-y-4">
                      <p className="text-xs font-medium text-[#77828B]">{activeStory.label}</p>
                      <blockquote className="font-display text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.35] text-[#101D25]">
                        &ldquo;{activeStory.quote}&rdquo;
                      </blockquote>

                      <AnimatePresence initial={false}>
                        {expandedStory && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                            className="overflow-hidden text-sm text-[#77828B] leading-relaxed"
                          >
                            {activeStory.summary}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#101D25]/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setExpandedStory((prev) => !prev)}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-75 transition-opacity"
                      >
                        <span>{expandedStory ? 'Show Less' : 'Read Note'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {CLIENT_STORIES_PLACEHOLDERS.map((story, idx) => (
                          <button
                            key={story.id}
                            type="button"
                            onClick={() => {
                              setStoryIndex(idx);
                              setExpandedStory(false);
                            }}
                            aria-label={`View sample story ${idx + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              idx === storyIndex ? 'w-7 bg-[#101D25]' : 'w-2 bg-[#101D25]/25'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FloatingPanel>

        {/* 7. FREQUENTLY ASKED QUESTIONS (SPRING LAYOUT ACCORDION) */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="text-xs sm:text-sm font-medium text-[#77828B]">
                    Client Guidance
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#101D25]">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-sm text-[#77828B] leading-relaxed">
                    Answers to common questions about consultations, fee clarity, remote sessions,
                    and urgent legal matters.
                  </p>
                </div>

                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-75 transition-opacity"
                  >
                    <span>Ask a Question</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                      className={`overflow-hidden rounded-[18px] transition-colors duration-300 ${
                        isOpen ? 'bg-[#101D25] text-white' : 'bg-[#EDF5FA] text-[#101D25]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                      >
                        <span className="font-display text-base sm:text-lg font-medium leading-snug">
                          {item.question}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen ? 'bg-white/15 text-white' : 'bg-white text-[#101D25]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-[15px] leading-relaxed text-white/80">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </FloatingPanel>
      </div>
    </PageTransition>
  );
}

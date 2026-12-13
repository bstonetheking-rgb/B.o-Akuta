import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import ScrollRevealText from '../components/ScrollRevealText';
import PageTransition from '../components/PageTransition';
import { FIRM_INFO, IMAGES } from '../data/firmData';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Thorough Fact & Document Review',
    description:
      'Every matter begins with an unhurried examination of agreements, correspondence, statutory timelines, and factual context before legal options are recommended.',
  },
  {
    number: '02',
    title: 'Candid Risk Assessment',
    description:
      'We provide clear, realistic assessments of strengths, vulnerabilities, potential timelines, and cost considerations so clients can make informed decisions.',
  },
  {
    number: '03',
    title: 'Strategic Execution & Confidentiality',
    description:
      'Whether drafting protective commercial instruments or advocating in court, we uphold strict client confidentiality and meticulous preparation.',
  },
  {
    number: '04',
    title: 'Responsive Client Communication',
    description:
      'Clients receive clear updates in plain language—avoiding unnecessary legal jargon while keeping every milestone transparent.',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Firm Introduction White Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs sm:text-sm font-medium text-[#77828B]">
                  About Us · {FIRM_INFO.location}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                  Principled Legal Practice. Built on Trust.
                </h1>
                <ScrollRevealText
                  text={`${FIRM_INFO.name} is a dedicated law firm in Asaba, Delta State, Nigeria, providing thoughtful legal advisory, precision documentation, and steady representation for individuals, families, and commercial enterprises.`}
                  className="text-base sm:text-lg text-[#17232B] leading-relaxed"
                />
                <p className="text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                  Legal decisions shape businesses, property security, and personal peace of mind.
                  Our practice focuses on giving clients clear legal footing—identifying risks early,
                  structuring sound agreements, and representing client interests with integrity.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/practice-areas"
                      className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1C303D]"
                    >
                      <span>Explore Practice Areas</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-6 py-3 text-xs sm:text-sm font-semibold text-[#101D25] transition-colors hover:bg-[#DDECF7]"
                    >
                      <span>Contact Our Office</span>
                    </Link>
                  </motion.div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="group overflow-hidden rounded-[24px] bg-[#101D25]">
                  <img
                    src={IMAGES.aboutCounsel}
                    alt="Legal team reviewing case briefs and contracts"
                    referrerPolicy="no-referrer"
                    className="h-[320px] sm:h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* Philosophy & Mission Dark Navy Panel */}
        <FloatingPanel variant="navy">
          <div className="px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="lg:col-span-6 space-y-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A9D6F5]">
                  Our Philosophy
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Clarity Before Complexity.
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  We believe effective legal counsel translates complex statutes and procedural rules
                  into clear, practical choices. Whether preventing a commercial dispute through
                  disciplined contract drafting or defending a client&apos;s rights in litigation,
                  our advice prioritizes substance, foresight, and ethical rigour.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="lg:col-span-6 space-y-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A9D6F5]">
                  Our Mission
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Dependable Counsel at Every Stage.
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  Our mission is to serve individuals and businesses with accessible, confidential,
                  and diligent legal representation—combining attentive local presence in Asaba,
                  Delta State with modern legal workflows and responsive client service.
                </p>
              </motion.div>
            </div>
          </div>
        </FloatingPanel>

        {/* Our Approach White Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs sm:text-sm font-medium text-[#77828B]">
                  How We Practice
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#101D25]">
                  Our Approach to Legal Practice.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                  From initial consultation to final resolution, our workflow is structured around
                  preparation, discretion, and measurable clarity.
                </p>

                <div className="group overflow-hidden rounded-[22px] bg-[#101D25]">
                  <img
                    src={IMAGES.heroTeam}
                    alt="Formal legal representation team at B.O Akuta & Co"
                    referrerPolicy="no-referrer"
                    className="h-56 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {APPROACH_PILLARS.map((pillar) => (
                  <motion.div
                    key={pillar.number}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="flex flex-col justify-between rounded-[20px] bg-[#EDF5FA] p-6 border border-[#101D25]/5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#356384] tabular-nums">
                          {pillar.number}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-[#101D25]" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-[#101D25]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#77828B] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </FloatingPanel>

        <FinalCtaBanner />
      </div>
    </PageTransition>
  );
}

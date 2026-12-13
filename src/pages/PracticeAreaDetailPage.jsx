import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import IconMap from '../components/IconMap';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { getPracticeAreaBySlug, PRACTICE_AREAS } from '../data/practiceAreas';

export default function PracticeAreaDetailPage() {
  const { slug } = useParams();
  const area = getPracticeAreaBySlug(slug);

  if (!area) {
    return (
      <PageTransition>
        <section className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10">
          <div className="floating-panel px-6 py-14 text-center space-y-4">
            <h1 className="font-display text-3xl font-semibold text-[#101D25]">
              Practice Area Not Found
            </h1>
            <p className="text-sm text-[#77828B]">
              The requested legal service page could not be found. Browse all available areas of
              practice below.
            </p>
            <div className="pt-2">
              <Link
                to="/practice-areas"
                className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-6 py-3 text-sm font-semibold text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Practice Areas</span>
              </Link>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  const otherAreas = PRACTICE_AREAS.filter((item) => item.slug !== area.slug).slice(0, 3);

  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Main Service Introduction White Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#77828B]">
              <Link to="/practice-areas" className="hover:text-[#101D25] transition-colors">
                Practice Areas
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#101D25]">{area.title}</span>
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF5FA] text-[#101D25]">
                  <IconMap name={area.iconName} className="h-6 w-6" />
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                  {area.title}
                </h1>
                <p className="text-base sm:text-lg text-[#17232B] leading-relaxed">
                  {area.introduction}
                </p>
                <p className="text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                  {area.detailedDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#101D25] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1D303C]"
                    >
                      <span>Discuss Your Matter</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/practice-areas"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-3 text-xs sm:text-sm font-semibold text-[#101D25] transition-colors hover:bg-[#DDECF7]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>All Practice Areas</span>
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* How the Firm Can Assist (Soft Blue / Navy Card) */}
              <div className="lg:col-span-5 rounded-[22px] bg-[#101D25] p-6 sm:p-8 text-white">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A9D6F5]">
                  How B.O Akuta &amp; Co Assists
                </span>
                <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-white">
                  Scope of Support
                </h2>
                <ul className="mt-5 space-y-4">
                  {area.howWeAssist.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A9D6F5]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-white/10 pt-5 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    Key Priorities
                  </p>
                  {area.keyQuestions.map((q) => (
                    <p key={q} className="text-xs text-white/75 leading-relaxed">
                      · {q}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* Related Practice Areas White Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#101D25]">
                Related Areas of Practice
              </h2>
              <Link
                to="/practice-areas"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-75"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherAreas.map((rel) => (
                <motion.div
                  key={rel.slug}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <Link
                    to={`/practice-areas/${rel.slug}`}
                    className="group flex h-full flex-col justify-between rounded-[18px] bg-[#EDF5FA] p-5 transition-colors hover:bg-[#101D25] hover:text-white"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <IconMap name={rel.iconName} className="h-5 w-5" />
                        <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-semibold">{rel.title}</h3>
                      <p className="mt-1.5 text-xs text-[#77828B] group-hover:text-white/75 leading-relaxed">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </FloatingPanel>

        <FinalCtaBanner
          headline={`Consult Regarding ${area.title}`}
          supportingText="Speak directly with our legal team in Asaba or schedule a remote advisory session."
        />
      </div>
    </PageTransition>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import IconMap from '../components/IconMap';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { PRACTICE_AREAS } from '../data/practiceAreas';
import { FIRM_INFO, IMAGES } from '../data/firmData';

export default function PracticeAreasPage() {
  const [query, setQuery] = useState('');

  const filteredAreas = PRACTICE_AREAS.filter((area) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      area.title.toLowerCase().includes(q) ||
      area.shortDescription.toLowerCase().includes(q) ||
      area.howWeAssist.some((item) => item.toLowerCase().includes(q))
    );
  });

  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Header Floating White Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#77828B]">
                  Legal Services · {FIRM_INFO.name}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                  Our Areas of Practice.
                </h1>
                <p className="text-base text-[#77828B] leading-relaxed max-w-2xl">
                  Explore our eight core practice areas supporting businesses, property owners,
                  employers, and individuals across Asaba, Delta State, and Nigeria. Select any
                  practice area for detailed service information.
                </p>

                <div className="pt-2 max-w-md">
                  <label htmlFor="practice-search" className="sr-only">
                    Filter practice areas
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77828B]" />
                    <input
                      id="practice-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search practice areas or legal topics..."
                      className="w-full rounded-full border border-slate-200 bg-[#EDF5FA]/60 py-3 pl-11 pr-5 text-sm text-[#17232B] placeholder:text-[#77828B] focus:border-[#101D25] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="group overflow-hidden rounded-[22px] bg-[#101D25]">
                  <img
                    src={IMAGES.practiceAdvisory}
                    alt="Attorneys discussing corporate agreements in boardroom"
                    referrerPolicy="no-referrer"
                    className="h-56 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* Responsive Practice Areas Grid */}
        <FloatingPanel variant="navy">
          <div className="px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white">
            {filteredAreas.length === 0 ? (
              <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-8 text-center space-y-3">
                <p className="font-display text-lg font-medium text-white">
                  No matching practice areas found for &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#101D25]"
                >
                  Show All 8 Practice Areas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAreas.map((area) => (
                  <motion.div
                    key={area.slug}
                    layout
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="group flex flex-col justify-between rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-7 transition-colors hover:border-[#A9D6F5]/45 hover:bg-white/[0.08]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#A9D6F5] transition-colors group-hover:bg-[#A9D6F5] group-hover:text-[#101D25]">
                          <IconMap name={area.iconName} className="h-5 w-5" />
                        </span>
                        <span className="text-xs font-semibold text-white/40 tabular-nums">
                          {area.number}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-xl font-semibold text-white">
                        {area.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                        {area.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/65">
                        {area.howWeAssist.slice(0, 2).map((point) => (
                          <li key={point} className="line-clamp-1">
                            · {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <Link
                        to={`/practice-areas/${area.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A9D6F5] group-hover:text-white transition-colors"
                      >
                        <span>View Practice Details</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </FloatingPanel>

        <FinalCtaBanner />
      </div>
    </PageTransition>
  );
}

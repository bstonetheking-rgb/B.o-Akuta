import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { INSIGHTS_ARTICLES } from '../data/insightsData';
import { FIRM_INFO, IMAGES } from '../data/firmData';

const CATEGORIES = [
  'All',
  'Property Law Information',
  'Business Law Updates',
  'General Legal Guidance',
  'Legal News & Updates',
];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Editorial Insights Header */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#77828B]">
                  Insights &amp; Articles · {FIRM_INFO.name}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                  Legal Insights &amp; Updates.
                </h1>
                <p className="text-base text-[#77828B] leading-relaxed max-w-2xl">
                  Educational briefings on property due diligence, commercial contracts, employment
                  standards, and practical legal preparedness. Sample articles below are marked as
                  editable demonstration content.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="group overflow-hidden rounded-[22px] bg-[#101D25]">
                  <img
                    src={IMAGES.insightsArchitecture}
                    alt="Modern courthouse and commercial law building"
                    referrerPolicy="no-referrer"
                    className="h-56 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Buttons with spring layoutId indicator */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-6">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active ? 'text-white' : 'bg-[#EDF5FA] text-[#17232B] hover:bg-[#DDECF7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="insights-active-filter"
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#101D25]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FloatingPanel>

        {/* Articles Grid Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.slug}
                  layout
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="group flex flex-col justify-between rounded-[22px] bg-[#EDF5FA]/65 p-6 sm:p-8 border border-[#101D25]/5 transition-colors hover:bg-[#EDF5FA]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#77828B]">
                      <span className="font-semibold text-[#356384]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-display text-xl sm:text-2xl font-semibold leading-snug text-[#101D25]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:underline underline-offset-4"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#77828B] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#101D25]/10">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] group-hover:text-[#356384] transition-colors"
                    >
                      <span>Read Full Article</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </FloatingPanel>

        <FinalCtaBanner />
      </div>
    </PageTransition>
  );
}

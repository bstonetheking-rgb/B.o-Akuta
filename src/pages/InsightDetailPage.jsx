import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { getArticleBySlug, INSIGHTS_ARTICLES } from '../data/insightsData';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <PageTransition>
        <section className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10">
          <div className="floating-panel px-6 py-14 text-center space-y-4">
            <h1 className="font-display text-3xl font-semibold text-[#101D25]">
              Article Not Found
            </h1>
            <p className="text-sm text-[#77828B]">
              The requested legal article could not be located. Return to Legal Insights to browse
              available articles.
            </p>
            <div className="pt-2">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-6 py-3 text-sm font-semibold text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Insights</span>
              </Link>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  const related = INSIGHTS_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        <FloatingPanel variant="white">
          <article className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="mx-auto max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#77828B]">
                <Link to="/insights" className="hover:text-[#101D25] transition-colors">
                  Insights
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#356384]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#101D25]">
                {article.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg font-medium text-[#17232B] leading-relaxed">
                {article.excerpt}
              </p>

              <div className="my-8 border-t border-slate-100" />

              <div className="space-y-5 text-[15px] sm:text-base text-[#17232B] leading-[1.75]">
                {article.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Practical Takeaways Box */}
              <div className="mt-10 rounded-[22px] bg-[#101D25] p-6 sm:p-8 text-white">
                <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                  Key Practical Takeaways
                </h2>
                <ul className="mt-4 space-y-3">
                  {article.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A9D6F5]" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-[18px] bg-[#EDF5FA] p-5 text-xs sm:text-sm text-[#77828B] leading-relaxed">
                <strong className="font-semibold text-[#101D25]">Editable Demonstration Content:</strong>{' '}
                This article is sample educational guidance for layout demonstration and does not
                constitute formal legal advice for a specific matter. Contact B.O Akuta &amp; Co
                for tailored legal counsel.
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-2.5 text-xs font-semibold text-[#101D25] hover:bg-[#DDECF7] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Insights</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101D25] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1B2F3C] transition-colors"
                >
                  <span>Discuss This Topic</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </FloatingPanel>

        {/* Related Articles */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#101D25]">
              Further Reading
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {related.map((item) => (
                <motion.div
                  key={item.slug}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <Link
                    to={`/insights/${item.slug}`}
                    className="group block h-full rounded-[18px] bg-[#EDF5FA] p-5 transition-colors hover:bg-[#101D25] hover:text-white"
                  >
                    <p className="text-xs font-medium text-[#356384] group-hover:text-[#A9D6F5]">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </FloatingPanel>

        <FinalCtaBanner />
      </div>
    </PageTransition>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, UserRound } from 'lucide-react';
import FinalCtaBanner from '../components/FinalCtaBanner';
import FloatingPanel from '../components/FloatingPanel';
import PageTransition from '../components/PageTransition';
import { FIRM_INFO, IMAGES, TEAM_PLACEHOLDERS } from '../data/firmData';

export default function TeamPage() {
  return (
    <PageTransition>
      <div className="space-y-6 sm:space-y-8 py-6">
        {/* Team Header Panel */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#77828B]">
                  Legal Directory · {FIRM_INFO.name}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#101D25]">
                  Our Team.
                </h1>
                <p className="text-base text-[#17232B] leading-relaxed max-w-2xl">
                  Dedicated legal counsel serving clients across {FIRM_INFO.location}. Our team
                  directory below uses structured editable placeholders—update{' '}
                  <span className="font-medium">src/data/firmData.js</span> with verified partner
                  and associate names, portraits, and bar credentials before publishing.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="group overflow-hidden rounded-[22px] bg-[#101D25]">
                  <img
                    src={IMAGES.heroTeam}
                    alt="Legal professionals at B.O Akuta & Co"
                    referrerPolicy="no-referrer"
                    className="h-56 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </FloatingPanel>

        {/* Editable Lawyer Profile Cards */}
        <FloatingPanel variant="white">
          <div className="px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101D25]">
                  Counsel &amp; Practice Directory
                </h2>
                <p className="mt-1 text-sm text-[#77828B]">
                  Placeholder cards provided so verified biographies and portraits can be inserted
                  easily.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D25] hover:opacity-75"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEAM_PLACEHOLDERS.map((member) => (
                <motion.article
                  key={member.id}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="flex flex-col justify-between rounded-[22px] bg-[#EDF5FA]/70 p-5 sm:p-6 border border-[#101D25]/5"
                >
                  <div>
                    <div className="flex aspect-[4/4] flex-col items-center justify-center rounded-[16px] bg-[#101D25] p-6 text-center text-white">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#A9D6F5]">
                        <UserRound className="h-8 w-8" />
                      </div>
                      <span className="mt-3 font-display text-sm font-semibold tracking-wider text-white/90">
                        {member.initials}
                      </span>
                      <span className="mt-1 text-[11px] text-white/55">
                        Portrait Placeholder
                      </span>
                    </div>

                    <div className="mt-5 space-y-1.5">
                      <p className="text-xs font-medium text-[#356384]">{member.designation}</p>
                      <h3 className="font-display text-lg font-semibold text-[#101D25]">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[#17232B]">{member.focus}</p>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-[#77828B] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#101D25]/10 pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101D25] hover:underline underline-offset-4"
                    >
                      <span>Request Appointment</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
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

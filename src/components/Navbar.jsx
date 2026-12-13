import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import BrandMark from './BrandMark';
import MagneticArrowButton from './MagneticArrowButton';
import { FIRM_INFO } from '../data/firmData';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Practice Areas', to: '/practice-areas' },
  { label: 'Our Team', to: '/team' },
  { label: 'Insights', to: '/insights' },
];

export function MobileDrawer({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#101D25]/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-white p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <Link to="/" onClick={onClose} className="focus:outline-none">
                  <BrandMark />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF5FA] text-[#101D25] transition-colors hover:bg-[#DCECF7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
                {[...NAV_LINKS, { label: 'Contact', to: '/contact' }].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#101D25] text-white'
                          : 'text-[#17232B] hover:bg-[#EDF5FA]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="border-t border-slate-100 pt-5 space-y-3">
              <p className="text-xs text-[#77828B]">{FIRM_INFO.location}</p>
              <a
                href={`tel:${FIRM_INFO.phoneRaw}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#101D25] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B2F3C]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {FIRM_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EDF5FA] px-5 py-3.5 text-sm font-semibold text-[#101D25] transition-colors hover:bg-[#DCECF7]"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MobileHeroHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="flex lg:hidden items-center justify-between gap-4 px-1 pb-3.5">
        <Link to="/" className="shrink-0 rounded-lg focus:outline-none">
          <BrandMark />
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#101D25] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF5FA] text-[#101D25] transition-colors hover:bg-[#DCECF7]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      <MobileDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default function Navbar({ variant = 'floating' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (variant === 'hero-embedded') {
    return (
      <>
        <div className="flex items-center justify-between gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-white ${
                    isActive
                      ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-white'
                      : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <MagneticArrowButton
              to="/contact"
              label="CONTACT US"
              variant="light"
              className="inline-block"
            />
          </div>
        </div>
        <MobileDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </>
    );
  }

  return (
    <>
      <header className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="floating-panel flex items-center justify-between gap-8 px-5 sm:px-7 py-3.5">
          <Link to="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101D25] rounded-lg">
            <BrandMark />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#77828B]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#101D25] ${
                    isActive
                      ? 'text-[#101D25] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#101D25]'
                      : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <MagneticArrowButton
              to="/contact"
              label="CONTACT US"
              variant="dark"
              className="hidden sm:inline-block"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full bg-[#EDF5FA] text-[#101D25] transition-colors hover:bg-[#DCECF7]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

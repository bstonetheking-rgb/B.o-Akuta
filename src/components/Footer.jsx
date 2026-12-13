import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandMark from './BrandMark';
import MagneticArrowButton from './MagneticArrowButton';
import { FIRM_INFO } from '../data/firmData';
import { PRACTICE_AREAS } from '../data/practiceAreas';

export default function Footer() {
  const [socialNotice, setSocialNotice] = useState('');

  const handleSocialPlaceholder = (network) => {
    setSocialNotice(`${network} profile placeholder — replace with verified firm link.`);
    window.setTimeout(() => {
      setSocialNotice('');
    }, 3500);
  };

  return (
    <footer className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-6 sm:pb-10 pt-2">
      <div className="floating-panel-navy px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] tracking-tight text-white">
              Clear legal counsel.{' '}
              <span className="mx-1 inline-block align-middle">
                <MagneticArrowButton to="/contact" label="LET'S TALK" variant="light" />
              </span>{' '}
              Trusted representation.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-2.5 text-sm text-white/75">
            <p className="inline-flex lg:justify-end items-center gap-2 text-white font-medium">
              <MapPin className="h-4 w-4 text-[#A9D6F5] shrink-0" />
              <span>{FIRM_INFO.location}</span>
            </p>
            <div>
              <a
                href={`tel:${FIRM_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 text-white/85 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#A9D6F5] shrink-0" />
                <span>{FIRM_INFO.phoneDisplay}</span>
              </a>
            </div>
            <div>
              <a
                href={FIRM_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#A9D6F5] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp Legal Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-10 border-t border-white/10" />

        {/* Navigation & Practice Areas Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" className="inline-block">
              <BrandMark light />
            </Link>
            <p className="text-sm text-white/70 max-w-xs leading-relaxed">
              {FIRM_INFO.tagline}
            </p>
            <p className="text-xs text-white/50">{FIRM_INFO.officeNote}</p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="hover:text-white transition-colors">
                  Practice Areas
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Practice Areas
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/practice-areas/${area.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {area.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Social Placeholders
            </h3>
            <div className="flex flex-col items-start gap-2 text-sm text-white/75">
              {['LinkedIn', 'X (Twitter)', 'Instagram'].map((network) => (
                <button
                  key={network}
                  type="button"
                  onClick={() => handleSocialPlaceholder(network)}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors text-left"
                >
                  <span>{network}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              ))}
            </div>
            {socialNotice && (
              <p role="status" className="text-xs text-[#A9D6F5] leading-snug pt-1">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55">
          <p>&copy; 2026 {FIRM_INFO.name}. All rights reserved.</p>
          <p>
            {FIRM_INFO.location} · {FIRM_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}

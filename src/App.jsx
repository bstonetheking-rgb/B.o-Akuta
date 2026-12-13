import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import SkyBackdrop from './components/SkyBackdrop';
import SpringCursor from './components/SpringCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScrollToTop } from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PracticeAreasPage from './pages/PracticeAreasPage';
import PracticeAreaDetailPage from './pages/PracticeAreaDetailPage';
import TeamPage from './pages/TeamPage';
import InsightsPage from './pages/InsightsPage';
import InsightDetailPage from './pages/InsightDetailPage';
import ContactPage from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10">
      <div className="floating-panel px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#101D25]">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#77828B]">
          The page you requested does not exist. Return to the home page or browse our practice
          areas.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="rounded-full bg-[#101D25] px-6 py-3 text-sm font-semibold text-white"
          >
            Return Home
          </Link>
          <Link
            to="/practice-areas"
            className="rounded-full bg-[#EDF5FA] px-6 py-3 text-sm font-semibold text-[#101D25]"
          >
            Practice Areas
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen flex flex-col">
      <SkyBackdrop />
      <SpringCursor />
      <ScrollToTop />

      {!isHome && <Navbar variant="floating" />}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/practice-areas" element={<PracticeAreasPage />} />
            <Route path="/practice-areas/:slug" element={<PracticeAreaDetailPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<InsightDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

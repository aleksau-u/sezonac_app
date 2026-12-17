import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, type Variants } from 'framer-motion';
import { Footer } from './components/Footer';
import { InstallBanner } from './components/InstallBanner';
import { Navbar } from './components/Navbar';
import { SplashScreen } from './components/SplashScreen';
import { ToastProvider } from './components/ToastProvider';
import { AppDataProvider } from './context/AppDataContext';
import { SavedJobsProvider } from './hooks/useSavedJobs';
import { AdminPage } from './pages/AdminPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { CreateProfilePage } from './pages/CreateProfilePage';
import { EmployersPage } from './pages/EmployersPage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { JobDetailPage } from './pages/JobDetailPage';
import { JobsPage } from './pages/JobsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PostJobPage } from './pages/PostJobPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { SavedJobsPage } from './pages/SavedJobsPage';
import { TermsPage } from './pages/TermsPage';
import { WorkersPage } from './pages/WorkersPage';

const routeVariants: Variants = {
  initial: (dir: number) =>
    dir !== 0
      ? { opacity: 0, x: dir > 0 ? 72 : -72 }
      : { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) =>
    dir !== 0
      ? {
          opacity: 0,
          x: dir > 0 ? -56 : 56,
          transition: { duration: 0.17, ease: [0.4, 0, 1, 1] },
        }
      : {
          opacity: 0,
          transition: { duration: 0.13, ease: 'easeOut' },
        },
};

function getRoleSlideDirection(from: string, to: string): number {
  if (from === '/' && to === '/poslodavci') return 1;
  if (from === '/poslodavci' && to === '/') return -1;
  return 0;
}

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const prevPathRef = useRef<string>(location.pathname);

  const slideDirection = getRoleSlideDirection(
    prevPathRef.current,
    location.pathname
  );

  useEffect(() => {
    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      custom={slideDirection}
      onExitComplete={() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }}
    >
      <motion.div
        key={location.pathname}
        custom={slideDirection}
        variants={routeVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/poslovi" element={<JobsPage />} />
          <Route path="/poslovi/:id" element={<JobDetailPage />} />
          <Route path="/poslodavci" element={<EmployersPage />} />
          <Route path="/radnici" element={<WorkersPage />} />
          <Route path="/kreiraj-profil" element={<CreateProfilePage />} />
          <Route path="/objavi-oglas" element={<PostJobPage />} />
          <Route path="/vodic" element={<GuidePage />} />
          <Route path="/kalkulator" element={<CalculatorPage />} />
          <Route path="/sacuvani" element={<SavedJobsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privatnost" element={<PrivacyPage />} />
          <Route path="/uslovi" element={<TermsPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <AppDataProvider>
            <SavedJobsProvider>
              <SplashScreen />
              <div className="flex min-h-screen flex-col bg-limestone text-navy">
                <InstallBanner />
                <Navbar />
                <main className="flex-1 overflow-x-clip">
                  <AnimatedRoutes />
                </main>
                <Footer />
              </div>
            </SavedJobsProvider>
          </AppDataProvider>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;

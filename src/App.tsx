import { useEffect, useState } from 'react';
import { TopUtilityBar } from './components/TopUtilityBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { UniversityAtAGlance } from './components/UniversityAtAGlance';
import { AboutBauet } from './components/AboutBauet';
import { ExploreFaculties } from './components/ExploreFaculties';
import { AdmissionsPrograms } from './components/AdmissionsPrograms';
import { LeadershipMessage } from './components/LeadershipMessage';
import { ResearchInnovation } from './components/ResearchInnovation';
import { CampusLifeFacilities } from './components/CampusLifeFacilities';
import { NewsNotices } from './components/NewsNotices';
import { AlumniStories } from './components/AlumniStories';
import { Footer } from './components/Footer';
import { AboutPage } from './pages/AboutPage';
import { FacultyPage } from './pages/FacultyPage';

type PageView = 'home' | 'about' | 'faculties';

export function App() {
  const [page, setPage] = useState<PageView>(() =>
    window.location.hash === '#/about'
      ? 'about'
      : window.location.hash === '#/faculties'
        ? 'faculties'
        : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/about') {
        setPage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash === '#/faculties') {
        setPage('faculties');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (target: PageView, sectionHash?: string) => {
    if (target === 'about') {
      window.location.hash = '#/about';
      setPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'faculties') {
      window.location.hash = '#/faculties';
      setPage('faculties');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setPage('home');
    if (sectionHash) {
      window.location.hash = sectionHash;
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.location.hash = '#top';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F3] text-[#26332D]">
      {/* SECTION 01: Top Utility Bar */}
      <TopUtilityBar />

      {/* SECTION 02: Sticky Main Navigation */}
      <Navbar onNavigate={navigateTo} currentPage={page} />

      <main className="flex-1">
        {page === 'about' ? (
          <AboutPage onNavigateHome={() => navigateTo('home')} />
        ) : page === 'faculties' ? (
          <FacultyPage />
        ) : (
          <>
            {/* SECTION 03: Hero Section */}
            <HeroSection />

            {/* SECTION 04: University at a Glance */}
            <UniversityAtAGlance />

            {/* SECTION 05: About BAUET */}
            <AboutBauet onExploreUniversity={() => navigateTo('about')} />

            {/* SECTION 06: Explore Our Faculties */}
            <ExploreFaculties />

            {/* SECTION 07: Admissions & Academic Programs */}
            <AdmissionsPrograms />

            {/* SECTION 08: Message from University Leadership */}
            <LeadershipMessage />

            {/* SECTION 09: Research & Innovation */}
            <ResearchInnovation />

            {/* SECTION 10: Campus Life & Facilities */}
            <CampusLifeFacilities />

            {/* SECTION 11: News & Notices */}
            <NewsNotices />

            {/* SECTION 12: Alumni Success Stories */}
            <AlumniStories />
          </>
        )}
      </main>

      {/* SECTION 13: Footer */}
      <Footer />
    </div>
  );
}

export default App;

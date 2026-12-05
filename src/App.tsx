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
import { AdmissionPage } from './pages/AdmissionPage';
import { ResearchDetailPage, ResearchPage } from './pages/ResearchPage';
import { AlumniPage } from './pages/AlumniPage';

type PageView = 'home' | 'about' | 'faculties' | 'admission' | 'research' | 'research-detail' | 'alumni';

function pageFromHash(): PageView {
  const hash = window.location.hash;
  if (hash === '#/about') return 'about';
  if (hash === '#/faculties') return 'faculties';
  if (hash === '#/admission') return 'admission';
  if (hash === '#/research') return 'research';
  if (hash.startsWith('#/research/')) return 'research-detail';
  if (hash === '#/alumni') return 'alumni';
  return 'home';
}

export function App() {
  const [page, setPage] = useState<PageView>(pageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = pageFromHash();
      setPage(nextPage);
      if (nextPage !== 'home' || !window.location.hash.startsWith('#')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
    if (target === 'admission') {
      window.location.hash = '#/admission';
      setPage('admission');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'research') {
      window.location.hash = '#/research';
      setPage('research');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'alumni') {
      window.location.hash = '#/alumni';
      setPage('alumni');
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
      <Navbar onNavigate={navigateTo} currentPage={page === 'research-detail' ? 'research' : page} />

      <main className="flex-1">
        {page === 'about' ? (
          <AboutPage onNavigateHome={() => navigateTo('home')} />
        ) : page === 'faculties' ? (
          <FacultyPage />
        ) : page === 'admission' ? (
          <AdmissionPage />
        ) : page === 'research' ? (
          <ResearchPage />
        ) : page === 'research-detail' ? (
          <ResearchDetailPage publicationId={decodeURIComponent(window.location.hash.slice('#/research/'.length))} />
        ) : page === 'alumni' ? (
          <AlumniPage />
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

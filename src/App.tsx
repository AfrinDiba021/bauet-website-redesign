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

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F3] text-[#26332D]">
      {/* SECTION 01: Top Utility Bar */}
      <TopUtilityBar />

      {/* SECTION 02: Sticky Main Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* SECTION 03: Hero Section */}
        <HeroSection />

        {/* SECTION 04: University at a Glance */}
        <UniversityAtAGlance />

        {/* SECTION 05: About BAUET */}
        <AboutBauet />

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
      </main>

      {/* SECTION 13: Footer */}
      <Footer />
    </div>
  );
}

export default App;

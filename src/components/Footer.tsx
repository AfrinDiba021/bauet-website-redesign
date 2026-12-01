import { Facebook, Mail, MapPin, Phone, Youtube, ArrowUpRight } from 'lucide-react';
import { UNIVERSITY_INFO } from '../data/bauetData';

export function Footer() {
  return (
    <footer className="bg-[#0F3529] text-[#F5F7F3] border-t-4 border-t-[#C5A052]">
      <div className="editorial-container pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F5F7F3]/12">
          {/* University Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/bauet/logo.png"
                alt="Official BAUET Emblem"
                className="w-12 h-12 object-contain bg-[#F5F7F3]/95 p-1 shrink-0"
              />
              <div>
                <div className="font-serif text-lg font-semibold leading-snug text-[#F5F7F3]">
                  Bangladesh Army University of Engineering &amp; Technology
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.18em] text-[#D9BA76] mt-0.5">
                  Knowledge &amp; Technology · Est. 2015
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#E5EDE7]/80 leading-relaxed max-w-sm">
              A premier engineering and technology university sponsored by the Bangladesh Army at
              Qadirabad Cantonment, Natore, dedicated to advancing higher education, ethical
              leadership, and scientific research.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={UNIVERSITY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official BAUET Facebook Page"
                className="p-2.5 border border-[#F5F7F3]/20 text-[#E5EDE7] hover:border-[#C5A052] hover:text-[#D9BA76] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={UNIVERSITY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official BAUET YouTube Channel"
                className="p-2.5 border border-[#F5F7F3]/20 text-[#E5EDE7] hover:border-[#C5A052] hover:text-[#D9BA76] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${UNIVERSITY_INFO.email}`}
                aria-label="Email BAUET"
                className="p-2.5 border border-[#F5F7F3]/20 text-[#E5EDE7] hover:border-[#C5A052] hover:text-[#D9BA76] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E5EDE7]/80">
              {[
                { label: 'About BAUET', href: '#about-bauet' },
                { label: 'University at a Glance', href: '#at-a-glance' },
                { label: 'Vice Chancellor’s Message', href: '#leadership-message' },
                { label: 'Research & Journal', href: '#research-innovation' },
                { label: 'Campus Life', href: '#campus-life' },
                { label: 'Events & Notice', href: '#news-notices' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#D9BA76] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76] mb-4">
              Academic Departments
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-xs text-[#E5EDE7]/80">
              {[
                { label: 'Civil Engineering (CE)', url: 'https://bauet.ac.bd/ce/' },
                { label: 'Computer Science & Engineering (CSE)', url: 'https://bauet.ac.bd/cse/' },
                { label: 'Electrical & Electronic Engg. (EEE)', url: 'https://bauet.ac.bd/eee/' },
                { label: 'Info. & Comm. Engineering (ICE)', url: 'https://bauet.ac.bd/ice/' },
                { label: 'Mechanical Engineering (ME)', url: 'https://bauet.ac.bd/me/' },
                { label: 'Business Administration (BBA / MBA)', url: 'https://bauet.ac.bd/dba/' },
                { label: 'English (B.A. / M.A.) & Law (LL.B)', url: 'https://bauet.ac.bd/law/' },
              ].map((dept) => (
                <li key={dept.label}>
                  <a
                    href={dept.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D9BA76] transition-colors inline-flex items-center gap-1"
                  >
                    {dept.label}
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Campus Address */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76] mb-4">
              Campus &amp; Admissions
            </h3>
            <ul className="space-y-3 text-xs text-[#E5EDE7]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A052] shrink-0 mt-0.5" />
                <span>{UNIVERSITY_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A052] shrink-0 mt-0.5" />
                <div className="space-y-1 tabular-nums">
                  <div>{UNIVERSITY_INFO.phones.admission1} (Admission)</div>
                  <div>{UNIVERSITY_INFO.phones.admission2} (Admission)</div>
                  <div>{UNIVERSITY_INFO.phones.deputyRegistrar} (Academic)</div>
                  <div>{UNIVERSITY_INFO.phones.registrar} (Registrar)</div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A052] shrink-0" />
                <a
                  href={`mailto:${UNIVERSITY_INFO.email}`}
                  className="hover:text-[#D9BA76] transition-colors"
                >
                  {UNIVERSITY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Policies & Copyright Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#E5EDE7]/65">
          <div>
            © 2026 Bangladesh Army University of Engineering &amp; Technology (BAUET). All Rights
            Reserved.
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              { label: 'Academic Regulations', url: 'https://bauet.ac.bd/academic/academic-regulations/' },
              { label: 'Student Code of Conduct', url: 'https://bauet.ac.bd/student-code-of-conduct-2/' },
              { label: 'IQAC', url: 'https://bauet.ac.bd/iqac' },
              { label: 'Certificate Verification', url: 'https://iems.bauet.ac.bd/ResultVerification' },
            ].map((policy) => (
              <a
                key={policy.label}
                href={policy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9BA76] transition-colors"
              >
                {policy.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

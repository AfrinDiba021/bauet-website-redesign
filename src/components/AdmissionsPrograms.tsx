import { useState } from 'react';
import { ArrowRight, Award, CalendarCheck, CheckCircle2, GraduationCap } from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  ADMISSION_WINTER_2026,
  SCHOLARSHIPS,
} from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

type TabKey = 'undergraduate' | 'graduate' | 'eligibility' | 'scholarships';

export function AdmissionsPrograms() {
  const [activeTab, setActiveTab] = useState<TabKey>('undergraduate');

  const undergradPrograms = ACADEMIC_PROGRAMS.filter((p) => p.level === 'undergraduate');
  const gradPrograms = ACADEMIC_PROGRAMS.filter((p) => p.level === 'graduate');

  return (
    <section id="admissions-programs" className="bg-[#E5EDE7]/45 py-20 sm:py-28">
      <div className="editorial-container">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <SectionEyebrow text="Admissions & Academic Programs" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#26332D]">
                Academic Opportunities &amp; Tuition Structure
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#55645D] max-w-md leading-relaxed">
              Transparent semester-wise fee structure, UGC-approved undergraduate and graduate
              programs, and merit-based scholarships for aspiring scholars.
            </p>
          </div>
        </Reveal>

        {/* Featured Admission Banner */}
        <Reveal delayMs={60}>
          {ADMISSION_WINTER_2026.isOpen ? (
            <div className="bg-[#193B55] text-[#F5F7F3] border border-[#C5A052]/40 border-l-4 border-l-[#C5A052] p-6 sm:p-9 mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D9BA76] mb-2">
                    <CalendarCheck className="w-4 h-4" />
                    Admission Open — {ADMISSION_WINTER_2026.semester} Semester
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F7F3]">
                    Apply for {ADMISSION_WINTER_2026.semester} Undergraduate &amp; Graduate Intake
                  </h3>
                  <p className="mt-2.5 text-sm text-[#E5EDE7]/85 leading-relaxed max-w-2xl">
                    Applications are invited from Bangladeshi nationals for 4-year Bachelor’s
                    programs (CE, CSE, EEE, ICE, ME, BBA, English, LL.B) and 1-year Master’s
                    programs (MBA, M.A. in English). Direct admission via viva-voce available for
                    qualifying applicants.
                  </p>
                </div>

                <div className="lg:col-span-5 bg-[#10283B]/75 border border-[#F5F7F3]/12 p-5 space-y-3 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#F5F7F3]/10 pb-2">
                    <span className="text-[#E5EDE7]/75">Last Date of Application</span>
                    <span className="font-semibold text-[#D9BA76] tabular-nums">
                      {ADMISSION_WINTER_2026.lastDateApplication}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#F5F7F3]/10 pb-2">
                    <span className="text-[#E5EDE7]/75">Admission Test Date</span>
                    <span className="font-semibold text-[#F5F7F3] tabular-nums">
                      {ADMISSION_WINTER_2026.admissionTestDate}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#F5F7F3]/10 pb-2">
                    <span className="text-[#E5EDE7]/75">Test Result Publication</span>
                    <span className="font-semibold text-[#F5F7F3] tabular-nums">
                      {ADMISSION_WINTER_2026.resultDate}
                    </span>
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={ADMISSION_WINTER_2026.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 px-4 bg-[#C5A052] text-[#0F3529] font-bold uppercase tracking-[0.14em] hover:bg-[#D9BA76] transition-colors"
                    >
                      Apply Online
                    </a>
                    <a
                      href={ADMISSION_WINTER_2026.noticeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-4 border border-[#F5F7F3]/35 text-[#F5F7F3] font-semibold uppercase tracking-[0.14em] hover:border-[#C5A052] transition-colors inline-flex items-center gap-1.5"
                    >
                      Admission Details <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#174C3C] text-[#F5F7F3] p-6 sm:p-8 mb-12 border-l-4 border-l-[#C5A052]">
              <h3 className="font-serif text-2xl font-semibold">
                Upcoming Semester Admissions — Stay Informed
              </h3>
              <p className="mt-2 text-sm text-[#E5EDE7]/85">
                Please contact the BAUET Admission Office (+880 1708-503558) for upcoming intake
                schedules and eligibility counseling.
              </p>
            </div>
          )}
        </Reveal>

        {/* Editorial Tab Controls */}
        <div
          id="scholarships"
          className="flex flex-wrap border-b border-[#174C3C]/18 mb-8 gap-2"
          role="tablist"
          aria-label="Academic programs and admission details"
        >
          {[
            { key: 'undergraduate' as const, label: 'Undergraduate Programs (8)' },
            { key: 'graduate' as const, label: 'Graduate Programs (2)' },
            { key: 'eligibility' as const, label: 'Admission Eligibility' },
            { key: 'scholarships' as const, label: 'Scholarships & Waivers' },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors border-b-2 -mb-[1px] ${
                  active
                    ? 'border-[#C5A052] text-[#174C3C] bg-white'
                    : 'border-transparent text-[#55645D] hover:text-[#174C3C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1 & 2: Program Fee Ledger */}
        {(activeTab === 'undergraduate' || activeTab === 'graduate') && (
          <div className="bg-white border border-[#174C3C]/15 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#174C3C] text-[#F5F7F3] text-[11px] uppercase tracking-[0.16em]">
                  <th className="py-4 px-5 font-semibold">Program &amp; Department</th>
                  <th className="py-4 px-4 font-semibold">Credits / Duration</th>
                  <th className="py-4 px-4 font-semibold">1st Semester (Admission)</th>
                  <th className="py-4 px-4 font-semibold">Remaining (Per Sem)</th>
                  <th className="py-4 px-5 font-semibold text-right">Total Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#174C3C]/10 text-sm">
                {(activeTab === 'undergraduate' ? undergradPrograms : gradPrograms).map((item) => (
                  <tr key={item.id} className="hover:bg-[#E5EDE7]/35 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-semibold text-[#174C3C]">{item.program}</div>
                      <div className="text-xs text-[#55645D] mt-0.5">
                        {item.department} · {item.faculty}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#26332D] tabular-nums">
                      <span className="font-semibold">{item.credits}</span> · {item.duration}
                    </td>
                    <td className="py-4 px-4 text-xs sm:text-sm font-medium text-[#26332D] tabular-nums">
                      {item.firstSemesterFee}
                    </td>
                    <td className="py-4 px-4 text-xs sm:text-sm text-[#55645D] tabular-nums">
                      {item.perSemesterFee}
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums">
                      <div className="font-serif text-base font-semibold text-[#174C3C]">
                        {item.totalCost}
                      </div>
                      {item.waiverNote && (
                        <div className="text-[11px] font-medium text-[#C5A052]">
                          {item.waiverNote}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3.5 bg-[#F5F7F3] border-t border-[#174C3C]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#55645D]">
              <span>
                Source: Official BAUET Admission Information (Winter-2026). Residential hall cost
                approx. Tk. 5,000–7,000/month.
              </span>
              <a
                href={ADMISSION_WINTER_2026.noticeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#174C3C] hover:text-[#193B55] inline-flex items-center gap-1"
              >
                Full Fee &amp; Payment Guide <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 3: Eligibility */}
        {activeTab === 'eligibility' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="bg-white border border-[#174C3C]/15 p-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C5A052] mb-2">
                <GraduationCap className="w-4 h-4" />
                Engineering Programs (CE, CSE, EEE, ICE, ME)
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#174C3C] mb-4">
                Science &amp; Engineering Eligibility
              </h3>
              <ul className="space-y-3 text-xs sm:text-[13.5px] text-[#26332D] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>SSC/Dakhil &amp; HSC/Alim (Science):</strong> Minimum GPA 3.00 in
                    Mathematics, Physics, and Chemistry individually, with a minimum combined GPA
                    of <strong>6.00</strong> (no ‘F’ grade).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>GCE O/A Level:</strong> Minimum ‘C’ in 5 O-Level subjects (incl. Math,
                    Physics, Chemistry) and 2 A-Level subjects (combined sum 6, no ‘E’ grade).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>Diploma Holders &amp; Direct Viva:</strong> SSC GPA 3.00 (Science) &amp;
                    Diploma CGPA 2.50. Combined GPA 6.50+ eligible for direct viva-voce admission.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#174C3C]/15 p-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C5A052] mb-2">
                <GraduationCap className="w-4 h-4" />
                Business, English &amp; Law (BBA, B.A. Hons, LL.B Hons)
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#174C3C] mb-4">
                Non-Engineering &amp; Admission Test Format
              </h3>
              <ul className="space-y-3 text-xs sm:text-[13.5px] text-[#26332D] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>SSC &amp; HSC (Any Group):</strong> Minimum GPA 2.50 in both exams (if
                    one is 2.00, combined GPA must be at least <strong>6.00</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>Direct Viva-Voce:</strong> Applicants with combined GPA 6.00+ across
                    SSC &amp; HSC qualify for direct admission through viva-voce.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                  <span>
                    <strong>Admission Test (100 Marks · 1 Hour MCQ):</strong> Physics, Chemistry,
                    Math, English &amp; GK for Engineering; English, Math, GK &amp; ICT for
                    BBA/English/Law.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 4: Scholarships */}
        {activeTab === 'scholarships' && (
          <div className="bg-white border border-[#174C3C]/15 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-[#C5A052]" />
              <h3 className="font-serif text-2xl font-semibold text-[#174C3C]">
                Tuition Fee Waivers &amp; Merit Scholarships
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SCHOLARSHIPS.map((s) => (
                <div
                  key={s.category}
                  className="p-5 bg-[#F5F7F3] border border-[#174C3C]/12 border-t-2 border-t-[#C5A052]"
                >
                  <div className="font-serif text-xl font-semibold text-[#174C3C]">
                    {s.benefit}
                  </div>
                  <p className="mt-2 text-xs text-[#55645D] leading-relaxed">{s.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

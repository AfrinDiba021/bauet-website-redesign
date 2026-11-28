import { Calendar, FileText, GraduationCap, Headphones, UserCheck } from 'lucide-react';
import { UNIVERSITY_INFO, UTILITY_LINKS } from '../data/bauetData';

const iconMap: Record<string, typeof Headphones> = {
  'Admission Helpdesk': Headphones,
  'Academic Calendar': Calendar,
  'Notice Board': FileText,
  'Student Portal (I-EMS)': GraduationCap,
  'Faculty Portal': UserCheck,
};

export function TopUtilityBar() {
  return (
    <div className="bg-[#0F3529] text-[#F5F7F3]/90 border-b border-[#C5A052]/25 text-xs">
      <div className="editorial-container flex flex-wrap items-center justify-between gap-2 py-2">
        <div className="flex items-center gap-4 text-[11px] tracking-wide text-[#E5EDE7]/80">
          <span className="hidden sm:inline font-medium text-[#C5A052]">
            Qadirabad Cantonment, Natore-6431
          </span>
          <span className="hidden md:inline text-[#F5F7F3]/30">|</span>
          <a
            href={`tel:${UNIVERSITY_INFO.phones.admission1.replace(/\s+/g, '')}`}
            className="hover:text-[#C5A052] transition-colors"
          >
            Helpdesk: {UNIVERSITY_INFO.phones.admission1}
          </a>
        </div>

        <nav aria-label="Quick university utilities" className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {UTILITY_LINKS.map((link, idx) => {
            const Icon = iconMap[link.label] || FileText;
            return (
              <div key={link.label} className="flex items-center gap-4">
                {idx > 0 && <span className="hidden sm:inline text-[#F5F7F3]/20">|</span>}
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#F5F7F3]/85 hover:text-[#D9BA76] transition-colors"
                >
                  <Icon className="w-3 h-3 text-[#C5A052]" />
                  <span>{link.label}</span>
                </a>
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, Download, FileText, GraduationCap, Phone, ShieldCheck, Upload, Users } from 'lucide-react';
import { Reveal, SectionEyebrow } from '../components/RevealSection';
import { ACADEMIC_PROGRAMS, FACULTIES, UNIVERSITY_INFO } from '../data/bauetData';
import { ADMISSION_DETAILS, ADMISSION_LEVELS } from '../data/admissionData';

type AdmissionLevel = 'undergraduate' | 'postgraduate';
type FormValues = Record<string, string>;
type UploadedFiles = Record<string, File[]>;

const steps = ['Session & Program', 'Personal', 'Academic', 'Documents', 'Review'];
const personalFields = [
  ['Full name', 'fullName', 'text'],
  ["Father’s name", 'fatherName', 'text'],
  ["Mother’s name", 'motherName', 'text'],
  ['Date of birth', 'dateOfBirth', 'date'],
  ['Gender', 'gender', 'select'],
  ['Nationality', 'nationality', 'text'],
  ['Phone number', 'phone', 'tel'],
  ['Email address', 'email', 'email'],
  ['Present address', 'presentAddress', 'text'],
  ['Permanent address', 'permanentAddress', 'text'],
] as const;

const undergraduateFields = [
  ['SSC / Equivalent board', 'sscBoard'], ['Passing year', 'sscYear'], ['Roll number', 'sscRoll'],
  ['Registration number', 'sscRegistration'], ['GPA', 'sscGpa'],
  ['HSC / Equivalent board', 'hscBoard'], ['Passing year', 'hscYear'], ['Roll number', 'hscRoll'],
  ['Registration number', 'hscRegistration'], ['GPA', 'hscGpa'],
] as const;

const postgraduateFields = [
  ['Previous degree', 'previousDegree'], ['University', 'previousUniversity'],
  ['Department / discipline', 'previousDepartment'], ['Passing year', 'previousYear'],
  ['CGPA', 'previousCgpa'], ['Other relevant academic information', 'otherAcademicInfo'],
] as const;

const requiredByStep: Record<number, string[]> = {
  1: ['fullName', 'fatherName', 'motherName', 'dateOfBirth', 'gender', 'nationality', 'phone', 'email', 'presentAddress', 'permanentAddress'],
};

const matchesFaculty = (programFaculty: string, faculty: { name: string; shortName: string }) =>
  programFaculty === faculty.shortName ||
  programFaculty === faculty.name ||
  programFaculty === faculty.name.replace(/^Faculty of /, '');

function TextField({ label, name, value, onChange, type = 'text', required = true }: {
  label: string; name: string; value: string; onChange: (name: string, value: string) => void;
  type?: string; required?: boolean;
}) {
  return (
    <label className="block text-xs font-semibold text-[#26332D]">
      {label}{required && <span className="ml-1 text-[#9A5B36]" aria-hidden="true">*</span>}
      <input
        type={type}
        name={name}
        required={required}
        value={value ?? ''}
        onChange={(event) => onChange(name, event.target.value)}
        className="mt-2 w-full border border-[#174C3C]/20 bg-white px-3.5 py-3 text-sm font-normal text-[#26332D] outline-none transition focus:border-[#174C3C] focus:ring-2 focus:ring-[#174C3C]/10"
      />
    </label>
  );
}

function SelectField({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: ReactNode }) {
  return (
    <label className="block text-xs font-semibold text-[#26332D]">
      {label}<span className="ml-1 text-[#9A5B36]" aria-hidden="true">*</span>
      <span className="relative mt-2 block">
        <select required value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none border border-[#174C3C]/20 bg-white px-3.5 py-3 pr-10 text-sm font-normal text-[#26332D] outline-none focus:border-[#174C3C] focus:ring-2 focus:ring-[#174C3C]/10">
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#174C3C]" aria-hidden="true" />
      </span>
    </label>
  );
}

function InquiryField({ label, name, type = 'text' }: { label: string; name: string; type?: string }) {
  return <label className="block text-xs font-semibold text-[#26332D]">{label}<input name={name} type={type} required className="mt-2 w-full border border-[#174C3C]/20 bg-white px-3.5 py-3 text-sm font-normal" /></label>;
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return <div><h3 className="mb-5 font-serif text-xl font-semibold text-[#174C3C]">{title}</h3><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div></div>;
}

export function AdmissionPage() {
  const [level, setLevel] = useState<AdmissionLevel>('undergraduate');
  const [facultyName, setFacultyName] = useState('');
  const [programId, setProgramId] = useState('');
  const [requirementLevel, setRequirementLevel] = useState<AdmissionLevel>('undergraduate');
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<FormValues>({});
  const [uploads, setUploads] = useState<UploadedFiles>({});
  const [declared, setDeclared] = useState(false);
  const [formError, setFormError] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const levelPrograms = ADMISSION_LEVELS[level];
  const availableFaculties = useMemo(() => FACULTIES.filter((faculty) =>
    levelPrograms.some((program) => matchesFaculty(program.faculty, faculty))
  ), [levelPrograms]);
  const selectedFaculty = FACULTIES.find((faculty) => faculty.shortName === facultyName);
  const facultyPrograms = levelPrograms.filter((program) => !selectedFaculty || matchesFaculty(program.faculty, selectedFaculty));
  const selectedProgram = ACADEMIC_PROGRAMS.find((program) => program.id === programId);
  const academicReviewFields = level === 'undergraduate' ? undergraduateFields : postgraduateFields;

  const updateValue = (name: string, value: string) => setValues((previous) => ({ ...previous, [name]: value }));
  const changeLevel = (next: AdmissionLevel) => {
    setLevel(next);
    setFacultyName('');
    setProgramId('');
  };

  const nextStep = () => {
    const academicRequired = level === 'undergraduate'
      ? undergraduateFields.map(([, name]) => name)
      : postgraduateFields.filter(([, name]) => name !== 'otherAcademicInfo').map(([, name]) => name);
    const requiredFields = requiredByStep[step] ?? (step === 2 ? academicRequired : []);
    const missing = requiredFields.find((field) => !values[field]?.trim());
    if ((step === 0 && (!programId || !facultyName)) || missing) {
      setFormError(step === 0 ? 'Choose an admission level, faculty, and program to continue.' : 'Complete each required field before continuing.');
      return;
    }
    setFormError('');
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const continueToPortal = () => {
    if (!declared) {
      setFormError('Please confirm the declaration before continuing.');
      return;
    }
    window.open(ADMISSION_DETAILS.applicationUrl, '_blank', 'noopener,noreferrer');
  };

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`BAUET admission inquiry: ${data.get('subject')}`);
    const body = encodeURIComponent([
      `Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Phone: ${data.get('phone')}`,
      `Department: ${data.get('department')}`, '', String(data.get('message')),
    ].join('\n'));
    window.location.href = `mailto:${UNIVERSITY_INFO.email}?subject=${subject}&body=${body}`;
    setInquirySent(true);
  };

  const currentRequirements = ADMISSION_DETAILS.requirements[requirementLevel];

  return (
    <div className="bg-[#F5F7F3] text-[#26332D]">
      <section className="relative overflow-hidden bg-[#0F3529] text-[#F5F7F3]">
        <div className="grid min-h-[510px] grid-cols-1 lg:grid-cols-12">
          <div className="flex items-center py-16 sm:py-20 lg:col-span-7 lg:py-24">
            <div className="editorial-container lg:ml-auto lg:mr-0 lg:pl-10 lg:pr-14">
              <Reveal>
                <div className="mb-5 inline-flex items-center gap-2 border border-[#C5A052]/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9BA76]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A052]" />
                  Admission {ADMISSION_DETAILS.status === 'open' ? 'Open' : 'Closed'} · {ADMISSION_DETAILS.session}
                </div>
                <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
                  {ADMISSION_DETAILS.status === 'open' ? 'Start Your Journey at BAUET' : 'Your Journey Starts with the Next Intake'}
                </h1>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#E5EDE7]/85 sm:text-base">
                  Take the next step toward a purposeful education in engineering, business, law, and the humanities at Qadirabad Cantonment.
                </p>
                <a href="#online-application" className="mt-8 inline-flex items-center gap-3 bg-[#C5A052] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.13em] text-[#0F3529] transition-colors hover:bg-[#D9BA76]">
                  {ADMISSION_DETAILS.status === 'open' ? 'Apply for Admission' : 'Explore Admission Requirements'}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>
          <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-full">
            <img src="/images/bauet/library-main.jpg" alt="BAUET students in the central library" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F3529]/45 via-transparent to-[#0F3529]/10" />
            <div className="absolute bottom-6 left-6 border-l-2 border-[#C5A052] bg-[#0F3529]/80 px-4 py-3 backdrop-blur-sm sm:bottom-8 sm:left-8">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">Qadirabad Cantonment</span>
              <span className="mt-1 block font-serif text-sm text-[#F5F7F3]">Your next chapter begins here</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#174C3C]/12 bg-[#E5EDE7]/60">
        <div className="editorial-container grid grid-cols-2 divide-x divide-y divide-[#174C3C]/15 py-2 sm:grid-cols-4 sm:divide-y-0">
          {[
            ['Application begins', ADMISSION_DETAILS.applicationStart],
            ['Application deadline', ADMISSION_DETAILS.applicationDeadline],
            ['Admission test', ADMISSION_DETAILS.testDate],
            ['Result publication', ADMISSION_DETAILS.resultDate],
          ].map(([label, value]) => (
            <div key={label} className="min-h-24 px-4 py-5 sm:px-6">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#55645D]">{label}</span>
              <span className="mt-2 block font-serif text-base font-semibold leading-snug text-[#174C3C] sm:text-lg">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="requirements" className="bg-[#F5F7F3] py-16 sm:py-24">
        <div className="editorial-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 lg:pr-6">
            <SectionEyebrow text="Before You Apply" />
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#10283B] sm:text-4xl">Know the Basic Requirements</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#55645D]">Review the qualification for your degree level, then verify current program requirements in BAUET’s official admission circular.</p>
            <a href={ADMISSION_DETAILS.informationUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 bg-[#174C3C] px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F3529]">Download Admission Circular <Download className="h-4 w-4" /></a>
          </Reveal>
          <div className="lg:col-span-7">
            <div className="flex border-b border-[#174C3C]/15" role="tablist" aria-label="Admission requirements by level">
              {(['undergraduate', 'postgraduate'] as const).map((item) => (
                <button key={item} type="button" role="tab" aria-selected={requirementLevel === item} onClick={() => setRequirementLevel(item)} className={`border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] sm:px-6 ${requirementLevel === item ? 'border-[#C5A052] text-[#174C3C]' : 'border-transparent text-[#55645D]'}`}>
                  {item === 'undergraduate' ? 'Undergraduate' : 'Postgraduate'}
                </button>
              ))}
            </div>
            <ol className="divide-y divide-[#174C3C]/10">
              {currentRequirements.map((item, index) => <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
                <span className="pt-0.5 font-serif text-2xl font-semibold text-[#C5A052]">0{index + 1}.</span>
                <p className="text-sm leading-relaxed text-[#55645D] sm:text-base">{item}</p>
              </li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="editorial-container">
          <Reveal className="mb-9 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <SectionEyebrow text="Your Application Journey" />
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#10283B] sm:text-4xl">How to Apply at BAUET</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ADMISSION_DETAILS.process.map((item, index) => <Reveal key={item.title} delayMs={(index % 3) * 50} className="h-full"><article className="relative h-full min-h-64 border border-[#174C3C]/5 bg-[#F5F7F3] p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4"><span className="flex h-12 w-12 items-center justify-center bg-white text-[#174C3C]"><span className="text-xl font-light">{index === 0 ? <ClipboardList className="h-6 w-6" /> : index === 1 ? <FileText className="h-6 w-6" /> : index === 2 ? <ShieldCheck className="h-6 w-6" /> : <Check className="h-6 w-6" />}</span></span><span className="font-serif text-4xl font-medium text-[#C5A052]/30">0{index + 1}</span></div>
              <h3 className="mt-6 font-serif text-lg font-semibold text-[#10283B]">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#55645D]">{item.detail}</p>
            </article></Reveal>)}
          </div>
          <div className="mt-8 grid gap-4 border-t border-[#174C3C]/12 pt-6 sm:grid-cols-2">
            <p className="flex gap-3 text-xs leading-relaxed text-[#55645D]"><FileText className="h-4 w-4 shrink-0 text-[#C5A052]" /><span><strong className="text-[#174C3C]">Application fee:</strong> {ADMISSION_DETAILS.applicationFee} — paid during the application process, using a method confirmed in the official portal.</span></p>
            <p className="flex gap-3 text-xs leading-relaxed text-[#55645D]"><ShieldCheck className="h-4 w-4 shrink-0 text-[#C5A052]" /><span><strong className="text-[#174C3C]">Admission fee:</strong> payable after selection; amount, method, and deadline are specified in the selected-applicant notice.</span></p>
          </div>
        </div>
      </section>

      <section aria-label="BAUET campus" className="relative h-[70vh] min-h-[420px] max-h-[760px] overflow-hidden bg-[#0F3529] bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('/images/bauet/campus-hero.jpg')" }}>
        <div className="absolute inset-0 bg-[#0F3529]/25" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F3529]/45 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 editorial-container">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">Bangladesh Army University of Engineering &amp; Technology</p>
        </div>
      </section>

      <section id="online-application" className="relative z-10 -mt-20 bg-[#F5F7F3] py-16 shadow-[0_-20px_50px_-32px_rgba(15,53,41,0.45)] sm:-mt-28 sm:py-24">
        <div className="editorial-container">
          <Reveal className="mb-9 max-w-2xl sm:mb-10">
            <SectionEyebrow text="Online Application" />
            <h2 className="font-serif text-3xl font-semibold text-[#26332D] sm:text-4xl">Apply for Admission Online</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#55645D]">Complete the guided preparation form, then continue to the official BAUET application portal.</p>
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="border border-[#174C3C]/12 bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3"><ClipboardList className="h-5 w-5 text-[#C5A052]" /><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#174C3C]">Application steps</span></div>
                <ol className="space-y-2">
                  {steps.map((label, index) => <li key={label}><button type="button" disabled={index > step} onClick={() => { setStep(index); setFormError(''); }} className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-xs transition-colors ${step === index ? 'bg-[#174C3C] text-white' : index < step ? 'text-[#174C3C] hover:bg-[#E5EDE7]' : 'cursor-not-allowed text-[#55645D]/50'}`}><span className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] ${step === index ? 'border-[#C5A052] text-[#D9BA76]' : index < step ? 'border-[#174C3C]/30' : 'border-[#55645D]/20'}`}>{index < step ? <Check className="h-3 w-3" /> : index + 1}</span>{label}</button></li>)}
                </ol>
                <p className="mt-5 border-t border-[#174C3C]/10 pt-4 text-[11px] leading-relaxed text-[#55645D]">Your entries are held only in this browser page and are not sent to BAUET by this preparation form.</p>
              </div>
            </aside>
            <div className="lg:col-span-8">
              <div className="border border-[#174C3C]/15 bg-white p-5 sm:p-8">
                <div className="mb-7 flex items-center justify-between border-b border-[#174C3C]/10 pb-4"><div><span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A052]">Step 0{step + 1} of 05</span><h3 className="mt-1 font-serif text-xl font-semibold text-[#174C3C]">{steps[step]}</h3></div><span className="text-xs tabular-nums text-[#55645D]">{Math.round(((step + 1) / steps.length) * 100)}%</span></div>

                {step === 0 && <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField label="Admission level" value={level} onChange={(value) => changeLevel(value as AdmissionLevel)}><option value="undergraduate">Undergraduate</option><option value="postgraduate">Postgraduate</option></SelectField>
                    <div className="text-xs font-semibold text-[#26332D]">Admission session<div className="mt-2 border border-[#174C3C]/10 bg-[#E5EDE7]/60 px-3.5 py-3 text-sm font-normal">{ADMISSION_DETAILS.session}</div></div>
                    <SelectField label="Faculty" value={facultyName} onChange={(value) => { setFacultyName(value); setProgramId(''); }}><option value="">Choose faculty</option>{availableFaculties.map((faculty) => <option key={faculty.id} value={faculty.shortName}>{faculty.shortName}</option>)}</SelectField>
                    <SelectField label="Department / program" value={programId} onChange={setProgramId}><option value="">Choose program</option>{facultyPrograms.map((program) => <option key={program.id} value={program.id}>{program.program}</option>)}</SelectField>
                  </div>
                  {selectedProgram && <div className="border-l-2 border-[#C5A052] bg-[#E5EDE7]/65 p-4"><p className="text-xs font-semibold text-[#174C3C]">Program details</p><p className="mt-1 text-xs text-[#55645D]">{selectedProgram.duration} · {selectedProgram.credits}</p><p className="mt-3 text-xs leading-relaxed text-[#55645D]">{ADMISSION_DETAILS.eligibilityNote}</p><p className="mt-2 text-xs"><strong className="text-[#174C3C]">Application fee:</strong> {ADMISSION_DETAILS.applicationFee}</p><p className="mt-1 text-xs text-[#55645D]">{ADMISSION_DETAILS.paymentMethods}</p></div>}
                </div>}

                {step === 1 && <FormSection title="Personal information">{personalFields.map(([label, name, type]) => type === 'select' ? <SelectField key={name} label={label} value={values[name] ?? ''} onChange={(value) => updateValue(name, value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Prefer not to say</option></SelectField> : <TextField key={name} label={label} name={name} type={type} value={values[name] ?? ''} onChange={updateValue} />)}</FormSection>}

                {step === 2 && <FormSection title={level === 'undergraduate' ? 'SSC and HSC / equivalent details' : 'Previous degree details'}>{(level === 'undergraduate' ? undergraduateFields : postgraduateFields).map(([label, name]) => <TextField key={name} label={label} name={name} value={values[name] ?? ''} onChange={updateValue} required={name !== 'otherAcademicInfo'} />)}</FormSection>}

                {step === 3 && <div><h3 className="mb-2 font-serif text-xl font-semibold text-[#174C3C]">Supporting documents</h3><p className="mb-5 text-xs leading-relaxed text-[#55645D]">Prepare these files for the official portal. The final required formats and document list are set by the admission circular.</p><div className="grid gap-4 sm:grid-cols-2">{[['Recent photograph', 'photo'], ['Applicant signature', 'signature'], ['Academic certificates', 'certificates'], ['Academic transcripts', 'transcripts'], ['Other supporting documents', 'otherDocs']].map(([label, name]) => <label key={name} className="flex min-h-32 cursor-pointer flex-col justify-center border border-dashed border-[#174C3C]/25 bg-[#F5F7F3] p-4 transition-colors hover:border-[#C5A052]"><Upload className="mb-3 h-5 w-5 text-[#C5A052]" /><span className="text-xs font-semibold text-[#174C3C]">{label}</span><span className="mt-1 text-[10px] text-[#55645D]">Choose file(s)</span><input type="file" multiple={name === 'certificates' || name === 'transcripts' || name === 'otherDocs'} onChange={(event) => setUploads((previous) => ({ ...previous, [name]: Array.from(event.target.files ?? []) }))} className="sr-only" />{uploads[name]?.length ? <span className="mt-2 break-all text-[10px] text-[#26332D]">{uploads[name].map((file) => file.name).join(', ')}</span> : null}</label>)}</div><p className="mt-4 text-[11px] text-[#55645D]">Files stay in your browser; this page does not upload them.</p></div>}

                {step === 4 && <div className="space-y-6"><div className="grid gap-5 sm:grid-cols-2"><div><h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C5A052]">Selected program</h4><p className="text-sm font-semibold text-[#174C3C]">{selectedProgram?.program ?? 'No program selected'}</p><p className="mt-1 text-xs text-[#55645D]">{level === 'undergraduate' ? 'Undergraduate' : 'Postgraduate'} · {ADMISSION_DETAILS.session}</p></div><div><h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C5A052]">Application fee</h4><p className="text-sm font-semibold text-[#174C3C]">{ADMISSION_DETAILS.applicationFee}</p><p className="mt-1 text-xs text-[#55645D]">Payment instructions are confirmed in the official portal.</p></div></div><div className="border-t border-[#174C3C]/10 pt-5"><h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C5A052]">Applicant details</h4><dl className="grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">{personalFields.filter(([, name]) => values[name]).map(([label, name]) => <div key={name} className="flex justify-between gap-3 border-b border-[#174C3C]/8 py-2"><dt className="text-[#55645D]">{label}</dt><dd className="text-right font-medium text-[#26332D]">{values[name]}</dd></div>)}</dl></div><div className="border-t border-[#174C3C]/10 pt-5"><h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C5A052]">Academic information</h4><dl className="grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">{academicReviewFields.filter(([, name]) => values[name]).map(([label, name]) => <div key={name} className="flex justify-between gap-3 border-b border-[#174C3C]/8 py-2"><dt className="text-[#55645D]">{label}</dt><dd className="text-right font-medium text-[#26332D]">{values[name]}</dd></div>)}</dl></div><div className="border-t border-[#174C3C]/10 pt-5"><h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C5A052]">Documents prepared</h4><ul className="space-y-2 text-xs text-[#55645D]">{Object.entries(uploads).filter(([, files]) => files.length > 0).map(([name, files]) => <li key={name}><span className="font-semibold text-[#174C3C]">{name.replace(/([A-Z])/g, ' $1')}: </span>{files.map((file) => file.name).join(', ')}</li>)}{Object.values(uploads).every((files) => files.length === 0) && <li>No files selected.</li>}</ul></div><label className="flex items-start gap-3 border border-[#174C3C]/12 bg-[#E5EDE7]/55 p-4 text-xs leading-relaxed text-[#55645D]"><input type="checkbox" checked={declared} onChange={(event) => setDeclared(event.target.checked)} className="mt-0.5 accent-[#174C3C]" />I confirm that I have reviewed the information entered and will verify all eligibility, fee, and document requirements in the official BAUET admission notice.</label><p className="text-xs leading-relaxed text-[#55645D]">{ADMISSION_DETAILS.applicationNote}</p></div>}

                {formError && <p role="alert" className="mt-5 border-l-2 border-[#9A5B36] bg-[#9A5B36]/5 px-3 py-2 text-xs text-[#713A23]">{formError}</p>}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#174C3C]/10 pt-5">
                  {step > 0 ? <button type="button" onClick={() => { setStep((current) => current - 1); setFormError(''); }} className="px-4 py-3 text-xs font-semibold text-[#174C3C] hover:bg-[#E5EDE7]">Back</button> : <span />}
                  {step < steps.length - 1 ? <button type="button" onClick={nextStep} className="inline-flex items-center gap-2 bg-[#174C3C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#193B55]">Continue <ArrowRight className="h-4 w-4" /></button> : <button type="button" onClick={continueToPortal} className="inline-flex items-center gap-2 bg-[#174C3C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#193B55]">Continue to official portal <ArrowUpRight className="h-4 w-4" /></button>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#174C3C]/10 bg-white">
        <div className="grid md:min-h-[38rem] md:grid-cols-2">
          <div className="flex flex-col justify-between border-b border-[#174C3C]/10 px-6 py-12 sm:px-10 sm:py-16 md:border-b-0 md:border-r md:px-12 md:py-20">
            <Reveal>
              <SectionEyebrow text="Answers & Guidance" />
              <h2 className="mt-10 font-sans text-4xl font-medium tracking-tight text-[#193B4A] sm:text-5xl">Help Center</h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#62666A]">Explore common questions from students and parents, answered by our admissions team.</p>
            </Reveal>
            <div className="mt-16 flex flex-col gap-3 text-sm text-[#62666A] sm:flex-row sm:items-end sm:justify-between sm:gap-5 md:mt-20">
              <p className="max-w-[13rem] leading-relaxed">Or get in touch with our<br />Admission Office.</p>
              <a className="font-semibold text-[#193B4A] hover:text-[#174C3C]" href={`mailto:${UNIVERSITY_INFO.email}`}>{UNIVERSITY_INFO.email}</a>
            </div>
          </div>
          <div className="min-w-0 divide-y divide-[#193B4A]/10">
            {ADMISSION_DETAILS.faqs.map((faq, index) => <div key={faq.question} className="px-6 sm:px-10 lg:px-12">
              <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-start gap-6 py-6 text-left sm:py-7">
                <span aria-hidden="true" className="mt-0.5 w-6 shrink-0 text-center text-2xl font-light leading-none text-[#193B4A]">{openFaq === index ? '−' : '+'}</span>
                <span className="font-sans text-base font-medium leading-snug text-[#193B4A] sm:text-lg">{faq.question}</span>
              </button>
              {openFaq === index && <p className="max-w-2xl pb-7 pl-12 text-sm leading-relaxed text-[#62666A] sm:text-base">{faq.answer}</p>}
            </div>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="editorial-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4"><SectionEyebrow text="Admission Office" /><h2 className="font-serif text-3xl font-semibold text-[#26332D] sm:text-4xl">Need Help with Your Admission?</h2><p className="mt-4 text-sm leading-relaxed text-[#55645D]">Our admission team is here to assist you throughout the application process.</p><div className="mt-7 space-y-4 border-t border-[#174C3C]/15 pt-5 text-sm"><p className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-[#C5A052]" /><span><strong className="block text-xs text-[#174C3C]">Admission Office</strong><a className="mt-1 inline-block text-[#55645D] hover:text-[#174C3C]" href={`tel:${UNIVERSITY_INFO.phones.admission1.replace(/[^+\d]/g, '')}`}>{UNIVERSITY_INFO.phones.admission1}</a></span></p><p className="flex items-start gap-3"><Users className="mt-0.5 h-4 w-4 text-[#C5A052]" /><span><strong className="block text-xs text-[#174C3C]">Email</strong><a className="mt-1 inline-block text-[#55645D] hover:text-[#174C3C]" href={`mailto:${UNIVERSITY_INFO.email}`}>{UNIVERSITY_INFO.email}</a></span></p><p className="flex items-start gap-3"><GraduationCap className="mt-0.5 h-4 w-4 text-[#C5A052]" /><span><strong className="block text-xs text-[#174C3C]">Office address</strong><span className="mt-1 inline-block text-[#55645D]">{UNIVERSITY_INFO.location}</span></span></p></div></Reveal>
          <div className="lg:col-span-8"><div className="border border-[#174C3C]/15 bg-white p-5 sm:p-8"><h3 className="mb-6 font-serif text-xl font-semibold text-[#174C3C]">Send an admission inquiry</h3><form onSubmit={submitInquiry} className="grid gap-4 sm:grid-cols-2"><InquiryField label="Full name" name="name" /><InquiryField label="Email address" name="email" type="email" /><InquiryField label="Phone number" name="phone" type="tel" /><label className="block text-xs font-semibold text-[#26332D]">Department<select name="department" defaultValue="" className="mt-2 w-full border border-[#174C3C]/20 bg-white px-3.5 py-3 text-sm font-normal"><option value="">Select (optional)</option>{FACULTIES.map((faculty) => <option key={faculty.id}>{faculty.shortName}</option>)}</select></label><label className="block text-xs font-semibold text-[#26332D] sm:col-span-2">Subject<input name="subject" required className="mt-2 w-full border border-[#174C3C]/20 bg-white px-3.5 py-3 text-sm font-normal" /></label><label className="block text-xs font-semibold text-[#26332D] sm:col-span-2">Message<textarea name="message" required rows={4} className="mt-2 w-full resize-y border border-[#174C3C]/20 bg-white px-3.5 py-3 text-sm font-normal" /></label><div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2"><p className="max-w-md text-[10px] leading-relaxed text-[#55645D]">This opens your email application with the inquiry details addressed to BAUET; this page does not send or store inquiries.</p><button type="submit" className="bg-[#174C3C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#193B55]">{inquirySent ? 'Open email again' : 'Submit Inquiry'}</button></div></form></div></div>
        </div>
      </section>
    </div>
  );
}

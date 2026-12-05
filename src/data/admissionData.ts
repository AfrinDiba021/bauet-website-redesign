import { ACADEMIC_PROGRAMS, ADMISSION_WINTER_2026 } from './bauetData';

export const ADMISSION_DETAILS = {
  status: ADMISSION_WINTER_2026.isOpen ? 'open' : 'closed',
  session: ADMISSION_WINTER_2026.semester,
  applicationStart: 'Not listed in the available admission information',
  applicationDeadline: ADMISSION_WINTER_2026.lastDateApplication,
  testDate: ADMISSION_WINTER_2026.admissionTestDate,
  resultDate: ADMISSION_WINTER_2026.resultDate,
  applicationFee: ADMISSION_WINTER_2026.applicationFee,
  paymentMethods: 'Payment methods are listed in the official application portal.',
  applicationUrl: ADMISSION_WINTER_2026.portalUrl,
  informationUrl: ADMISSION_WINTER_2026.noticeUrl,
  eligibilityNote: 'Minimum GPA/CGPA and subject requirements are not included in the available project data. Please check the official admission circular for current criteria.',
  applicationNote: 'This page does not submit applications or process payments. Continue to BAUET’s official admission portal to apply.',
  requirements: {
    undergraduate: [
      'Applicants should review the current BAUET admission circular for SSC/equivalent and HSC/equivalent qualifications.',
      'Required academic background and minimum GPA can vary by program; confirm the current criteria with the official circular.',
      'Keep examination details and supporting certificates available for the official application.',
    ],
    postgraduate: [
      'Applicants should review the current BAUET admission circular for the required previous degree and academic background.',
      'Minimum CGPA, accepted disciplines, and any additional conditions are program specific; confirm them with the official circular.',
      'Keep degree certificates, transcripts, and supporting documents available for the official application.',
    ],
  },
  process: [
    { title: 'Select your department', detail: 'Compare the available programs and confirm you meet the published eligibility criteria.' },
    { title: 'Complete the online application', detail: 'Enter your personal and academic information in BAUET’s official application portal.' },
    { title: 'Pay the application fee', detail: `The listed application fee is ${ADMISSION_WINTER_2026.applicationFee}. Confirm accepted payment methods in the portal.` },
    { title: 'Submit and save confirmation', detail: 'Submit through the official portal and keep its confirmation or application reference for your records.' },
    { title: 'Attend the admission test and check results', detail: `The current listed test date is ${ADMISSION_WINTER_2026.admissionTestDate}. Check BAUET’s official notice channels for instructions and results.` },
    { title: 'Complete admission if selected', detail: 'Follow the selection notice for deadlines, admission fees, payment instructions, and required original documents.' },
  ],
  faqs: [
    { question: 'What are the basic admission requirements?', answer: 'Requirements depend on the degree level and program. Review the current official admission circular for the qualifications and documents required.' },
    { question: 'Are admission requirements different for each department?', answer: 'They may vary by program. The current department-specific GPA and subject criteria are not listed in this page’s source data; confirm them in the official circular.' },
    { question: 'How much is the application fee?', answer: `The available intake information lists the application fee as ${ADMISSION_WINTER_2026.applicationFee}. Confirm the current amount in the official portal before paying.` },
    { question: 'How can I pay the application fee?', answer: 'Accepted payment options and instructions are provided by the official application portal. They are not specified in the available project information.' },
    { question: 'Can I pay the application fee physically?', answer: 'The available information does not confirm physical payment. Please contact the Admission Office or check the official circular.' },
    { question: 'Is there an admission test?', answer: `The current intake information lists an admission test on ${ADMISSION_WINTER_2026.admissionTestDate}. Check the official notice for program-specific instructions.` },
    { question: 'How can I check my application status?', answer: 'Use the official admission portal or the instructions in your application confirmation. This website does not have access to application records.' },
    { question: 'What happens after submitting the application?', answer: 'Save the confirmation from the official portal and follow its instructions for any test, result, or document verification.' },
    { question: 'How can I pay the admission fee after selection?', answer: 'The selected-applicant notice provides the applicable fees, payment channels, and deadline. These details are not available here.' },
    { question: 'Can I edit my submitted application?', answer: 'Editing rules depend on the official portal and intake. Contact the Admission Office before making changes to a submitted application.' },
  ],
} as const;

export const ADMISSION_LEVELS = {
  undergraduate: ACADEMIC_PROGRAMS.filter((program) => program.level === 'undergraduate'),
  postgraduate: ACADEMIC_PROGRAMS.filter((program) => program.level === 'graduate'),
} as const;

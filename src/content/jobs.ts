import type { SprayName } from '~/features/jobs/sprays/shapes';

/** One stretch of the rail, with a graffiti piece per company. */
export interface Job {
  readonly company: string;
  readonly spray: SprayName;
  readonly role: string;
  readonly when: string;
  readonly text?: string;
  readonly work?: readonly string[];
  readonly stack?: string;
}

export const JOBS: readonly Job[] = [
  {
    company: 'Gratio',
    spray: 'gratio',
    role: 'React Frontend Developer',
    when: 'November 2024 to now',
    work: [
      'Billing service',
      'A tool that automates CRM lead parsing',
      'Automated data visualization for accounting',
      'Architecture design',
    ],
    stack: 'Vite, React, SCSS, MUI, Redux, Zustand',
  },
  {
    company: 'School 21',
    spray: 'school21',
    role: 'Student in Kazan',
    when: '2024 to 2025',
    text: 'A programming school funded by Sber.',
  },
  {
    company: 'DanBot Hosting',
    spray: 'danbot',
    role: 'React Frontend Developer',
    when: 'December 2022 to January 2024',
    work: [
      'Authentication microservice',
      'Migration of legacy class components',
      'Hosting panel',
      'UI component library',
    ],
    stack: 'Next.js, Panda CSS, Styled-components, Zustand',
  },
];

import { GITHUB, TELEGRAM } from '~/content/links';

/** What Phone and Contact show until the real clock takes over. */
export const PLACEHOLDER_TIME = '17:54';
export const TIME_ZONE = 'Asia/Tbilisi';

export const META = {
  title: 'Kamil Sakhabutdinov (dominnya), frontend developer in Tbilisi',
  description:
    'Kamil Sakhabutdinov, known as dominnya. Frontend developer in Tbilisi, Georgia: React, Next.js, Vue and TypeScript.',
};

export const HERO = {
  name: 'Kamil',
  lettering: ['Ka', 'mil'],
  speaker: 'Kamil Sakhabutdinov:',
  line: 'I’m a frontend developer in Tbilisi. I’ve spent 4+ years building websites and apps that work well.',
};

/** Stars across my own repositories, 24 December 2026. Typed in by hand, so it needs an update now and then. */
export const REP = { stars: 123, href: `${GITHUB}?tab=repositories&sort=stargazers` };

export const ABOUT = {
  caption: 'Kamil, or just dominnya',
  portrait: 'Portrait of Kamil in a navy jacket, looking off to the side',
  story: [
    'I’m self-taught. I started with Java for mobile, moved to the web with JavaScript, and stayed.',
    'My passion is tech, so most of my projects are open source. Some automate my life, and some express my obsession with art.',
    'Off the clock I’m into gaming, studying, and experimenting with web design.',
  ],
  facts: [
    { term: 'Based in', detail: 'Tbilisi, Georgia' },
    { term: 'English', detail: 'C1' },
    { term: 'Russian', detail: 'Native' },
  ],
};

export const CONTACTS = [
  { label: 'telegram', handle: '@dominnya', href: TELEGRAM },
  { label: 'email', handle: 'dominnya@gmail.com', href: 'mailto:dominnya@gmail.com' },
  { label: 'github', handle: 'dominnya', href: GITHUB },
  { label: 'linkedin', handle: 'in/dominnya', href: 'https://www.linkedin.com/in/dominnya' },
  { label: 'my cv', handle: 'one page, PDF', href: 'https://cv.domin.zip/resume/cv.pdf' },
];

export interface Project {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  url: string;
  year: string;
  status: string;
  accent: string;
  accentSoft: string;
  category: string;
  features: { title: string; body: string }[];
  stats: { value: string; label: string }[];
  story: string[];
  notice?: string;
  ogImage: string;
}

export const site = {
  name: 'tangydust',
  realName: 'Nirvan',
  role: 'Self-taught AI developer',
  age: 14,
  email: 'tangydust@zohomail.in',
  github: 'https://github.com/TANG-software',
  location: 'India',
  description:
    'tangydust (Nirvan) is a 14-year-old self-taught developer in India who builds free, useful software on his own — a multilingual AI health assistant and a browser video editor with no watermark.',
  keywords: [
    'tangydust',
    'Nirvan',
    '14 year old developer',
    'teen developer India',
    'Metangy',
    'Medi AI',
    'Vitar Edit',
    'free video editor',
    'AI health assistant',
    'self-taught programmer',
  ],
};

export const projects: Project[] = [
  {
    slug: 'metangy',
    ogImage: '/og/og-metangy.jpg',
    name: 'Metangy',
    kicker: 'AI health assistant',
    tagline: 'Health answers in your own language.',
    summary:
      'A free AI health assistant that answers in 50+ languages, reads a photo of your lab report and explains every value in plain words. No account needed.',
    url: 'https://medi-ai-zrn6.onrender.com',
    year: '2025',
    status: 'Live',
    accent: '#5fe3b6',
    accentSoft: 'rgba(95,227,182,0.14)',
    category: 'HealthApplication',
    features: [
      {
        title: 'Ask anything',
        body: 'Symptoms, medicines, or a report you do not understand. Metangy replies in the language you write in — all 22 official Indian languages included.',
      },
      {
        title: 'Report Lens',
        body: 'Photograph a lab report. The text is read on your device, and each value is explained against its normal range, in words you can actually use.',
      },
      {
        title: 'Listen and speak',
        body: 'Answers can be read aloud, and you can speak your question instead of typing it. Useful when reading a screen is not the easiest way in.',
      },
      {
        title: 'Emergency aware',
        body: 'If something sounds like an emergency, Metangy stops and tells you to call 112. It gives information, never a diagnosis.',
      },
    ],
    stats: [
      { value: '50+', label: 'Languages' },
      { value: '22', label: 'Official Indian languages' },
      { value: '10', label: 'AI engines, with failover' },
      { value: '167', label: 'Curated health topics' },
    ],
    story: [
      'Metangy started at thirteen, from a simple frustration: good health information on the internet is written for people who already speak English and already understand medical words. For most of India, that is not the case.',
      'Over about 180 days — mostly after school — the interface, the server, the language handling and the health knowledge base were written from scratch. Ten AI engines sit behind one assistant with automatic failover, so a single provider going down does not take the answers with it.',
      'The medical content was assembled by hand from public sources such as the NHS and WHO, then trimmed down to what a person can actually act on. Every answer carries the same reminder: this is information, not a diagnosis.',
    ],
    notice:
      'Metangy gives general health information, not a medical diagnosis. If you think it is an emergency, call 112 in India right away instead of asking an app.',
  },
  {
    slug: 'vitar-edit',
    ogImage: '/og/og-vitar.jpg',
    name: 'Vitar Edit',
    kicker: 'Video editor',
    tagline: 'The best free video editor you can open in a browser.',
    summary:
      'A full video editor in a browser tab — multi-track timeline, auto captions, 40 transitions, picture-in-picture and noise removal. 1080p export with no watermark, no account, no install.',
    url: 'https://vitar-edit.onrender.com',
    year: '2026',
    status: 'Live',
    accent: '#f3a95c',
    accentSoft: 'rgba(243,169,92,0.14)',
    category: 'MultimediaApplication',
    features: [
      {
        title: 'Real timeline editing',
        body: 'Multi-track timeline with trimming, splitting and layering. The kind of editing you expect from desktop software, inside a tab.',
      },
      {
        title: 'Auto captions',
        body: 'Captions generated for your footage and laid onto the timeline as editable text, not baked into the picture.',
      },
      {
        title: '40 transitions',
        body: 'Wipes, dissolves, slides and more, plus picture-in-picture and noise removal for footage shot on a phone.',
      },
      {
        title: 'Private by default',
        body: 'Your footage never leaves your device. No upload, no watermark, no sign-up — and it keeps working offline.',
      },
    ],
    stats: [
      { value: '1080p', label: 'Export resolution' },
      { value: '40', label: 'Transitions' },
      { value: '0', label: 'Watermarks' },
      { value: '0', label: 'Accounts required' },
    ],
    story: [
      'Every free video editor online asks for the same three things: an account, an upload, and a watermark on the way out. On a phone with a slow connection, all three are the reason the edit never gets finished.',
      'Vitar Edit takes the opposite approach. The whole editor runs in the browser, so the footage stays on the device it was shot on. Exports come out at 1080p with nothing stamped over them.',
      'It runs on Android, iPhone and desktop from the same link — no install, no app store, no version to keep updated. Close the tab and nothing is left behind.',
    ],
  },
];

export const stack = [
  'TypeScript',
  'JavaScript',
  'Node.js',
  'React',
  'Astro',
  'Python',
  'Canvas',
  'WebCodecs',
  'Web Audio',
  'IndexedDB',
  'Service Workers',
  'PWA',
  'Cloudflare',
  'Render',
];

export const principles = [
  {
    title: 'Free, with no catch',
    body: 'No paywall, no watermark, no "premium" tier hiding the thing you actually came for.',
  },
  {
    title: 'No account to try it',
    body: 'If a tool needs a sign-up before it does anything useful, it is not finished yet.',
  },
  {
    title: 'Your data stays yours',
    body: 'Reading, editing and processing happen on your device wherever the browser allows it.',
  },
  {
    title: 'Built for real devices',
    body: 'A phone on a patchy connection in a small town is the target, not a desktop in a lab.',
  },
];

export const timeline = [
  {
    when: 'Age 13',
    title: 'Started Metangy',
    body: 'Began building a health assistant that could answer in the languages people actually speak at home.',
  },
  {
    when: '180 days later',
    title: 'Shipped Metangy',
    body: 'Ten AI engines, 167 curated topics and 50+ languages, written mostly after school and on weekends.',
  },
  {
    when: 'Age 14',
    title: 'Built Vitar Edit',
    body: 'A browser video editor that exports 1080p with no watermark and never uploads your footage.',
  },
  {
    when: 'Now',
    title: 'Building in public',
    body: 'Every project lives on GitHub. New tools go up as they are ready, not when they are perfect.',
  },
];

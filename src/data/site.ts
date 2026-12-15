export interface Step {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  /** Live app, if there is one. */
  url?: string;
  /** Public repo, if there is one. */
  repoUrl?: string;
  /** ISO date — projects are ordered newest first from this. */
  date: string;
  /** Human-readable version of `date`. */
  displayDate: string;
  status: string;
  accent: string;
  accentSoft: string;
  category: string;
  features: Step[];
  howItWorks: Step[];
  stats: { value: string; label: string }[];
  tech: string[];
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

const rawProjects: Project[] = [
  {
    slug: 'vitar-edit',
    name: 'Vitar Edit',
    kicker: 'Video editor',
    tagline: 'The best free video editor you can open in a browser.',
    summary:
      'A full video editor in a browser tab — multi-track timeline, word-level auto captions, 40 transitions, picture-in-picture and noise removal. 1080p export with no watermark, no account, no install.',
    url: 'https://vitar-edit.onrender.com',
    date: '2026-11-17',
    displayDate: 'November 2026',
    status: 'Live',
    accent: '#f3a95c',
    accentSoft: 'rgba(243,169,92,0.14)',
    category: 'MultimediaApplication',
    ogImage: '/og/og-vitar.jpg',
    features: [
      {
        title: 'A real multi-track timeline',
        body: 'Clips laid out with filmstrips and waveforms, so you can see the frame you are cutting on and the audio you are cutting with. Trim, split and layer without leaving the tab.',
      },
      {
        title: 'Captions you can fix word by word',
        body: 'Auto captions arrive as editable text, not burned into the picture. If the recogniser mishears a word, you correct that word — not the whole line.',
      },
      {
        title: 'Transitions, overlays and clean audio',
        body: 'Forty transitions, picture-in-picture and noise removal — the things you actually reach for when editing footage shot on a phone in a noisy room.',
      },
      {
        title: 'Your footage never leaves your device',
        body: 'Editing and export both run on the visitor\u2019s machine. Projects live in the browser\u2019s own storage or in your own Google Drive. Nothing is uploaded to a server.',
      },
    ],
    howItWorks: [
      {
        title: 'Import',
        body: 'You pick files from your device. They are read locally — no upload step, no queue, no waiting on a connection.',
      },
      {
        title: 'Edit',
        body: 'Clips land on a multi-track timeline with filmstrips and waveforms. Cutting, splitting and layering all happen in the browser.',
      },
      {
        title: 'Caption',
        body: 'Auto captions are generated and placed as text on the timeline, where each word can be corrected before export.',
      },
      {
        title: 'Export',
        body: 'The finished video is rendered at 1080p on your own device and saved straight to it. No watermark is added, because there is nothing to pay for.',
      },
      {
        title: 'Keep working offline',
        body: 'Install it as an app on Android, iPhone or desktop and it opens without a connection. Projects survive a closed tab.',
      },
    ],
    stats: [
      { value: '1080p', label: 'Export resolution' },
      { value: '40', label: 'Transitions' },
      { value: '0', label: 'Watermarks' },
      { value: '0', label: 'Accounts required' },
    ],
    tech: ['JavaScript', 'PWA', 'IndexedDB', 'Offline-first', 'Google Drive API'],
    story: [
      'Every free video editor online asks for the same three things: an account, an upload, and a watermark on the way out. On a phone with a slow connection, all three are the reason the edit never gets finished.',
      'Vitar Edit takes the opposite approach. The whole editor runs in the browser, so the footage stays on the device it was shot on. Exports come out at 1080p with nothing stamped over them.',
      'It installs as an app on Android and iPhone, and as an Android APK if you would rather not use a browser at all. Close the tab and nothing is left behind on someone else\u2019s server.',
    ],
  },
  {
    slug: 'metangy',
    name: 'Metangy',
    kicker: 'AI health assistant',
    tagline: 'Health answers in your own language.',
    summary:
      'A free AI health assistant that answers in 50+ languages, reads a photo of your lab report and explains every value in plain words. Ten AI engines behind one assistant, and no account needed to try.',
    url: 'https://medi-ai-zrn6.onrender.com',
    repoUrl: 'https://github.com/TANG-software/Metangy-medi-ai-',
    date: '2026-09-16',
    displayDate: 'September 2026',
    status: 'Live',
    accent: '#5fe3b6',
    accentSoft: 'rgba(95,227,182,0.14)',
    category: 'HealthApplication',
    ogImage: '/og/og-metangy.jpg',
    notice:
      'Metangy gives general health information, not a medical diagnosis. If you think it is an emergency, call 112 in India right away instead of asking an app.',
    features: [
      {
        title: 'Ask anything, in your language',
        body: 'Symptoms, medicines, or a report you do not understand. Metangy replies in the language you write in — 50+ languages, including all 22 official Indian ones — and you can speak your question instead of typing it.',
      },
      {
        title: 'Report Lens',
        body: 'Photograph a lab report. The text is read on your device, and each value is explained against its normal range, in words you can act on rather than terms you have to look up.',
      },
      {
        title: 'Ten engines behind one answer',
        body: 'Groq, Sarvam, Mistral, Gemini, OpenRouter, Together, Cohere, Cerebras, SambaNova and Plugsky. If one provider fails or rate-limits, the next takes over automatically.',
      },
      {
        title: 'It stops when something is dangerous',
        body: 'Ten deterministic red-flag rules run on every question — cardiac, stroke, breathing, bleeding and more. Anything that looks like an emergency stops the conversation and points to 112.',
      },
    ],
    howItWorks: [
      {
        title: 'You ask',
        body: 'Typed or spoken, in any of 50+ languages. The language you use is the language you get back.',
      },
      {
        title: 'An engine answers',
        body: 'The question goes to one of ten AI providers. If that one fails, times out or hits a limit, the next in the chain answers instead — the user never sees an error page.',
      },
      {
        title: 'The answer is grounded',
        body: 'Replies are checked against a curated health knowledge base rather than left to the model alone, so the advice stays specific and consistent.',
      },
      {
        title: 'Danger is checked first',
        body: 'Ten deterministic rules scan for emergency language before anything is returned. A match overrides the model entirely and shows the emergency warning.',
      },
      {
        title: 'You get it back',
        body: 'Written in your language, formatted to be readable on a phone, and able to be read aloud if reading a screen is not the easiest way in.',
      },
    ],
    stats: [
      { value: '50+', label: 'Languages' },
      { value: '22', label: 'Official Indian languages' },
      { value: '10', label: 'AI engines, with failover' },
      { value: '167', label: 'Health topics' },
    ],
    tech: [
      'JavaScript',
      'PWA',
      'On-device OCR',
      '10 AI providers',
      'Speech in / out',
      'Multilingual',
    ],
    story: [
      'Metangy started at thirteen, from a simple frustration: good health information on the internet is written for people who already speak English and already understand medical words. For most of India, that is not the case.',
      'Over about 180 days — mostly after school — the interface, the server, the language handling and the health knowledge base were written from scratch. Ten AI engines sit behind one assistant with automatic failover, so a single provider going down does not take the answers with it.',
      'The medical content was assembled by hand from public sources such as the NHS and WHO, then trimmed down to what a person can actually act on. The topic list is also published openly — 134 topics and 10 red-flag rules under CC-BY-4.0 — so anyone building a health assistant can start from something safe. Every answer still carries the same reminder: this is information, not a diagnosis.',
    ],
  },
];

/** Newest first — the home page renders in this order. */
export const projects: Project[] = [...rawProjects].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const latestProject = projects[0];

/** What has been built, by kind. Edit these numbers as more ships. */
export const buildBreakdown = [
  { label: 'Apps', value: 6 },
  { label: 'Algorithms', value: 3 },
  { label: 'Websites', value: 5 },
];

export const totalBuilt = buildBreakdown.reduce((sum, item) => sum + item.value, 0);

/** How many of those are live and open to anyone right now. */
export const totalPublished = projects.length;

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
    body: 'Ten AI engines, a curated health knowledge base and 50+ languages, written mostly after school.',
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

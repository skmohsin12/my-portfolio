/**
 * Resume PDF
 * ----------
 * Drop your real resume here, replacing the placeholder:
 *   public/Shaikh_Mohsin_Resume.pdf
 *
 * The Resume button downloads that file from the site root.
 * If you use a different filename, update resumeUrl and resumeFilename.
 */

export const profile = {
  name: 'Shaikh Mohsin',
  role: 'Full-Stack Developer',
  email: 'mr.skmohsin12@gmail.com',
  phoneDisplay: '+91 83296 78817',
  phoneHref: 'tel:+918329678817',
  location: 'India',
  resumeUrl: '/Shaikh_Mohsin_Resume.pdf',
  resumeFilename: 'Shaikh_Mohsin_Resume.pdf',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const ticker = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express',
  'GraphQL',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'AWS',
  'Docker',
  'Socket.io',
  'Tailwind CSS',
]

export const focus = [
  'Multi-tenant products',
  'Auth and permissions',
  'Realtime alerts',
  'Files, mail, and deploys',
]

export const about = {
  index: '01',
  kicker: 'About',
  title: 'I stay for the part after the demo.',
  paragraphs: [
    'Most of the products I have worked on are awkward in a useful way. More than one company on the same platform. Roles that must not leak into each other. A person in the field who needs the status now, not at the end of the day. I like that kind of software. The screen is only half of it.',
    'At MJB Technology Solutions I built applications from an empty repository: React and Next.js for the interface, Node and Express for the API, and PostgreSQL, MySQL, or MongoDB depending on the data. Around the happy path I wired the things that usually get postponed — JWT and role checks, documents on AWS S3, mail with SendGrid or Nodemailer, texts with Twilio, live updates with Socket.io, and a Docker plus GitHub Actions path so a release was a script and not a memory test.',
    'Rysun Labs, formerly Krish Compusoft Services, was where I learned to be careful with the interface itself. React applications, components meant to be shared, and bugs that sat between a screen and a REST API. I was in the Scrum meetings with the client, which is a good place to find out that a clever component was solving the wrong request. Before that, at Umitas Technologies, the work was closer to the design: mockups became React screens, and those screens had to fetch real data and stay in step with it. These days I also keep Cursor, Claude, ChatGPT, and Gemini in the loop, mostly so repetitive code takes less of the day. They draft. I still decide.',
  ],
  principles: [
    {
      title: 'Roles and data first',
      text: 'Who can see a record, and how records relate, gets settled before the interface gets fancy.',
    },
    {
      title: 'The side paths ship too',
      text: 'Uploads, email, and texts are part of the feature when the job needs them — not a follow-up ticket.',
    },
    {
      title: 'Releases stay dull',
      text: 'Same build, same steps, so shipping is not the risky part of the week.',
    },
  ],
  education: {
    school: 'Swami Ramanand Teerth Marathwada University, Nanded',
    degrees: [
      'M.Sc. Software Engineering',
      'B.C.A. — Bachelor of Computer Applications',
    ],
  },
}

export const skillGroups = [
  {
    id: 'frontend',
    icon: 'frontend',
    title: 'Frontend',
    text: 'Interfaces in React and Next.js, typed where it helps, and laid out so a phone is not an afterthought.',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Tailwind CSS',
      'Material UI',
      'Ant Design',
      'Bootstrap',
      'HTML & CSS',
    ],
  },
  {
    id: 'backend',
    icon: 'backend',
    title: 'Backend & data',
    text: 'APIs, realtime, and the databases under them. Most of the production work has been REST. GraphQL is in the toolkit when a screen needs it.',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'GraphQL',
      'Socket.io',
      'JWT',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: 'Cloud & delivery',
    text: 'AWS for the pieces that should not live on one machine. Docker and GitHub Actions so a release is the same on Tuesday as it was on Monday.',
    items: ['AWS', 'S3', 'Docker', 'GitHub Actions', 'GitHub', 'Postman', 'Agile / Scrum'],
  },
  {
    id: 'ai',
    icon: 'ai',
    title: 'AI in the workflow',
    text: 'I use these to draft the repetitive parts and to pressure-test a diff. I still read what I ship.',
    items: ['Cursor', 'Claude', 'ChatGPT', 'Gemini'],
  },
]

export const projects = [
  {
    id: 'oneone',
    index: '01',
    featured: true,
    visual: 'soil',
    eyebrow: 'Field operations',
    title: 'OneOne Solutions',
    summary: 'A tenant-aware system for moving soil from the ground it comes from to the site that needs it.',
    points: [
      'Each contractor works in an isolated workspace. A super-admin area creates tenants and decides who can approve, book, or change master data.',
      'The job stays on one platform: site approval, truck booking and scheduling, release, and check-in at the fill site.',
      'Soil types, truck companies, plates, drivers, document types, and ticket series are editable lists, so a new category does not need a code change.',
      'Socket.io keeps the boards current. Email and Twilio texts tell people when it is their turn. Uploads land on S3, with PDF export and CSV import for the bulky parts.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.io', 'AWS S3', 'Twilio'],
  },
  {
    id: 'fintracking',
    index: '02',
    visual: 'network',
    eyebrow: 'Compliance',
    title: 'Fintracking',
    summary: 'Wallet checks and transaction risk for teams who have to show their work.',
    body: 'A React, Node, and MongoDB platform for looking across Bitcoin, Ethereum, Polygon, Ripple, Tron, Bitcoin Cash, and other chains. Third-party chain data is turned into risk reports a compliance person can read. Individual KYC and business KYB sit in the same flow. PDF reports and receipts are produced in the product, and SendGrid carries the notices that used to be assembled by hand. The screens were built for a desk and for a phone, because the review does not always happen at a monitor.',
    stack: ['React', 'Node.js', 'MongoDB', 'REST', 'SendGrid'],
  },
  {
    id: 'ecard',
    index: '03',
    visual: 'card',
    eyebrow: 'Identity cards',
    title: 'E-Card',
    summary: 'ID cards for MuktJivan Corporation, from the form to the printer.',
    body: 'A Next.js and Node application on MongoDB for collecting card data, checking proofs, and sending a card to print. Templates can be adjusted without a fresh release for every wording change. Cost is calculated in the same flow, and each stakeholder sees only the screens their role allows. Progress goes out on its own, so status does not depend on someone remembering to write an email.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Role-based access'],
  },
  {
    id: 'ron',
    index: '04',
    visual: 'wave',
    eyebrow: 'Voice',
    title: 'RON',
    summary: 'A chatbot you can talk to, for tasks that should not need a keyboard.',
    body: 'A React interface with speech recognition and an AI backend, so a person can ask for something out loud and carry the task through. The screen stays quiet on purpose. If the voice is the interface, the page should not compete with it.',
    stack: ['React', 'Speech recognition', 'AI integration'],
  },
]

export const experiences = [
  {
    role: 'Full-Stack Developer',
    company: 'MJB Technology Solutions LLP',
    dates: 'Nov 2023 — Nov 2026',
    summary: 'Greenfield applications, then the quieter work of keeping them trustworthy once people depended on them.',
    stack: 'React · Next.js · Node · PostgreSQL · AWS · Docker',
    points: [
      'Took applications from an empty repository to production with React, Next.js, and Node, choosing MongoDB, MySQL, or PostgreSQL for the shape of the data.',
      'Designed REST APIs, and used Socket.io so status changes showed up without a refresh.',
      'Connected email through SendGrid and Nodemailer, SMS through Twilio, and document storage on AWS S3.',
      'Added JWT authentication and role-based access, and kept schemas and queries in shape as the tables grew.',
      'Shipped with Docker and GitHub Actions. Improved load time with code splitting, lazy loading, and calmer state, and traced production issues instead of guessing at them.',
    ],
  },
  {
    role: 'Software Developer L-II',
    company: 'Rysun Labs',
    former: 'Formerly Krish Compusoft Services',
    dates: 'Apr 2022 — Oct 2023',
    summary: 'React applications, client-facing Scrum, and the defects that sit between a screen and an API.',
    stack: 'React · REST · GitHub · Postman',
    points: [
      'Built and maintained single-page applications in React that people were using daily, not only demoing.',
      'Turned repeated interface pieces into shared responsive components so the product stayed consistent as screens were added.',
      'Wired those screens to REST APIs and closed defects that were making everyday use unreliable. Postman for the API, GitHub for the history.',
      'Sat with clients in Scrum to pin down requirements, order the work, and decide what a sprint could actually hold.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Umitas Technologies Pvt. Ltd.',
    dates: 'Feb 2021 — Apr 2022',
    summary: 'The first stretch of professional work: a design in, a working React screen out, and the API behind it.',
    stack: 'React · React Bootstrap · HTML · CSS',
    points: [
      'Turned wireframes and mockups into responsive screens with React, React Bootstrap, HTML, and CSS, and checked that they held up across browsers.',
      'Pulled repeated interface pieces into shared React components so the next feature did not start from an empty file.',
      'Connected those screens to backend APIs, including the fetch itself and the state that kept the page in step with the response.',
    ],
  },
]

export const sections = {
  skills: {
    index: '02',
    kicker: 'Skills',
    title: 'Tools I reach for on a real project.',
    text: 'A lot of the actual time goes into slow queries, bundle size, and bugs that only show up once the app is live. Those do not fit on a chip, so they are not pretending to.',
  },
  projects: {
    index: '03',
    kicker: 'Projects',
    title: 'Systems with an operation behind them.',
    text: 'Four products. Different domains, same habit of following the work past the first screen.',
  },
  experience: {
    index: '04',
    kicker: 'Experience',
    title: 'Three teams, the same kind of care.',
    text: 'From interface bugs to full platforms, with a preference for software other people can rely on.',
  },
  contact: {
    index: '05',
    kicker: 'Contact',
    title: 'Tell me what you are building.',
    text: 'Email reaches me directly. The form does not store anything — it opens your mail app with the note already written.',
  },
}

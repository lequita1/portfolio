/**
 * Portfolio content written in Luigi's own plain, direct voice.
 */

export const PROFILE = {
  brand: 'Luigi Quita',
  role: 'Web & Game Developer',
  availability: 'Open to internships, freelance work, or junior roles · Philippines',
  headlineLine1: 'Small ideas,',
  headlineLine2: 'finished properly.',
  bio: 'I’m Luigi Quita. I build web apps with React and Express, make 3D games in Roblox Studio, and write small tools to learn how things work.',
  noteLabel: 'A note to myself',
  noteText: '“Finish the small thing. Then make it better.”',
  location: 'Philippines',
  email: 'quitalouie3@gmail.com',
  avatar: './mypicture.jpg',
  avatarAlt: 'Luigi Quita smiling, wearing glasses and a blue shirt',
  socials: [
    { id: 'github', label: 'GitHub', handle: 'lequita1', href: 'https://github.com/lequita1' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Luigi Quita', href: 'https://www.linkedin.com/in/luigi-quita-88a892339/' },
    { id: 'facebook', label: 'Facebook', handle: 'iemluwi', href: 'https://www.facebook.com/iemluwi' },
  ],
};

export const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'lab', label: '3D Lab', href: '#lab' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'game-vault',
    title: 'Game Vault',
    kind: 'Web app',
    category: 'React + RAWG API',
    tagline: 'Less searching. More playing.',
    summary:
      'A game browser made with React and the RAWG API. You can search for games, filter by genre, and sort by popularity.',
    image: './assets/projects/game-vault.png',
    imageAlt:
      'Game Vault’s dark game browser with a search field, genre filters, popularity sorting, and cards showing game artwork, ratings, and release years',
    domainLabel: 'game-vault.app',
    resolution: '1915 × 960',
    deviceType: 'browser',
    stack: ['React', 'JavaScript', 'RAWG API'],
    specs: [
      { label: 'Built with', value: 'React' },
      { label: 'Game data', value: 'RAWG API' },
    ],
    highlights: [
      'Search by title, filter by genre, and sort the catalog by popularity.',
      'Shows cover art, ratings, and release years on each game card.',
    ],
    snippet: {
      method: 'GET',
      endpoint: '/games',
      params: '?genres=action,rpg&ordering=-popularity',
    },
    flow: {
      step1: 'Search & genre filters',
      step2: 'RAWG API request',
      outputs: ['Artwork', 'Ratings', 'Release year'],
    },
    story: {
      whatItDoes:
        'Game Vault makes a big game catalog easier to browse. You can search by name, filter by genres like Action, RPG, and Adventure, and change the sort order. Each card shows the cover art, title, rating, and release year.',
      howItsBuilt:
        'React renders the search bar, filters, and game cards. Data comes straight from the RAWG API using authenticated requests instead of keeping a separate database.',
      ideaBehindIt:
        'I wanted finding a game to feel quick and clear: one search bar, simple filters, and enough info on each card to decide if you want to check it out.',
    },
  },
  {
    id: 'eggscavator',
    title: 'Eggscavator',
    kind: 'Roblox game',
    category: 'Roblox Studio',
    tagline: 'One egg. Multiple endings.',
    summary:
      'A Roblox game made in Roblox Studio. Break an egg to trigger cutscenes, unlock new chapters, and find different endings.',
    image: './assets/projects/eggscavator.png',
    imageAlt:
      'Eggscavator’s Roblox world: a circular plaza, forest paths, mountains, a striped market stall, and a bright pink beam in the distance',
    domainLabel: 'eggscavator.rbx',
    resolution: '1300 × 501',
    deviceType: 'widescreen',
    stack: ['Roblox Studio', 'Cutscenes', 'Chapters'],
    specs: [
      { label: 'Made in', value: 'Roblox Studio' },
      { label: 'Type', value: '3D story game' },
    ],
    highlights: [
      'Breaking an egg starts different cutscenes and leads to multiple endings.',
      'Players unlock new chapters as they explore the plaza and forest.',
    ],
    snippet: {
      method: 'EVENT',
      endpoint: 'Egg.Broken',
      params: '-> playCutscene(chapterId)',
    },
    flow: {
      step1: 'Break the egg',
      step2: 'Check chapter state',
      outputs: ['Cutscenes', 'Chapters', 'Endings'],
    },
    story: {
      whatItDoes:
        'The core loop is simple: break an egg and see what happens next. Different cutscenes and endings turn that small action into a story with chapters to unlock.',
      howItsBuilt:
        'Built in Roblox Studio using a custom 3D map with a central plaza, forest trails, scripted egg interactions, and camera cutscenes.',
      ideaBehindIt:
        'Take one familiar game action and make it surprising so players keep wondering what other endings exist.',
    },
  },
  {
    id: 'pawcare',
    title: 'PawCare',
    kind: 'Mobile app',
    category: 'Flutter + SQLite',
    tagline: 'Pet care, kept offline.',
    summary:
      'A pet-care app made with Flutter and SQLite. It saves pet profiles, reminders, and daily logs on your phone so it works without internet.',
    image: './assets/projects/pawcare.png',
    imageAlt:
      'PawCare’s pet-care dashboard showing a pet profile, daily care progress, a vaccination reminder, activity logging, and quick actions for adding pets and reminders',
    domainLabel: 'pawcare.local',
    resolution: '1280 × 2048',
    deviceType: 'phone',
    stack: ['Flutter', 'SQLite', 'Offline'],
    specs: [
      { label: 'App UI', value: 'Flutter' },
      { label: 'Database', value: 'SQLite on device' },
    ],
    highlights: [
      'Saves pet profiles, reminders, and activity logs directly in local SQLite.',
      'Highlights overdue reminders on the home screen and works offline.',
    ],
    snippet: {
      method: 'SQL',
      endpoint: 'reminders',
      params: 'WHERE due_at <= NOW() AND done = 0',
    },
    flow: {
      step1: 'Profiles & care tasks',
      step2: 'Local SQLite database',
      outputs: ['Progress', 'Reminders', 'Logs'],
    },
    story: {
      whatItDoes:
        'PawCare puts everyday pet care on one home screen. You can view pet profiles, check daily progress, add vaccination reminders, and spot overdue tasks right away.',
      howItsBuilt:
        'Flutter handles the screens and SQLite saves everything directly on the device, so there’s no login or internet connection needed.',
      ideaBehindIt:
        'Give pet owners a simple app to track feeding, vaccines, and daily routines without clutter.',
    },
  },
  {
    id: 'workproof',
    title: 'WorkProof',
    kind: 'Web app',
    category: 'React + Express + Firebase',
    tagline: 'Paid work you can actually show.',
    summary:
      'Connects recent graduates in the Philippines with paid remote projects. Accepted submissions turn into work records for portfolios and résumés.',
    image: './assets/projects/workproof.png',
    imageAlt:
      'WorkProof’s landing page introducing paid projects for recent graduates and showing an example work record for a small business website',
    domainLabel: 'freshgrad-ec02b.web.app',
    liveUrl: 'https://freshgrad-ec02b.web.app/',
    resolution: '1919 × 929',
    deviceType: 'browser',
    stack: ['React', 'Express', 'Firebase'],
    specs: [
      { label: 'Frontend', value: 'React' },
      { label: 'Backend', value: 'Express & Firebase' },
    ],
    highlights: [
      'Shared workspace where clients and graduates review briefs and submissions.',
      'Accepted work creates a verified record backed by Express and Firebase.',
    ],
    snippet: {
      method: 'POST',
      endpoint: '/submissions/accept',
      params: '-> createWorkRecord(gradId)',
    },
    flow: {
      step1: 'Project brief & apply',
      step2: 'Submission review',
      outputs: ['Brief', 'Submit', 'Verified'],
    },
    story: {
      whatItDoes:
        'Clients post a project brief, pick a graduate, and review deliverables in a private workspace. Once a submission is accepted, the graduate earns a work record.',
      howItsBuilt:
        'React powers the frontend, an Express API handles project permissions and workflows, and Firebase manages sign-in and stored records.',
      ideaBehindIt:
        'Help new graduates show real, completed client work when applying for jobs.',
    },
  },
];

export const ENGINEERING_PRACTICES = [
  {
    id: 'separation',
    title: 'Keep things separated',
    description: 'I split data, logic, and UI components so changing one part doesn’t break everything else.',
  },
  {
    id: 'usable',
    title: 'Make it work everywhere',
    description: 'Keyboard navigation, clear contrast, and layouts tested on both phone and desktop.',
  },
  {
    id: 'finish',
    title: 'Finish first, polish after',
    description: 'Get the core feature running end to end, test it in a browser, then clean up the rough edges.',
  },
];

export const SKILL_CATEGORIES = ['All', 'Languages', 'Web & Backend', '3D & Mobile'];

export const SKILLS = [
  { id: 'javascript', name: 'JavaScript', category: 'Language', group: 'Languages', context: 'Game Vault, WorkProof' },
  { id: 'java', name: 'Java', category: 'Language', group: 'Languages', context: 'Core OOP & backend' },
  { id: 'php', name: 'PHP', category: 'Backend', group: 'Web & Backend', context: 'Server-side web' },
  { id: 'react', name: 'React', category: 'Frontend', group: 'Web & Backend', context: 'Game Vault, WorkProof' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Styling', group: 'Web & Backend', context: 'Responsive UI' },
  { id: 'firebase', name: 'Firebase', category: 'Backend', group: 'Web & Backend', context: 'Auth & Firestore' },
  { id: 'three', name: 'Three.js', category: '3D', group: '3D & Mobile', context: '3D Playground' },
  { id: 'flutter', name: 'Flutter', category: 'Mobile', group: '3D & Mobile', context: 'PawCare' },
  { id: 'sqlite', name: 'SQLite', category: 'Database', group: '3D & Mobile', context: 'PawCare offline DB' },
  { id: 'roblox', name: 'Roblox Studio', category: 'Game dev', group: '3D & Mobile', context: 'Eggscavator' },
];

export const ABOUT_TRACKS = [
  {
    title: 'Web apps',
    detail: 'Building frontends in React and backends with Express, PHP, and Firebase.',
  },
  {
    title: '3D & Roblox',
    detail: 'Making 3D story games in Roblox Studio and trying out Three.js in the browser.',
  },
  {
    title: 'Mobile & local data',
    detail: 'Writing Flutter apps that store data locally on the phone with SQLite.',
  },
];

export const INQUIRY_TOPICS = ['Freelance project', 'Internship / Job', 'Just saying hi'];

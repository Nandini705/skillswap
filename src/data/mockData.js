/**
 * Verified college student roll number.
 */
export const STUDENT_ROLL_NUMBER = '2601010015';

export const PLATFORM_INFO = {
  name: 'SkillSwap',
  subtitle: 'Peer Skill Exchange Platform',
  tagline: 'Teach One. Learn One. Grow Together.',
  description:
    'A student-to-student skill exchange platform where you teach skills you already know, learn new ones from peers, and trade 1-on-1 sessions using time credits instead of money.',
};

export const DEMO_MEMBERS = [
  {
    id: 'member-aarav',
    name: 'Aarav Sharma',
    initials: 'AS',
    role: 'B.Tech Computer Science • Year 3',
    avatarColor: 'bg-indigo-600 text-white',
    email: 'aarav.sharma@campus.edu',
    credits: 10,
    activeSessions: 0,
    skillsTaught: 0,
    skillsLearned: 0,
    knownSkills: ['Python', 'Data Structures', 'Git Workflows'],
    learningGoals: ['UI/UX Design', 'Public Speaking'],
  },
  {
    id: 'member-maya',
    name: 'Maya Patel',
    initials: 'MP',
    role: 'B.Des Product Design • Year 2',
    avatarColor: 'bg-purple-600 text-white',
    email: 'maya.patel@campus.edu',
    credits: 10,
    activeSessions: 0,
    skillsTaught: 0,
    skillsLearned: 0,
    knownSkills: ['Figma', 'Design Systems', 'Wireframing'],
    learningGoals: ['React Basics', 'Motion Design'],
  },
  {
    id: 'member-liam',
    name: 'Liam Chen',
    initials: 'LC',
    role: 'B.S. Data Science • Year 4',
    avatarColor: 'bg-violet-600 text-white',
    email: 'liam.chen@campus.edu',
    credits: 10,
    activeSessions: 0,
    skillsTaught: 0,
    skillsLearned: 0,
    knownSkills: ['SQL', 'Pandas', 'Statistics'],
    learningGoals: ['Acoustic Guitar', 'Technical Writing'],
  },
  {
    id: 'member-sofia',
    name: 'Sofia Alvarez',
    initials: 'SA',
    role: 'B.A. Economics & Media • Year 3',
    avatarColor: 'bg-indigo-500 text-white',
    email: 'sofia.alvarez@campus.edu',
    credits: 10,
    activeSessions: 0,
    skillsTaught: 0,
    skillsLearned: 0,
    knownSkills: ['Excel Modeling', 'Pitch Decks', 'Spanish'],
    learningGoals: ['Frontend Web Dev', 'Data Visualization'],
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Development',
  'Design',
  'Data & AI',
  'Communication',
  'Productivity',
  'Creative Arts',
];

export const RECOMMENDED_SKILLS = [
  {
    id: 'skill-react-patterns',
    title: 'React Hooks & Clean UI Architecture',
    mentorName: 'Rohan Verma',
    mentorInitials: 'RV',
    mentorMajor: 'CS Senior • 18 sessions taught',
    category: 'Development',
    credits: 2,
    rating: 4.9,
    reviewCount: 24,
    duration: '60 mins',
    level: 'Intermediate',
    summary:
      'Build reusable, stateful React components with custom hooks, clean props design, and predictable state updates.',
    topics: [
      'Component composition & reusable patterns',
      'Mastering useEffect, useMemo, and custom hooks',
      'Structuring scalable frontend folders',
    ],
  },
  {
    id: 'skill-figma-systems',
    title: 'Figma Auto-Layout & Design Systems',
    mentorName: 'Ananya Iyer',
    mentorInitials: 'AI',
    mentorMajor: 'Product Design • 22 sessions taught',
    category: 'Design',
    credits: 2,
    rating: 4.9,
    reviewCount: 31,
    duration: '60 mins',
    level: 'Beginner Friendly',
    summary:
      'Learn how to turn rough wireframes into responsive, developer-ready components using Auto-Layout and design tokens.',
    topics: [
      'Spacing grids, typography scales, and color tokens',
      'Responsive cards with nested Auto-Layout',
      'Component variants and prototyping basics',
    ],
  },
  {
    id: 'skill-python-data',
    title: 'Python & Pandas for Data Storytelling',
    mentorName: 'Liam Chen',
    mentorInitials: 'LC',
    mentorMajor: 'Data Science • 15 sessions taught',
    category: 'Data & AI',
    credits: 2,
    rating: 4.8,
    reviewCount: 19,
    duration: '60 mins',
    level: 'Beginner Friendly',
    summary:
      'Clean messy CSV datasets, run quick exploratory analysis, and turn insights into crisp visual notebooks.',
    topics: [
      'Data cleaning and filtering with Pandas',
      'Grouping, aggregations, and pivot summaries',
      'Choosing the right chart for your findings',
    ],
  },
  {
    id: 'skill-public-speaking',
    title: 'Confident Technical Pitching & Demos',
    mentorName: 'Sofia Alvarez',
    mentorInitials: 'SA',
    mentorMajor: 'Economics & Media • 14 sessions taught',
    category: 'Communication',
    credits: 1,
    rating: 4.9,
    reviewCount: 27,
    duration: '45 mins',
    level: 'All Levels',
    summary:
      'Structure hackathon pitches, class presentations, and project demos that hold attention without relying on dense slides.',
    topics: [
      'Crafting a crisp 60-second hook',
      'Pacing, voice projection, and slide clarity',
      'Handling live Q&A calmly and concisely',
    ],
  },
  {
    id: 'skill-git-workflow',
    title: 'Git Branching & Collaborative Workflows',
    mentorName: 'Noah Brooks',
    mentorInitials: 'NB',
    mentorMajor: 'Software Eng • 19 sessions taught',
    category: 'Productivity',
    credits: 1,
    rating: 4.7,
    reviewCount: 16,
    duration: '45 mins',
    level: 'Beginner Friendly',
    summary:
      'Stop fearing merge conflicts. Practice clean feature branching, pull request reviews, and rebasing safely.',
    topics: [
      'Clean commits and branch naming conventions',
      'Resolving merge conflicts step by step',
      'Reviewing peer PRs with constructive feedback',
    ],
  },
  {
    id: 'skill-guitar-chords',
    title: 'Acoustic Guitar Chords & Rhythm Basics',
    mentorName: 'Elena Kim',
    mentorInitials: 'EK',
    mentorMajor: 'Architecture • 12 sessions taught',
    category: 'Creative Arts',
    credits: 1,
    rating: 4.8,
    reviewCount: 11,
    duration: '45 mins',
    level: 'Beginner Friendly',
    summary:
      'Unwind between classes by learning essential open chords, smooth transitions, and versatile strumming grooves.',
    topics: [
      'Posture, fretting comfort, and tuning by ear',
      'Four foundational chords for dozens of songs',
      'Strumming dynamics and tempo control',
    ],
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-welcome',
    title: '10 starter credits added',
    description: 'Welcome to SkillSwap! Use credits to book peer learning sessions.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'notif-mentor',
    title: 'Share a skill at Mentor Desk',
    description: 'Preview how teaching sessions work and prepare your first topic.',
    time: 'Today',
    unread: true,
  },
  {
    id: 'notif-roll',
    title: 'Student ID verified: 2601010015',
    description: 'Your campus roll number is linked to your SkillSwap peer profile.',
    time: 'Verified',
    unread: false,
  },
];

// Official AROHA'27 lineup.
// Committee data supplies the organising departments, fees, prizes, and faculty
// coordinators; supplied updates provide additional student coordinators.
// categoryId uses the site's eight-category display taxonomy.
//
// `title` is the event name. `subtitle` is the event type the college named it
// by (Group Dance, Tech Hunt, E-Football and so on). Both come from the
// confirmed 2027 list; do not add another copy of them in a component.
//
// `fee` is the display string with its registration unit: per person, per
// individual, per team, per group, or no unit for a flat fee. `feeTentative`
// marks an amount the college has not yet confirmed.
//
// registrationUrl is the event's own registration form. Paste the full https
// link (for example a Google Forms link) and the event's Register now button
// opens it in a new tab once registration is open in site.js. Leave it null
// until the form exists; the card then shows a disabled "Registration opening
// soon". Never invent a link.

export const EVENTS = [
  {
    id: 'group-dance',
    registrationUrl: null,
    title: 'Fusion Fiesta',
    subtitle: 'Group Dance',
    image: {
      src: '/images/events/group-dance.jpg',
      alt: 'Fusion Fiesta group dance at AROHA',
      width: 540,
      height: 360,
    },
    categoryId: 'dance',
    organisingDepartment: 'Commerce',
    fee: '₹100 per person',
    prize: { first: 15000, second: 10000 },
    facultyCoordinators: ['Ms. Aiswarya Murali'],
    featured: true,
  },
  {
    id: 'band',
    registrationUrl: null,
    title: 'Echo Mosaic',
    subtitle: 'Music Band',
    image: {
      src: '/images/events/band.avif',
      alt: 'Echo Mosaic music band at AROHA',
      width: 740,
      height: 493,
    },
    categoryId: 'music',
    organisingDepartment: 'Commerce',
    fee: '₹750 per team',
    prize: { first: 15000, second: 10000 },
    teamLimit: 'Maximum 5 teams',
    facultyCoordinators: ['Ms. Simi Xavier'],
    featured: true,
  },
  {
    id: 'theme-walk',
    registrationUrl: null,
    title: 'Allure',
    subtitle: 'Theme Walk',
    image: {
      src: '/images/events/theme-walk.jpg',
      alt: 'Allure theme walk at AROHA',
      width: 672,
      height: 384,
    },
    categoryId: 'performance-fashion',
    organisingDepartment: 'Commerce',
    fee: '₹100 per person',
    prize: { first: 15000, second: 10000 },
    facultyCoordinators: ['Ms. Pinki V Ravindran'],
    studentCoordinatorGroups: [
      {
        label: 'Main coordinator',
        members: [{ name: 'Padma Rajyalakshmi', detail: 'BSc Psychology, 3rd year' }],
      },
      {
        label: 'Coordinators',
        members: [
          { name: 'Krishnashree', detail: 'BCom, 3rd year' },
          { name: 'Anamika Menon', detail: 'BCom, 3rd year' },
          { name: 'Gowri Krishna', detail: 'BCom, 1st year' },
          { name: 'Sara Nazeer', detail: 'BCom, 1st year' },
        ],
      },
    ],
  },
  {
    id: '3s-football',
    registrationUrl: null,
    title: 'FUTBAL ARTE',
    subtitle: "Three's Football",
    image: {
      src: '/images/events/3s-football.webp',
      alt: "FUTBAL ARTE three's football at AROHA",
      width: 480,
      height: 270,
    },
    categoryId: 'gaming-sports',
    organisingDepartment: 'Commerce',
    fee: '₹500 per team',
    prize: { first: 15000, second: 10000 },
    teamLimit: 'Maximum 24 teams',
    facultyCoordinators: ['Mr. Nobin Babu'],
  },
  {
    id: 'tech-hunt',
    registrationUrl: null,
    title: 'Scan & Seek',
    subtitle: 'Tech Hunt',
    image: {
      src: '/images/events/tech-hunt.avif',
      alt: 'Scan & Seek tech hunt at AROHA',
      width: 740,
      height: 617,
    },
    categoryId: 'technology-ai',
    organisingDepartment: 'Computer Applications',
    fee: '₹400',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Mr. Mariadas Ronnie C P', 'Ms. Remya Anand'],
    studentCoordinatorGroups: [
      {
        label: 'Main coordinators',
        members: [
          { name: 'Anantha Krishnan P S', detail: 'BCA B6' },
          { name: 'Mohammed Asif Abdulla', detail: 'BCA B7' },
        ],
      },
      {
        label: 'Associate coordinators',
        members: [
          { name: 'Arya V Nair', detail: 'BCA B7' },
          { name: 'Fathima Mehthab K A', detail: 'BCA B7' },
          { name: 'Sudev B Pillai', detail: 'BCA B7' },
          { name: 'Nandikeswar M.A', detail: 'BCA B7' },
        ],
      },
    ],
    featured: true,
  },
  {
    id: 'gaming-individual-event',
    registrationUrl: null,
    title: 'DERBY VERSE',
    subtitle: 'E-Football',
    image: {
      src: '/images/events/gaming-individual.jpg',
      alt: 'DERBY VERSE e-football at AROHA',
      width: 612,
      height: 408,
    },
    categoryId: 'gaming-sports',
    organisingDepartment: 'Computer Applications',
    fee: '₹250 per individual',
    prize: { first: 4000, second: 2000 },
    facultyCoordinators: ['Dr. Ajilisa O A', 'Ms. Retsy Ann Roy'],
  },
  {
    id: 'gaming-team-event',
    registrationUrl: null,
    title: 'Valoria',
    subtitle: 'Valorant Gaming (Team Event)',
    image: {
      src: '/images/events/gaming-team.jpg',
      alt: 'Valoria Valorant gaming at AROHA',
      width: 740,
      height: 416,
    },
    categoryId: 'gaming-sports',
    organisingDepartment: 'Computer Applications',
    fee: '₹500 per team',
    feeTentative: true,
    prize: { first: 10000, second: 5000 },
    facultyCoordinators: ['Dr. Jismy Joseph', 'Ms. Dina Stephan K'],
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [
          { name: 'Uthra P Sanjay', detail: 'IMCA Batch 11' },
          { name: 'Muhammed Shiyas T S', detail: 'IMCA Batch 11' },
          { name: 'Shon Sunil', detail: 'IMCA Batch 11' },
          { name: 'Abhimanyu TS', detail: 'IMCA Batch 11' },
        ],
      },
    ],
    featured: true,
  },
  {
    id: 'imaginate',
    registrationUrl: null,
    title: 'Imaginate',
    subtitle: 'AI Prompting',
    image: {
      src: '/images/events/imaginate.webp',
      alt: 'Imaginate AI prompting at AROHA',
      width: 756,
      height: 599,
    },
    categoryId: 'technology-ai',
    organisingDepartment: 'Computer Applications',
    fee: '₹250 per individual',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Dr. Sowmya K Menon', 'Ms. Adhithya K'],
  },
  {
    id: 'reel-rush',
    registrationUrl: null,
    title: 'Kalei Cuts',
    subtitle: 'Reel Rush',
    image: {
      src: '/images/events/reel-rush.jpg',
      alt: 'Kalei Cuts reel rush at AROHA',
      width: 256,
      height: 256,
    },
    categoryId: 'digital-media-photography',
    organisingDepartment: 'Computer Applications',
    fee: '₹300',
    prize: { first: 5000, second: 3000 },
    facultyCoordinators: ['Ms. C Midhuna Murali', 'Ms. Sreelakshmi V'],
    studentCoordinatorGroups: [
      {
        label: 'Main coordinators',
        members: [
          { name: 'Jomy', detail: 'IMCA B12' },
          { name: 'Ganga T S', detail: 'BCA B6' },
        ],
      },
    ],
  },
  {
    id: 'best-manager',
    registrationUrl: null,
    title: 'Vanguard',
    subtitle: 'Best Manager',
    image: {
      src: '/images/events/best-manager.jpg',
      alt: 'Vanguard best manager at AROHA',
      width: 832,
      height: 1248,
    },
    categoryId: 'management-marketing',
    organisingDepartment: 'Business Administration',
    fee: '₹750 per group',
    prize: { first: 15000 },
    facultyCoordinators: ['Dr. Anandhu Aravindhan'],
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [{ name: 'Ebin' }, { name: 'Marwa' }],
      },
    ],
    featured: true,
  },
  {
    id: 'marketing-game',
    registrationUrl: null,
    title: 'Brandaleido',
    subtitle: 'Marketing Team',
    image: {
      src: '/images/events/marketing-game.jpg',
      alt: 'Brandaleido marketing team event at AROHA',
      width: 3308,
      height: 4135,
    },
    categoryId: 'management-marketing',
    organisingDepartment: 'Business Administration',
    fee: '₹500 per team',
    prize: { first: 15000, second: 10000 },
    facultyCoordinators: ['Ms. Divya D'],
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [
          { name: 'Daniel Abraham', detail: 'BBA Batch 5' },
          { name: 'Anamika', detail: 'BBA Batch 5' },
        ],
      },
    ],
  },
  {
    id: 'quiz',
    registrationUrl: null,
    title: 'Pragya',
    subtitle: 'Quiz',
    image: {
      src: '/images/events/quiz.jpg',
      alt: 'Pragya quiz at AROHA',
      width: 4625,
      height: 3070,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Biotechnology',
    fee: '₹200 per group',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Mr. Renjith'],
  },
  {
    id: 'mime',
    registrationUrl: null,
    title: 'Enigma',
    subtitle: 'MIME',
    image: {
      src: '/images/events/mime.webp',
      alt: 'Enigma mime at AROHA',
      width: 800,
      height: 534,
    },
    categoryId: 'performance-fashion',
    organisingDepartment: 'Psychology',
    fee: '₹500 per team',
    prize: { first: 15000, second: 10000 },
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [
          { name: 'Ann Maiam', detail: 'Batch 4' },
          { name: 'Anusree M', detail: 'Batch 5' },
        ],
      },
    ],
  },
  {
    id: 'photography',
    registrationUrl: null,
    title: 'FRAMEORA',
    subtitle: 'Photography',
    image: {
      src: '/images/events/photography.jpg',
      alt: 'FRAMEORA photography at AROHA',
      width: 4487,
      height: 5807,
    },
    categoryId: 'digital-media-photography',
    organisingDepartment: 'IMBA',
    fee: '₹200',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Dr. Samitha Rajan'],
  },
  {
    id: 'treasure-hunt',
    registrationUrl: null,
    title: 'Red Herring',
    subtitle: 'Treasure Hunt',
    image: {
      src: '/images/events/treasure-hunt.jpg',
      alt: 'Red Herring treasure hunt at AROHA',
      width: 476,
      height: 612,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Psychology',
    fee: '₹400 per team',
    prize: { first: 10000, second: 7500 },
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [
          { name: 'Aysha Afreen VS', detail: 'BSc Psychology, Batch 4' },
          { name: 'Akhil Krishna CH', detail: 'BSc Psychology, Batch 5' },
        ],
      },
    ],
    featured: true,
  },
  {
    id: 'observation-accuracy',
    registrationUrl: null,
    title: 'Oculis',
    subtitle: 'Observational Accuracy',
    image: {
      src: '/images/events/observation-accuracy.jpg',
      alt: 'Oculis observational accuracy at AROHA',
      width: 3168,
      height: 4752,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Psychology',
    fee: '₹200 per individual',
    prize: { first: 7500, second: 5000 },
    studentCoordinatorGroups: [
      {
        label: 'Student coordinators',
        members: [
          { name: 'Adhithya PM', detail: 'BSc Psychology, Batch 4' },
          { name: 'Nahal Rumaisa', detail: 'Batch 5' },
          { name: 'Sreyana', detail: 'Batch 5' },
        ],
      },
    ],
  },
];

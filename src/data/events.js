// Official AROHA'27 lineup.
// Committee data supplies the organising departments, fees, prizes, and faculty
// coordinators; supplied updates provide additional student coordinators.
// categoryId uses the site's eight-category display taxonomy.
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
    title: 'Group Dance',
    image: {
      src: '/images/events/group-dance.jpg',
      alt: "Group Dance event image",
      width: 540,
      height: 360,
    },
    categoryId: 'dance',
    organisingDepartment: 'Commerce',
    fee: '₹100 per member',
    prize: { first: 15000, second: 10000 },
    facultyCoordinators: ['Ms. Aiswarya Murali'],
    featured: true,
  },
  {
    id: 'band',
    registrationUrl: null,
    title: 'Band',
    image: {
      src: '/images/events/band.avif',
      alt: "Band event image",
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
    title: 'Theme Walk',
    image: {
      src: '/images/events/theme-walk.jpg',
      alt: "Theme Walk event image",
      width: 672,
      height: 384,
    },
    categoryId: 'performance-fashion',
    organisingDepartment: 'Commerce',
    fee: '₹100 per team member',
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
    title: "3's Football",
    image: {
      src: '/images/events/3s-football.webp',
      alt: "3's Football event image",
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
    title: 'Tech Hunt',
    image: {
      src: '/images/events/tech-hunt.avif',
      alt: "Tech Hunt event image",
      width: 740,
      height: 617,
    },
    categoryId: 'technology-ai',
    organisingDepartment: 'Computer Applications',
    fee: '₹400 per team',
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
    title: 'Gaming – Individual Event',
    image: {
      src: '/images/events/gaming-individual.jpg',
      alt: "Gaming Individual Event image",
      width: 612,
      height: 408,
    },
    categoryId: 'gaming-sports',
    organisingDepartment: 'Computer Applications',
    fee: '₹250',
    prize: { first: 4000, second: 2000 },
    facultyCoordinators: ['Dr. Ajilisa O A', 'Ms. Retsy Ann Roy'],
  },
  {
    id: 'gaming-team-event',
    registrationUrl: null,
    title: 'Gaming – Team Event',
    image: {
      src: '/images/events/gaming-team.jpg',
      alt: "Gaming Team Event image",
      width: 740,
      height: 416,
    },
    subtitle: 'Soccer Bash/PES',
    description: 'Soccer Bash — PES Competition.',
    categoryId: 'gaming-sports',
    organisingDepartment: 'Computer Applications',
    fee: '₹500',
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
    image: {
      src: '/images/events/imaginate.webp',
      alt: "Imaginate event image",
      width: 756,
      height: 599,
    },
    categoryId: 'technology-ai',
    organisingDepartment: 'Computer Applications',
    fee: '₹250',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Dr. Sowmya K Menon', 'Ms. Adhithya K'],
  },
  {
    id: 'reel-rush',
    registrationUrl: null,
    title: 'Reel Rush',
    image: {
      src: '/images/events/reel-rush.jpg',
      alt: "Reel Rush event image",
      width: 256,
      height: 256,
    },
    categoryId: 'digital-media-photography',
    organisingDepartment: 'Computer Applications',
    fee: '₹300 per team',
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
    title: 'Best Manager',
    image: {
      src: '/images/events/best-manager.jpg',
      alt: "Best Manager event image",
      width: 832,
      height: 1248,
    },
    categoryId: 'management-marketing',
    organisingDepartment: 'Business Administration',
    fee: '₹750',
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
    title: 'Marketing Game',
    image: {
      src: '/images/events/marketing-game.jpg',
      alt: "Marketing Game event image",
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
    title: 'Quiz',
    image: {
      src: '/images/events/quiz.jpg',
      alt: "Quiz event image",
      width: 4625,
      height: 3070,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Biotechnology',
    fee: '₹200 per team',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Mr. Renjith'],
  },
  {
    id: 'mime',
    registrationUrl: null,
    title: 'Mime',
    image: {
      src: '/images/events/mime.webp',
      alt: "Mime event image",
      width: 800,
      height: 534,
    },
    categoryId: 'performance-fashion',
    organisingDepartment: 'Psychology',
    fee: '₹500',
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
    title: 'Photography',
    image: {
      src: '/images/events/photography.jpg',
      alt: "Photography event image",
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
    title: 'Treasure Hunt',
    image: {
      src: '/images/events/treasure-hunt.jpg',
      alt: "Treasure Hunt event image",
      width: 476,
      height: 612,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Psychology',
    fee: '₹500',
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
    title: 'Observation Accuracy',
    image: {
      src: '/images/events/observation-accuracy.jpg',
      alt: "Observation Accuracy event image",
      width: 3168,
      height: 4752,
    },
    categoryId: 'quiz-adventure',
    organisingDepartment: 'Psychology',
    fee: '₹300',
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

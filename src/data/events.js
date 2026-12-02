// AROHA'27 official event lineup.
// Source: AROHA'27 Committee document (event names, departments, fees, prize money,
// faculty coordinators) and supplied WhatsApp updates (additional student coordinators).
// Fields that were not supplied are omitted rather than filled with placeholders.

export const EVENTS = [
  {
    id: 'group-dance',
    title: 'Group Dance',
    categoryId: 'commerce',
    edition: '2027',
    fee: '₹100 per member',
    prize: { first: 15000, second: 10000 },
    facultyCoordinators: ['Ms. Aiswarya Murali'],
    featured: true,
  },
  {
    id: 'band',
    title: 'Band',
    categoryId: 'commerce',
    edition: '2027',
    fee: '₹750 per team',
    prize: { first: 15000, second: 10000 },
    teamLimit: 'Maximum 5 teams',
    facultyCoordinators: ['Ms. Simi Xavier'],
    featured: true,
  },
  {
    id: 'theme-walk',
    title: 'Theme Walk',
    categoryId: 'commerce',
    edition: '2027',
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
    title: "3's Football",
    categoryId: 'commerce',
    edition: '2027',
    fee: '₹500 per team',
    prize: { first: 15000, second: 10000 },
    teamLimit: 'Maximum 24 teams',
    facultyCoordinators: ['Mr. Nobin Babu'],
  },
  {
    id: 'tech-hunt',
    title: 'Tech Hunt',
    categoryId: 'computer-applications',
    edition: '2027',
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
    id: 'gaming-individual',
    title: 'Gaming – Individual Event',
    categoryId: 'computer-applications',
    edition: '2027',
    fee: '₹250',
    prize: { first: 4000, second: 2000 },
    facultyCoordinators: ['Dr. Ajilisa O A', 'Ms. Retsy Ann Roy'],
  },
  {
    id: 'gaming-team',
    title: 'Gaming – Team Event',
    categoryId: 'computer-applications',
    edition: '2027',
    description: 'Soccer Bash — PES Competition.',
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
    title: 'Imaginate',
    categoryId: 'computer-applications',
    edition: '2027',
    fee: '₹250',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Dr. Sowmya K Menon', 'Ms. Adhithya K'],
  },
  {
    id: 'reel-rush',
    title: 'Reel Rush',
    categoryId: 'computer-applications',
    edition: '2027',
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
    title: 'Best Manager',
    categoryId: 'business-administration',
    edition: '2027',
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
    title: 'Marketing Game',
    categoryId: 'business-administration',
    edition: '2027',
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
    title: 'Quiz',
    categoryId: 'biotechnology',
    edition: '2027',
    fee: '₹200 per team',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Mr. Renjith'],
  },
  {
    id: 'mime',
    title: 'Mime',
    categoryId: 'psychology',
    edition: '2027',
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
    title: 'Photography',
    categoryId: 'imba',
    edition: '2027',
    fee: '₹200',
    prize: { first: 6000, second: 4000 },
    facultyCoordinators: ['Dr. Samitha Rajan'],
  },
  {
    id: 'treasure-hunt',
    title: 'Treasure Hunt',
    categoryId: 'psychology',
    edition: '2027',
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
    title: 'Observation Accuracy',
    categoryId: 'psychology',
    edition: '2027',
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

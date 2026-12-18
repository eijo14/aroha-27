// The single source of truth for the AROHA 2027 event lineup.
//
// To update an event, edit its record in this file. The event cards, event
// list, detail page, fee label, rules section and sponsors page read these
// fields, so no React component holds a second copy of an event fact.
//
// Field notes:
// - `title` is the event name. `subtitle` is the event type (Group Dance,
//   Tech Hunt, E-Football and so on).
// - `registrationType` is 'individual' or 'team'. `fee` is the display string
//   and keeps its unit: 'per individual' for individual events, 'per team' for
//   team events.
// - `prizes` holds one record per prize: `place` ('first' or 'second'),
//   `amount` in rupees, and an optional `sponsor` with a `name`, plus an
//   optional `logo: { src, alt }` and `url`. A prize with no confirmed sponsor
//   has no `sponsor` key, so no placeholder name appears. When a logo arrives,
//   put the file in `public/images/sponsors/` and set `logo.src` to its path.
//   The sponsor page reads the same record, so its logo slot fills in too.
// - `studentCoordinator` and `facultyCoordinator` hold one person each. Each
//   record has `name`, `detail`, `phone` and `email`. Keep a field as null until
//   the college supplies it. Set the whole record to null when the role is
//   empty, for example when the coordinator is not confirmed yet.
// - `rules` belongs to the event alone. `introduction` is the opening line and
//   `sections` holds `{ heading, items }` groups. The event page shows the
//   introduction, then each heading with its bullet points.
// - `teamLimit` counts participating teams, not team members.
// - `registrationUrl` is the event's own form. It stays null until the form
//   exists. The site-wide switch in site.js must also be open.
//
// Add a rule section by appending to `sections`, for example:
//   rules: {
//     introduction: 'Read these before the event.',
//     sections: [{ heading: 'General Rules', items: ['Rule one', 'Rule two'] }],
//   }

// One coordinator. Keep a field as null until the college supplies it.
function person({ name = null, detail = null, phone = null, email = null } = {}) {
  return { name, detail, phone, email };
}

export const EVENTS = [
  {
    id: 'group-dance',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/fusion-fiesta',
    title: 'Fusion Fiesta',
    subtitle: 'Group Dance',
    image: {
      src: '/images/events/group-dance.jpg',
      alt: 'Fusion Fiesta group dance at AROHA',
      width: 540,
      height: 360,
    },
    categoryId: 'dance',
    registrationType: 'individual',
    fee: '₹100 per individual',
    prizes: [
      { place: 'first', amount: 15000, sponsor: { name: 'Safari Cars' } },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Hira', phone: '7994662507', email: 'Kshira65@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Aiswarya Murali', phone: '9744864866', email: 'aiswaryamurali@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Fusion Fiesta.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'Only one team is allowed per college.',
            'Each team must consist of a minimum of 6 and a maximum of 10 members.',
            'At least 6 members must remain on stage at all times.',
            'Participants must carry their college ID cards.',
          ],
        },
        {
          heading: 'Performance Rules',
          items: [
            'Any form of dance is allowed.',
            'Performance duration must be between 6 and 8 minutes.',
            'Exceeding the time limit will lead to disqualification.',
            'Indecent gestures must be avoided.',
            'Dressing should be decent and appropriate.',
          ],
        },
        {
          heading: 'Music and Props',
          items: [
            'Music and background tracks must be submitted in a pen drive at least one day before the event.',
            'Props will not be provided.',
            'Hazardous props are not allowed.',
          ],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'band',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/echo-mosaic',
    title: 'Echo Mosaic',
    subtitle: 'Band',
    image: {
      src: '/images/events/band.avif',
      alt: 'Echo Mosaic band at AROHA',
      width: 740,
      height: 493,
    },
    categoryId: 'music',
    registrationType: 'team',
    fee: '₹750 per team',
    prizes: [
      { place: 'first', amount: 15000 },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Irene Anil', phone: '9633903879', email: 'ireneanil2006@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Simi Xavier', phone: '9400039666', email: 'simi@scmsgroup.org' }),
    teamLimit: 'Maximum 5 teams',
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Echo Mosaic.',
      sections: [
        {
          heading: 'Team and Registration',
          items: [
            'Each band must consist of a minimum of 6 and a maximum of 12 members.',
            'Only the first 5 teams to register will be selected.',
          ],
        },
        {
          heading: 'Performance Rules',
          items: [
            'Preferred performance languages are English, Hindi, Malayalam and Tamil.',
            'The total performance duration is 20 minutes, including 5 minutes for setup.',
            'Teams exceeding the 20-minute time limit will be disqualified.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: ["The judges' decision will be final."],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'theme-walk',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/allure',
    title: 'Allure',
    subtitle: 'Theme Walk',
    image: {
      src: '/images/events/theme-walk.jpg',
      alt: 'Allure theme walk at AROHA',
      width: 672,
      height: 384,
    },
    categoryId: 'performance-fashion',
    registrationType: 'individual',
    fee: '₹100 per individual',
    prizes: [
      { place: 'first', amount: 15000 },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Krishna Shree', phone: '7736011920', email: 'krishnasounz184@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Pinky Ravindran', phone: '9846240406' , email: 'pinky@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Allure.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'Each team must consist of 8 to 15 participants.',
            'Spot registration is not permitted.',
            'College ID cards are mandatory.',
          ],
        },
        {
          heading: 'Performance Rules',
          items: [
            'Each team will be allotted 15 minutes, including 12 minutes for performance and preparation and 3 minutes for the question-and-answer session.',
            'Exceeding the time limit may result in deduction of points or disqualification.',
            'Any objectionable, offensive or vulgar content will lead to immediate disqualification.',
          ],
        },
        {
          heading: 'Music and Technical Requirements',
          items: [
            'Background visuals and music must be submitted through Google Drive before the event.',
            'The use of fireworks, smoke bombs and crackers on stage is strictly prohibited.',
          ],
        },
      ],
    },
  },
  {
    id: '3s-football',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/futbal-arte',
    title: 'Futbal Arte',
    subtitle: "3's Football",
    image: {
      src: '/images/events/3s-football.webp',
      alt: "Futbal Arte 3's football at AROHA",
      width: 480,
      height: 270,
    },
    categoryId: 'gaming-sports',
    registrationType: 'team',
    fee: '₹500 per team',
    prizes: [
      { place: 'first', amount: 15000 },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Denny Davis', phone: '8075770508', email: 'dennydavis7777@gmail.com' }),
    facultyCoordinator: person({ name: 'Mr. Nobin Babu', phone: '9446051800', email: 'nobin@scmsgroup.org' }),
    teamLimit: 'Maximum 24 teams',
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Futbal Arte.',
      sections: [
        {
          heading: 'Tournament Format and Team',
          items: [
            'The tournament will follow a knockout format with 24 teams.',
            'A maximum of two teams are allowed from each college.',
            'Each team may have a maximum of 5 players.',
            'Substitutions will follow the rolling substitution system.',
          ],
        },
        {
          heading: 'Match Rules',
          items: [
            'Each match will last 10 minutes, consisting of two halves of 5 minutes each.',
            'No additional time will be allotted.',
            'Players receiving a yellow card will be suspended for 1 minute.',
            'If the match ends in a draw, the winner will be decided through a penalty shootout (best of 3) and toss.',
          ],
        },
        {
          heading: 'Reporting and Dress Code',
          items: [
            'All teams must report to the college venue before 8:30 AM.',
            'Late reporting or absence will result in a walkover for the opposing team.',
            'All players must wear football boots.',
            'Players must wear football jerseys along with matching lowers.',
            'Jerseys must be of the same colour.',
            'Uniforms, shirts or pants will not be allowed.',
          ],
        },
        {
          heading: 'Equipment and Decisions',
          items: [
            'Bibs will be provided before each match and must be returned without any damage after the match.',
            "The referee's decision will be final.",
          ],
        },
      ],
    },
  },
  {
    id: 'tech-hunt',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/scan-seek',
    title: 'Scan & Seek',
    subtitle: 'Tech Hunt',
    image: {
      src: '/images/events/tech-hunt.avif',
      alt: 'Scan & Seek tech hunt at AROHA',
      width: 740,
      height: 617,
    },
    categoryId: 'technology-ai',
    registrationType: 'team',
    fee: '₹400 per team',
    prizes: [
      { place: 'first', amount: 6000 },
      { place: 'second', amount: 4000 },
    ],
    studentCoordinator: person({ name: 'Asif Abdulla', phone: '9746635252', email: 'bca-422@scmsgroup.org' }),
    facultyCoordinator: person({ name: 'Mr. Mariadas Ronnie C P', phone: '9633940659', email: 'mariadas@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Scan & Seek.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'A maximum of 6 teams can participate in this event.',
            'Each team must consist of exactly 4 members.',
            'All members of a team must belong to the same college.',
            'All participants must carry their college ID cards.',
          ],
        },
        {
          heading: 'Event Format and Requirements',
          items: [
            'The event will consist of 2 rounds.',
            'Mobile phone usage is permitted for only one member per team.',
            'At least one member must have the Discord app installed on their mobile device.',
          ],
        },
        {
          heading: 'General Rules',
          items: [
            'Decisions made by the judges and coordinators will be final.',
            'The committee reserves the right to amend or modify rules, venues or schedules due to unforeseen circumstances.',
            'Violation of rules will lead to disqualification.',
          ],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'gaming-individual-event',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/derby-verse',
    title: 'Derby Verse',
    subtitle: 'E-Football',
    image: {
      src: '/images/events/gaming-individual.jpg',
      alt: 'Derby Verse e-football at AROHA',
      width: 612,
      height: 408,
    },
    categoryId: 'gaming-sports',
    registrationType: 'individual',
    fee: '₹250 per individual',
    prizes: [
      { place: 'first', amount: 4000 },
      { place: 'second', amount: 2000, sponsor: { name: 'Fathimas Hyper Market' } },
    ],
    studentCoordinator: person({ name: 'Muhammed Shiyas KS', phone: '9037094885', email: 'shiyasks2005@gmail.com' }),
    facultyCoordinator: person({ name: 'Dr. Ajilisa O A', phone: '9645400361', email: 'ajilisa@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Derby Verse.',
      sections: [
        {
          heading: 'Registration and Match Format',
          items: [
            'The event is open to international participants.',
            'Participants must join before the match starts. Late entries are not allowed.',
            'Each match consists of two halves of 5 minutes each.',
            'The tournament will follow either a knockout or league format.',
          ],
        },
        {
          heading: 'Match Settings and Team Selection',
          items: [
            'Matches will be played using PES with wide camera settings, extra time and penalties enabled.',
            'Participants can choose any club or national team.',
            'Both players are allowed to select the same team.',
            'Team selection will be locked after kickoff.',
            'Pausing is allowed only when the ball is out of play.',
            'Time-wasting is not permitted.',
          ],
        },
        {
          heading: 'Scoring and Controllers',
          items: [
            'One point will be awarded for a win and zero points for a loss.',
            'Draws are not allowed.',
            'Personal controllers are allowed after inspection.',
            'Players are responsible for any hardware malfunctions.',
          ],
        },
        {
          heading: 'Connectivity and Fair Play',
          items: [
            'In case of disconnection, the match must be restarted within the first 3 minutes.',
            'After 3 minutes, the organisers will decide whether a restart is permitted.',
            'Participants must use their personal mobile data. Wi-Fi will not be provided.',
            'Cheats, glitches and hacks are prohibited.',
            'Harassment or aggressive behaviour will result in disqualification.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: [
            'All decisions made by the organisers and referees regarding disputes or match restarts are final.',
          ],
        },
      ],
    },
  },
  {
    id: 'gaming-team-event',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/valoria',
    title: 'Valoria',
    subtitle: 'Valorant',
    image: {
      src: '/images/events/gaming-team.jpg',
      alt: 'Valoria Valorant gaming at AROHA',
      width: 740,
      height: 416,
    },
    categoryId: 'gaming-sports',
    registrationType: 'team',
    fee: '₹500 per team',
    prizes: [
      { place: 'first', amount: 10000 },
      { place: 'second', amount: 5000, sponsor: { name: 'No Secrets' } },
    ],
    studentCoordinator: person({ name: 'Johaan Subi Sam', phone: '9746231105', email: 'imca-658@scmsgroup.org' }),
    facultyCoordinator: person({ name: 'Dr. Jismy Joseph', phone: '8281187368', email: 'jismyjoseph@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Valoria.',
      sections: [
        {
          heading: 'Team and Screening Round',
          items: [
            'Participants must compete in teams of four.',
            'A five-round quiz competition will serve as the screening round.',
            'Only the first eight teams that successfully complete all five rounds will receive the first clue and qualify for the main treasure hunt.',
          ],
        },
        {
          heading: 'Event Rules',
          items: [
            'All clues must be solved without outside help or internet access.',
            'Tampering with clues or locations is strictly prohibited.',
            'Teams must follow the given route and respect event boundaries.',
            'The first team to correctly reach the final clue wins.',
            'Each round has a fixed time limit. Teams failing to complete a round within the time limit may be eliminated.',
            'In case of a tie, a surprise tie-breaker round will be conducted.',
          ],
        },
        {
          heading: 'Safety and Conduct',
          items: [
            'Participants are expected to behave responsibly and avoid unsafe actions.',
            'Any injury, accident or loss during the event will be the sole responsibility of the participants.',
            'Participants must not cause any damage to college property or belongings. Any damage may lead to disqualification.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: [
            'The decisions of the event coordinators and judges are final and binding.',
            'No arguments or reconsiderations will be entertained.',
          ],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'imaginate',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/imaginate',
    title: 'Imaginate',
    subtitle: 'AI Prompting',
    image: {
      src: '/images/events/imaginate.webp',
      alt: 'Imaginate AI prompting at AROHA',
      width: 756,
      height: 599,
    },
    categoryId: 'technology-ai',
    registrationType: 'individual',
    fee: '₹250 per individual',
    prizes: [
      { place: 'first', amount: 6000 },
      { place: 'second', amount: 4000 },
    ],
    studentCoordinator: person({
      name: 'Astel M A',
      phone: '8590971824',
      email: 'astelmeppath2005@gmail.com',
    }),
    facultyCoordinator: person({ name: 'Dr. Sowmya K Menon', phone: '8921292196', email: 'sowmya@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Imaginate.',
      sections: [
        {
          heading: 'Participation and Requirements',
          items: [
            'This is an individual competition.',
            'A system will be provided for each participant.',
            'Participants must use the AI software provided for generating images and videos.',
            'Participants must work within the allowed number of prompt words and the credits provided by the software.',
            'Participants must reach the venue 10 minutes before the event starts.',
          ],
        },
        {
          heading: 'Competition Format',
          items: [
            'The competition will consist of 3 levels along with an elimination round, depending on the number of participants.',
            'Each round will have a duration of 15 minutes.',
            'Participants who generate the required output with high accuracy and quality will qualify for the next level.',
          ],
        },
        {
          heading: 'Restrictions and Judging',
          items: [
            'Images or videos generated or downloaded from any other sources will be considered a foul.',
            'The decision of the judges will be final.',
          ],
        },
      ],
    },
  },
  {
    id: 'reel-rush',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/kalei-cuts',
    title: 'Kalei Cuts',
    subtitle: 'Reel Rush',
    image: {
      src: '/images/events/reel-rush.jpg',
      alt: 'Kalei Cuts reel rush at AROHA',
      width: 256,
      height: 256,
    },
    categoryId: 'digital-media-photography',
    registrationType: 'team',
    fee: '₹300 per team',
    prizes: [
      { place: 'first', amount: 5000, sponsor: { name: 'Aeden Fruits International' } },
      { place: 'second', amount: 3000, sponsor: { name: 'FAJO Homes' } },
    ],
    studentCoordinator: person({ name: 'Jomy M J ', phone: '8590320917', email: 'jomyjaison9997@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Midhuna Murali C', phone: '8940846316', email: 'midhuna@scmsgroup.org'}),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Kalei Cuts.',
      sections: [
        {
           heading: 'Participation and Requirements',
           items:[
            'A team can have a maximum of 3 participants.',
            'All team members should be from the same college'
           ]
        },
        {
          heading: 'Shooting and Participation',
          items: [
            'All reels must be shot within the campus premises and completed within the given time limit.',
            'The theme for each round will be provided at the venue and must be strictly followed.',
            'Only smartphones are allowed for shooting.',
            'Teams may carry permitted accessories such as tripods, gimbals and basic props.',
            'Drone cameras are not allowed within the campus.',
          ],
        },
        {
          heading: 'Video Requirements',
          items: [
            'Reel duration must not exceed 30 or 60 seconds, depending on the round.',
            'The final output must be submitted in vertical format (9:16).',
            'Previously recorded footage or old reels are strictly prohibited. All footage must be created on the spot.',
            'All content must be original and free from plagiarism.',
          ],
        },
        {
          heading: 'Content Restrictions and Conduct',
          items: [
            'Vulgarity, abusive language, political references, depiction of drugs or alcohol, and disrespect towards religion are strictly prohibited.',
            'Violation of content restrictions will result in immediate disqualification.',
            'Participants must not damage college property or disturb academic activities.',
          ],
        },
        {
          heading: 'Submission and Judging',
          items: [
            'All entries must be submitted before the deadline.',
            'Late submissions will not be accepted or evaluated.',
            'Round-specific rules and tasks will be announced on the spot.',
            'The decisions of the judging panel and coordinators are final and binding.',
          ],
        },
      ],
    },
  },
  {
    id: 'best-manager',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/vanguard',
    title: 'Vanguard',
    subtitle: 'Best Manager',
    image: {
      src: '/images/events/best-manager.jpg',
      alt: 'Vanguard best manager at AROHA',
      width: 832,
      height: 1248,
    },
    categoryId: 'management-marketing',
    registrationType: 'individual',
    fee: '₹750 per individual',
    prizes: [{ place: 'first', amount: 15000 }],
    studentCoordinator: person({
      name: 'Aayisha Marwa',
      phone: '8921127215',
      email: 'marwa.aayisha@gmail.com',
    }),
    facultyCoordinator: person({ name: 'Dr. Anandhu Aravindan', phone: '8848990524', email: 'anandhu@scmsgroup.org'}),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Vanguard – Best Manager.',
      sections: [
        {
          heading: 'Participation and Requirements',
          items: [
            'This is an individual competition.',
            'Participants must carry a valid college ID card.',
            'Time limits must be strictly followed.',
          ],
        },
        {
          heading: 'Preparation and Conduct',
          items: [
            'Mobile phones, laptops and AI tools are not allowed during preparation.',
            'Use of unfair means will result in immediate disqualification.',
            'Professional conduct is expected from every participant throughout the event.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: ["The judges' decisions are final and binding."],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'marketing-game',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/brandaleido',
    title: 'Brandaleido',
    subtitle: 'Marketing Team',
    image: {
      src: '/images/events/marketing-game.jpg',
      alt: 'Brandaleido marketing team event at AROHA',
      width: 3308,
      height: 4135,
    },
    categoryId: 'management-marketing',
    registrationType: 'team',
    fee: '₹500 per team',
    prizes: [
      { place: 'first', amount: 15000 },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Daniel Abraham Sujith', phone: '8848642348', email: 'dannyninan@gmail.com' }),
    facultyCoordinator: person({ name: 'Mrs. Divya D', phone: '9495391250', email: 'divya@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Brandaleido.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'Each team must consist of 4 players.',
            'A total of 12 teams will be allowed to participate.',
            'At least one laptop must be brought by each team.',
            'All participants must carry their college ID cards.',
            'All participants must wear formal attire.',
          ],
        },
        {
          heading: 'Event Rules',
          items: [
            'The event will consist of 4 rounds.',
            'All participants must adhere to the time limits prescribed by the coordinators.',
            'Any misconduct will not be tolerated and may result in disqualification.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: ['The decisions of the judges will be final.'],
        },
      ],
    },
  },
  {
    id: 'quiz',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/pragya',
    title: 'Pragya',
    subtitle: 'Quiz',
    image: {
      src: '/images/events/quiz.jpg',
      alt: 'Pragya quiz at AROHA',
      width: 4625,
      height: 3070,
    },
    categoryId: 'quiz-adventure',
    registrationType: 'team',
    fee: '₹200 per team',
    prizes: [
      { place: 'first', amount: 6000, sponsor: { name: 'Safari Cars' } },
      {
        place: 'second',
        amount: 4000,
        sponsor: { name: 'Mezban Restaurant Kalamassery' },
      },
    ],
    studentCoordinator: person({
      name: 'Niya Mariyam Noby',
      phone: '6238127156',
      email: 'niyamariyam.noby.8e@gmail.com',
    }),
    facultyCoordinator: person({ name: 'Mr. Ranjith C V', phone: '9744109530', email: 'ranjithcv@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Pragya.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'Each college is allowed to send a maximum of two teams.',
            'Each team must consist of two undergraduate (UG) participants.',
            'Participants must carry their institutional ID cards confirming their current enrolment in their college or institute.',
          ],
        },
        {
          heading: 'Quiz Format',
          items: [
            'The quiz programme will consist of two rounds.',
            'Participants for the final round will be shortlisted through a preliminary round.',
            'A tie-breaker will be conducted in case of an equal number of points.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: ['The decision of the quiz master will be final.'],
        },
      ],
    },
  },
  {
    id: 'mime',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/enigma',
    title: 'Enigma',
    subtitle: 'Mime',
    image: {
      src: '/images/events/mime.webp',
      alt: 'Enigma mime at AROHA',
      width: 800,
      height: 534,
    },
    categoryId: 'performance-fashion',
    registrationType: 'team',
    fee: '₹500 per team',
    prizes: [
      { place: 'first', amount: 15000 },
      { place: 'second', amount: 10000 },
    ],
    studentCoordinator: person({ name: 'Ms. Ann Mariyam Gilbert', phone: '7736024876', email: 'annmariamgilbert805@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Sree Lakshmi', phone: '9946246741', email: 'sreelakshmi@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Enigma.',
      sections: [
        {
          heading: 'Team and Participation',
          items: [
            'Each team must consist of a minimum of 5 and a maximum of 6 members.',
            'A maximum of 2 accompanists are allowed.',
            'On-the-spot registration is not permitted.',
            'College ID cards are mandatory.',
          ],
        },
        {
          heading: 'Performance Rules',
          items: [
            'The maximum performance duration is 5 minutes.',
            'The act must not contain lip-syncing, dialogues or props.',
            'The theme must not be announced and should only be conveyed through gestures and movements.',
            'Background music is allowed.',
            'Obscenity will lead to immediate disqualification.',
            'The use of religious signs or symbols in the act is prohibited.',
          ],
        },
        {
          heading: 'Venue and Conduct',
          items: [
            'Participants must reach the venue at the specified time with all required materials.',
            'Once inside the green room, participants will not be allowed to leave before the programme.',
            'The decision of the judging panel will be final.',
          ],
        },
      ],
    },
  },
  {
    id: 'photography',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/frameroa',
    title: 'Frameora',
    subtitle: 'Photography',
    image: {
      src: '/images/events/photography.jpg',
      alt: 'Frameora photography at AROHA',
      width: 4487,
      height: 5807,
    },
    categoryId: 'digital-media-photography',
    registrationType: 'individual',
    fee: '₹250 per individual',
    prizes: [
      { place: 'first', amount: 6000 },
      { place: 'second', amount: 4000 },
    ],
    studentCoordinator: person({ name: 'Krrish V. Nair', phone: '7907053850', email: 'krrishvnair814@gmail.com'}),
    facultyCoordinator: person({ name: 'Dr. Chinthu Jose', phone: '8137096232',email: 'chinthu@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Frameora.',
      sections: [
        {
          heading: 'Participation and Theme',
          items: [
            'This is an individual competition open to all college students.',
            'The theme for the competition will be announced at the event.',
            'Participants are allowed to submit only one photograph each.',
            'Group submissions are not allowed.',
            'Participants will have one hour to capture and submit their final photograph after the theme is announced.',
          ],
        },
        {
          heading: 'Photography Requirements',
          items: [
            'Participants are allowed to use only mobile cameras.',
            'Participants may capture photographs across the entire campus.',
            'Entries must be submitted in high-resolution digital format (JPEG or PNG).',
            'The file size must not exceed 20 MB.',
            'All photographs must be submitted in their original, unedited form.',
            'Digital editing, including cropping, colour correction and the use of filters, is not allowed.',
            'Both natural and external lighting are permitted.',
            'Photographs may be captured in any style or format, including black and white or colour.',
            'A description of the photograph must be provided.',
          ],
        },
        {
          heading: 'Judging Criteria',
          items: [
            'Entries will be judged based on creativity, image quality, description and relevance to the theme.',
          ],
        },
      ],
    },
  },
  {
    id: 'treasure-hunt',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/red-herring',
    title: 'Red Herring',
    subtitle: 'Treasure Hunt',
    image: {
      src: '/images/events/treasure-hunt.jpg',
      alt: 'Red Herring treasure hunt at AROHA',
      width: 476,
      height: 612,
    },
    categoryId: 'quiz-adventure',
    registrationType: 'team',
    fee: '₹500 per team',
    prizes: [
      { place: 'first', amount: 10000 },
      { place: 'second', amount: 7500 },
    ],
    studentCoordinator: person({ name: 'Krishna A D', phone: '9207753398', email: 'krishnasatheesh3668@gmail.com'}),
    facultyCoordinator: person({ name: 'Ms. Vandana V', phone: '9946861105', email: 'vandana@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Red Herring.',
      sections: [
        {
          heading: 'Clues and Event Rules',
          items: [
            'Damaging, hiding or removing clues from their original locations is strictly prohibited.',
            'Mobile phones are strictly prohibited unless informed otherwise.',
            'Using the internet, AI tools or any form of external assistance is strictly prohibited.',
            'Misleading or sabotaging other teams is strictly prohibited.',
            'Receiving external assistance from non-participants will result in disqualification.',
            'Any form of cheating will result in immediate disqualification.',
          ],
        },
        {
          heading: 'Time and Rounds',
          items: [
            'Each round has a fixed time limit.',
            'Teams failing to complete a round within the time limit may be eliminated.',
            'In case of a tie, a surprise tie-breaker round will be conducted.',
          ],
        },
        {
          heading: 'Discipline and Safety',
          items: [
            'Participants must maintain discipline and decorum throughout the event.',
            'Arguing with volunteers or event coordinators will lead to disqualification.',
            'Damaging college property will result in disqualification.',
            'Running in restricted areas is strictly prohibited.',
            'Participants must ensure their personal safety at all times.',
            'Organizers are not responsible for the loss of personal belongings.',
            'Any form of misbehaviour will result in immediate disqualification.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: ['Decisions made by the event coordinators and judges are final and binding.'],
        },
      ],
    },
    featured: true,
  },
  {
    id: 'observation-accuracy',
    registrationUrl: 'https://www.excentra.in/fest/aroha-2027/events/oculis',
    title: 'Oculis',
    subtitle: 'Observation Accuracy',
    image: {
      src: '/images/events/observation-accuracy.jpg',
      alt: 'Oculis observation accuracy at AROHA',
      width: 3168,
      height: 4752,
    },
    categoryId: 'quiz-adventure',
    registrationType: 'individual',
    fee: '₹200 per individual',
    prizes: [
      { place: 'first', amount: 5000, sponsor: { name: 'Crafters' } },
      { place: 'second', amount: 3000, sponsor: { name: 'Fitness Pro Gym' } },
    ],
    studentCoordinator: person({ name: 'Sreyana', phone: '8089887955', email: 'sreyana@gmail.com' }),
    facultyCoordinator: person({ name: 'Ms. Adhiba K A', phone: '9188730910', email: 'adhiba@scmsgroup.org' }),
    rules: {
      introduction:
        'Please read and follow all the rules and regulations before participating in Oculis – Observation Accuracy.',
      sections: [
        {
          heading: 'Participation and Event Format',
          items: [
            'This is strictly an individual competition. Team participation is not permitted.',
            'Participants must complete all four rounds independently, without assistance.',
            'The event consists of four rounds with increasing levels of difficulty.',
            "Elimination will take place at the end of each round based on participants' scores.",
            'Organisers may modify the number of eliminations depending on participation and event requirements.',
          ],
        },
        {
          heading: 'Time and Submission Rules',
          items: [
            'Each round must be completed within the allotted time.',
            'Late submissions will not be accepted.',
            'Answer sheets and other materials must be submitted within the specified time.',
            'Participants must follow all instructions provided by the event coordinators.',
          ],
        },
        {
          heading: 'Restrictions and Conduct',
          items: [
            'Mobile phones, smartwatches, earphones and other electronic devices are prohibited unless explicitly permitted.',
            'Photography, recording or taking notes during observation tasks is prohibited unless instructed.',
            'Participants must not communicate with or seek assistance from others.',
            'Malpractice, unfair assistance or violation of rules may result in disqualification.',
          ],
        },
        {
          heading: 'Final Decisions',
          items: [
            'The decisions of the judges and event coordinators will be final and binding.',
          ],
        },
      ],
    },
  },
];
